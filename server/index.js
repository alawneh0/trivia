require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const { createGame, getGameByCode, getGameById, addPlayer, removePlayer, updateActivity, cleanupInactiveGames, getActiveGamesCount, games } = require('./gameStore');
const { getCategoriesMetadata, getRandomQuestions } = require('./firestoreQuestions');

const app = express();

// Configure CORS based on environment
const corsOrigin = process.env.CLIENT_URL || "*";
app.use(cors({
    origin: corsOrigin,
    credentials: true
}));

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: corsOrigin,
        methods: ["GET", "POST"],
        credentials: true
    }
});

const GAME_DURATION_SEC = 15;

// Health check endpoint for Cloud Run
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        activeGames: getActiveGamesCount(),
        timestamp: new Date().toISOString()
    });
});

// Debug endpoint to list games
app.get('/debug/games', (req, res) => {
    const { games } = require('./gameStore');
    const gamesList = [];
    for (const [key, value] of games.entries()) {
        if (typeof value === 'object') {
            gamesList.push({
                gameId: key,
                joinCode: value.joinCode,
                status: value.status,
                players: value.players.length,
                createdAt: new Date(value.createdAt).toISOString(),
                lastActivity: new Date(value.lastActivity).toISOString()
            });
        }
    }
    res.json({ games: gamesList, total: gamesList.length });
});

// Root endpoint
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'TV Game Server',
        version: '1.0.0',
        status: 'running'
    });
});

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('create_game', (data) => {
        const game = createGame();

        // Set language if provided
        if (data && data.language) {
            game.language = data.language;
        }

        socket.join(game.gameId);
        // The creator is the Host
        game.hostId = socket.id;
        console.log(`Game created: ${game.gameId} (Code: ${game.joinCode}), Host: ${socket.id}, Active games: ${getActiveGamesCount()}`);
        updateActivity(game.gameId);

        // Emit event back to client
        socket.emit('game_created', { gameId: game.gameId, joinCode: game.joinCode });
    });

    socket.on('set_language', ({ gameId, language }) => {
        const game = getGameById(gameId);
        if (!game) return;

        updateActivity(gameId);
        game.language = language;
        // Broadcast language change to all players
        io.to(gameId).emit('language_updated', { language });
    });

    socket.on('join_game', ({ joinCode, username, team, playerId }, callback) => {
        console.log(`Join attempt: code=${joinCode}, username=${username}, Active games: ${getActiveGamesCount()}`);
        const game = getGameByCode(joinCode);
        if (!game) {
            console.log(`Game not found for code: ${joinCode}`);
            return callback({ error: 'Game not found' });
        }

        // Clear empty timeout if it exists
        if (game.emptyTimeout) {
            console.log(`Clearing empty timeout for game ${game.gameId} due to new player join`);
            clearTimeout(game.emptyTimeout);
            game.emptyTimeout = null;
        }

        if (game.status !== 'LOBBY' && game.status !== 'ENDED') { // Allow re-join if ended? No, maybe just lobby
            // If player has a playerId and is already in the game, allow re-join
            const existingPlayer = playerId ? game.players.find(p => p.playerId === playerId) : null;
            if (!existingPlayer) {
                return callback({ error: 'Game already started' });
            }
        }

        let player;
        if (playerId) {
            player = game.players.find(p => p.playerId === playerId);
        }

        if (player) {
            // Player with this playerId already exists, update their socket and info
            player.id = socket.id;
            player.username = username; // Update username if changed
            player.team = team; // Update team if changed
            console.log(`Player ${username} (ID: ${playerId}) reconnected to game ${game.gameId}`);
        } else {
            // New player or player without a playerId
            const newPlayerId = `player_${Math.random().toString(36).substr(2, 9)}`;
            player = {
                id: socket.id,
                playerId: newPlayerId,
                username,
                team,
                score: 0,
                answers: [],
                totalCorrectAnswers: 0
            };
            const result = addPlayer(game.gameId, player);
            if (result.error) {
                return callback({ error: result.error });
            }
            console.log(`Player ${username} joined game ${game.gameId} with new playerId: ${newPlayerId}`);
        }

        updateActivity(game.gameId);
        socket.join(game.gameId);
        // Broadcast updated player list to Host (and everyone in lobby)
        io.to(game.gameId).emit('player_joined', { players: game.players });
        callback({ success: true, gameId: game.gameId, language: game.language, playerId: player.playerId });
    });

    socket.on('set_rounds', ({ gameId, rounds }) => {
        const game = getGameById(gameId);
        if (!game) return;

        game.maxRounds = Math.max(1, Math.min(5, rounds)); // Clamp between 1-5
        console.log(`Game ${gameId} rounds set to ${game.maxRounds}`);
        updateActivity(gameId);
    });

    socket.on('rejoin_game', ({ gameId, type }, callback) => {
        const game = getGameById(gameId);
        if (game) {
            // Clear empty timeout if it exists
            if (game.emptyTimeout) {
                console.log(`Clearing empty timeout for game ${gameId} due to rejoin`);
                clearTimeout(game.emptyTimeout);
                game.emptyTimeout = null;
            }

            // Add player back to socket room
            socket.join(gameId);
            console.log(`Socket ${socket.id} rejoined game ${gameId} as ${type || 'unknown'}`);

            // Send current state to the rejoining client
            socket.emit('game_state_sync', {
                status: game.status,
                currentQuestion: game.questions[game.currentQuestionIndex],
                players: game.players,
                scores: game.scores,
                currentRound: game.currentRound,
                maxRounds: game.maxRounds,
                gameId: game.gameId,
                joinCode: game.joinCode,
                categories: game.categories,
                categoryVotes: game.categoryVotes,
                selectedCategory: game.selectedCategory,
                timer: game.timer
            });

            if (callback) callback({ success: true });
        } else {
            if (callback) callback({ success: false, message: 'Game not found' });
        }
    });

    socket.on('start_game', ({ gameId }) => {
        const game = getGameById(gameId);
        if (!game) return;

        updateActivity(gameId);
        // Clear any existing timers before starting
        if (game.questionTimer) {
            clearInterval(game.questionTimer);
            game.questionTimer = null;
        }
        if (game.votingTimer) {
            clearInterval(game.votingTimer);
            game.votingTimer = null;
        }

        // Reset scores for new game
        game.scores = { Red: 0, Blue: 0 };
        game.players.forEach(p => {
            p.score = 0;
            p.answers = [];
            p.totalCorrectAnswers = 0;
        });

        // Start category voting phase
        startCategoryVoting(gameId);
    });

    socket.on('set_rounds', ({ gameId, rounds }) => {
        const game = getGameById(gameId);
        if (game) {
            game.maxRounds = rounds;
            console.log(`Game ${gameId} set to ${rounds} rounds`);
        }
    });

    socket.on('play_again', ({ gameId }) => {
        console.log(`Play again requested for game: ${gameId}`);
        const game = getGameById(gameId);
        if (!game) {
            console.log(`Game not found for play_again: ${gameId}`);
            return;
        }

        updateActivity(gameId);
        // Clear any existing timers
        if (game.questionTimer) {
            clearInterval(game.questionTimer);
            game.questionTimer = null;
        }
        if (game.votingTimer) {
            clearInterval(game.votingTimer);
            game.votingTimer = null;
        }

        // Keep scores, but reset answers for new questions
        game.players.forEach(p => { p.answers = []; });

        console.log(`Starting category voting for play_again in game: ${gameId}`);
        // Start category voting phase
        startCategoryVoting(gameId);
    });

    socket.on('reset_game', ({ gameId }) => {
        console.log(`Reset game requested for game: ${gameId}`);
        const game = getGameById(gameId);
        if (!game) {
            console.log(`Game not found for reset_game: ${gameId}`);
            return;
        }

        updateActivity(gameId);
        // Clear any existing timers
        if (game.questionTimer) {
            clearInterval(game.questionTimer);
            game.questionTimer = null;
        }
        if (game.votingTimer) {
            clearInterval(game.votingTimer);
            game.votingTimer = null;
        }

        game.status = 'LOBBY';
        game.scores = { Red: 0, Blue: 0 };
        game.players.forEach(p => {
            p.score = 0;
            p.answers = [];
            p.totalCorrectAnswers = 0;
        });
        game.questions = [];
        game.currentQuestionIndex = -1;
        game.usedQuestions = []; // Reset used questions pool for fresh start
        game.categoryVotes = {};
        game.playerVotes = {};
        game.selectedCategory = null;

        console.log(`Emitting game_reset for game: ${gameId}`);
        io.to(gameId).emit('game_reset'); // Client should go back to Lobby
        io.to(gameId).emit('player_joined', { players: game.players }); // Update list
    });

    socket.on('vote_category', ({ gameId, categoryId }) => {
        const game = getGameById(gameId);
        if (!game || game.status !== 'VOTING') return;

        updateActivity(gameId);
        const player = game.players.find(p => p.id === socket.id);
        if (!player) return;

        // Remove previous vote if exists
        const previousVote = game.playerVotes[socket.id];
        if (previousVote) {
            game.categoryVotes[previousVote] = (game.categoryVotes[previousVote] || 0) - 1;
        }

        // Record new vote
        game.playerVotes[socket.id] = categoryId;
        game.categoryVotes[categoryId] = (game.categoryVotes[categoryId] || 0) + 1;

        // Broadcast updated votes
        io.to(gameId).emit('voting_update', {
            categoryVotes: game.categoryVotes,
            playerVotes: game.playerVotes
        });

        // Check if all players voted
        if (Object.keys(game.playerVotes).length === game.players.length) {
            // All players voted - end voting early
            if (game.votingTimer) {
                clearInterval(game.votingTimer);
                game.votingTimer = null;
            }
            finalizeCategoryVoting(gameId);
        }
    });

    socket.on('submit_answer', ({ gameId, answerIndex }) => {
        const game = getGameById(gameId);
        if (!game || game.status !== 'PLAYING') {
            console.log(`submit_answer: Invalid game state. gameId=${gameId}, status=${game?.status}`);
            return;
        }

        updateActivity(gameId);
        // Find the player
        const player = game.players.find(p => p.id === socket.id);
        if (!player) {
            console.log(`submit_answer: Player not found. socketId=${socket.id}`);
            return;
        }

        // Prevent duplicate answers for the same question
        const currentQuestionIndex = game.currentQuestionIndex;
        if (player.answers[currentQuestionIndex] !== undefined) {
            console.log(`Player ${player.username} already answered question ${currentQuestionIndex + 1}`);
            return;
        }

        console.log(`submit_answer: ${player.username} answered question ${currentQuestionIndex + 1} with option ${answerIndex}`);

        // Record answer
        const currentQ = game.questions[currentQuestionIndex];
        const isCorrect = answerIndex === currentQ.correctIndex;

        // Store answer for this question index
        player.answers[currentQuestionIndex] = answerIndex;

        // Simple scoring: +10 for correct
        if (isCorrect) {
            player.score += 10;
            player.totalCorrectAnswers = (player.totalCorrectAnswers || 0) + 1;
            // Update team score
            if (!game.scores[player.team]) game.scores[player.team] = 0;
            game.scores[player.team] += 10;
            console.log(`submit_answer: Correct! ${player.username} score=${player.score}, ${player.team} team score=${game.scores[player.team]}`);
        } else {
            console.log(`submit_answer: Incorrect answer from ${player.username}`);
        }

        // Check if all players have answered
        checkAllPlayersAnswered(gameId);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
        // Find and clean up games where this player was present
        // This prevents memory leaks from abandoned games
        for (const [key, value] of games.entries()) {
            // Skip join code mappings (string -> gameId)
            if (typeof value === 'string') continue;

            const game = value;

            // Check if the disconnected user is the Host
            if (game.hostId === socket.id) {
                console.log(`Host disconnected from game ${game.gameId}. Ending game.`);
                io.to(game.gameId).emit('game_over', {
                    reason: 'host_disconnected',
                    message: 'Host disconnected. Game over.'
                });
                const { deleteGame } = require('./gameStore');
                deleteGame(game.gameId);
                return; // Exit loop as game is deleted
            }

            if (game && game.players) {
                const wasInGame = game.players.some(p => p.id === socket.id);
                if (wasInGame) {
                    const playerName = game.players.find(p => p.id === socket.id)?.username;
                    removePlayer(game.gameId, socket.id);
                    console.log(`Player ${playerName} removed from game ${game.gameId}. Remaining players: ${game.players.length}`);

                    // Notify other players
                    io.to(game.gameId).emit('player_joined', { players: game.players });

                    // If no players left and game is in progress, clean up timer
                    if (game.players.length === 0 && game.questionTimer) {
                        clearInterval(game.questionTimer);
                        game.questionTimer = null;
                        console.log(`Cleaned up timer for empty game: ${game.gameId}`);
                        // Notify host that game is paused due to no players
                        io.to(game.gameId).emit('game_paused', { reason: 'no_players' });

                        // Start 5-minute timeout to clear game if no one reconnects
                        if (game.emptyTimeout) clearTimeout(game.emptyTimeout);

                        console.log(`Starting 5-minute cleanup timeout for empty game ${game.gameId}`);
                        game.emptyTimeout = setTimeout(() => {
                            console.log(`Game ${game.gameId} timed out due to no players. Deleting...`);
                            io.to(game.gameId).emit('game_over', { reason: 'timeout' }); // Notify host if still there
                            deleteGame(game.gameId);
                        }, 5 * 60 * 1000); // 5 minutes
                    } else if (game.status === 'PLAYING') {
                        // Check if the remaining players have all answered
                        // This prevents waiting for a disconnected player
                        checkAllPlayersAnswered(game.gameId);
                    }
                }
            }
        }
    });
});

const VOTING_DURATION_SEC = 10;

function startCategoryVoting(gameId) {
    const game = getGameById(gameId);
    if (!game) return;

    game.status = 'VOTING';
    game.categoryVotes = {};
    game.playerVotes = {};
    game.selectedCategory = null;

    // Get category info for display
    const CATEGORIES = getCategoriesMetadata();
    const categoryInfo = Object.values(CATEGORIES).map(cat => ({
        id: cat.id,
        name: cat.name,
        nameAr: cat.nameAr,
        icon: cat.icon,
        color: cat.color
    }));

    // Emit voting start to all clients
    io.to(gameId).emit('voting_started', {
        categories: categoryInfo,
        duration: VOTING_DURATION_SEC
    });

    // Start voting timer
    let timeLeft = VOTING_DURATION_SEC;
    game.votingTimer = setInterval(() => {
        timeLeft--;
        if (timeLeft <= 0) {
            clearInterval(game.votingTimer);
            game.votingTimer = null;
            finalizeCategoryVoting(gameId);
        }
    }, 1000);
}

function finalizeCategoryVoting(gameId) {
    const game = getGameById(gameId);
    if (!game) return;

    const CATEGORIES = getCategoriesMetadata();

    // Find category with most votes
    const votes = game.categoryVotes;
    let maxVotes = 0;
    let winningCategories = [];

    Object.keys(votes).forEach(categoryId => {
        if (votes[categoryId] > maxVotes) {
            maxVotes = votes[categoryId];
            winningCategories = [categoryId];
        } else if (votes[categoryId] === maxVotes) {
            winningCategories.push(categoryId);
        }
    });

    // Handle tie or no votes
    let selectedCategoryId;
    let isTie = false;

    if (winningCategories.length === 0 || maxVotes === 0) {
        // No votes - random selection
        const categoryIds = Object.keys(CATEGORIES);
        selectedCategoryId = categoryIds[Math.floor(Math.random() * categoryIds.length)];
        isTie = true;
    } else if (winningCategories.length > 1) {
        // Tie - random selection from winners
        selectedCategoryId = winningCategories[Math.floor(Math.random() * winningCategories.length)];
        isTie = true;
    } else {
        selectedCategoryId = winningCategories[0];
    }

    game.selectedCategory = selectedCategoryId;
    const selectedCat = CATEGORIES[selectedCategoryId.toUpperCase()];

    // Notify clients
    io.to(gameId).emit('category_selected', {
        category: {
            id: selectedCat.id,
            name: selectedCat.name,
            nameAr: selectedCat.nameAr,
            icon: selectedCat.icon,
            color: selectedCat.color
        },
        isTie,
        votes: game.categoryVotes
    });

    // Start the game after short delay - load questions from Firestore
    setTimeout(async () => {
        game.status = 'PLAYING';
        game.questions = await selectUnusedQuestions(game, 10);
        game.currentQuestionIndex = 0;

        // Clear player answers for the new round
        // IMPORTANT: We must clear answers so players can answer the new set of questions
        // We keep scores and totalCorrectAnswers for cumulative tracking
        game.players.forEach(p => {
            p.answers = [];
        });

        io.to(gameId).emit('game_started');

        setTimeout(() => {
            sendQuestion(gameId);
        }, 1000);
    }, 3000); // 3 second delay to show selected category
}

async function selectUnusedQuestions(game, count = 10) {
    // Get questions from Firestore for the selected category
    const categoryId = game.selectedCategory || 'GENERAL';

    try {
        // Get random questions from Firestore, excluding already used question IDs
        const questions = await getRandomQuestions(categoryId, count, game.usedQuestionIds || []);

        // Track the IDs of questions we're using
        if (!game.usedQuestionIds) {
            game.usedQuestionIds = [];
        }
        game.usedQuestionIds.push(...questions.map(q => q.id));

        // Convert Firestore questions to game format (keep both languages)
        const formattedQuestions = questions.map(q => ({
            id: q.id,
            question: q.question,
            questionAr: q.questionAr,
            options: q.options,
            optionsAr: q.optionsAr,
            correctIndex: q.correctIndex
        }));

        return formattedQuestions;
    } catch (error) {
        console.error(`Error selecting questions for category ${categoryId}:`, error);
        return [];
    }
}

function checkAllPlayersAnswered(gameId) {
    const game = getGameById(gameId);
    if (!game || game.status !== 'PLAYING') return;

    const currentQuestionIndex = game.currentQuestionIndex;

    console.log(`checkAllPlayersAnswered: game=${gameId}, question=${currentQuestionIndex + 1}, players=${game.players.length}`);

    // Only check if there are players
    if (game.players.length === 0) return;

    const allAnswered = game.players.every(player =>
        player.answers[currentQuestionIndex] !== undefined
    );

    console.log(`checkAllPlayersAnswered: allAnswered=${allAnswered}, timerExists=${!!game.questionTimer}`);

    if (allAnswered && game.questionTimer) {
        console.log(`All players answered question ${currentQuestionIndex + 1}, advancing...`);
        // Clear the timer and advance immediately
        clearInterval(game.questionTimer);
        game.questionTimer = null;

        // Notify clients that all players answered
        io.to(gameId).emit('all_players_answered');

        // Small delay to let players see they submitted
        setTimeout(() => {
            game.currentQuestionIndex++;
            console.log(`checkAllPlayersAnswered: Advanced to question index ${game.currentQuestionIndex}`);
            sendQuestion(gameId);
        }, 1000);
    }
}

function sendQuestion(gameId) {
    const game = getGameById(gameId);
    if (!game) {
        console.log(`sendQuestion: Game not found: ${gameId}`);
        return;
    }

    console.log(`sendQuestion: gameId=${gameId}, currentIndex=${game.currentQuestionIndex}, totalQuestions=${game.questions.length}`);

    if (game.currentQuestionIndex >= game.questions.length) {
        console.log(`sendQuestion: All questions answered, ending game ${gameId}`);
        endGame(gameId);
        return;
    }

    const question = game.questions[game.currentQuestionIndex];

    // Get the category's time limit (default to 15 seconds if not specified)
    const categoryId = game.selectedCategory || 'GENERAL';
    const CATEGORIES = getCategoriesMetadata();
    const category = CATEGORIES[categoryId.toUpperCase()];
    const questionDuration = category?.timeLimit || GAME_DURATION_SEC;

    console.log(`sendQuestion: Sending question ${game.currentQuestionIndex + 1}/${game.questions.length}, duration=${questionDuration}s`);

    // Send question to TV (Host) and Options to Players
    // Send both English and Arabic versions
    io.to(gameId).emit('new_question', {
        question: question.question,
        questionAr: question.questionAr,
        options: question.options,
        optionsAr: question.optionsAr,
        duration: questionDuration,
        questionIndex: game.currentQuestionIndex + 1,
        totalQuestions: game.questions.length
    });

    // Clear any existing timer
    if (game.questionTimer) {
        console.log(`sendQuestion: Clearing existing timer for game ${gameId}`);
        clearInterval(game.questionTimer);
        game.questionTimer = null;
    }

    // Start timer for this question
    let timeLeft = questionDuration;

    // Broadcast initial time immediately
    io.to(gameId).emit('timer_tick', { timeLeft });

    game.questionTimer = setInterval(() => {
        timeLeft--;

        // Broadcast time remaining to all clients
        io.to(gameId).emit('timer_tick', { timeLeft });

        if (timeLeft <= 0) {
            console.log(`sendQuestion: Timer expired for question ${game.currentQuestionIndex + 1} in game ${gameId}`);
            clearInterval(game.questionTimer);
            game.questionTimer = null;
            // End of question - move to next
            game.currentQuestionIndex++;
            console.log(`sendQuestion: Moving to next question. New index: ${game.currentQuestionIndex}`);
            sendQuestion(gameId);
        }
    }, 1000);
}

function endGame(gameId) {
    const game = getGameById(gameId);
    if (!game) {
        console.log(`endGame: Game not found: ${gameId}`);
        return;
    }

    console.log(`endGame: Ending game ${gameId}`);

    // Clear any existing timer to prevent memory leaks
    if (game.questionTimer) {
        clearInterval(game.questionTimer);
        game.questionTimer = null;
    }

    // Increment round counter
    game.currentRound++;
    console.log(`endGame: Round ${game.currentRound}/${game.maxRounds} completed`);

    // Check if there are more rounds to play
    if (game.currentRound < game.maxRounds) {
        // More rounds remaining - emit round_ended instead of game_over
        console.log(`endGame: Starting next round countdown for game ${gameId}`);
        io.to(gameId).emit('round_ended', {
            currentRound: game.currentRound,
            maxRounds: game.maxRounds,
            scores: game.scores,
            players: game.players
        });

        // Auto-start next round after 10 seconds
        setTimeout(() => {
            const g = getGameById(gameId);
            if (!g || g.status === 'ENDED') return;

            console.log(`endGame: Auto-starting round ${g.currentRound + 1} for game ${gameId}`);
            startCategoryVoting(gameId);
        }, 10000); // 10 seconds
    } else {
        // All rounds completed - emit game_over
        game.status = 'ENDED';
        console.log(`endGame: Emitting game_over for game ${gameId}`);
        io.to(gameId).emit('game_over', {
            scores: game.scores,
            players: game.players,
            questions: game.questions,
            totalQuestions: (game.maxRounds * 10) // Assuming 10 questions per round
        });
    }
}

const PORT = process.env.PORT || 8080;
const HOST = process.env.NODE_ENV === 'production' ? '0.0.0.0' : 'localhost';

server.listen(PORT, HOST, () => {
    console.log(`Server running on ${HOST}:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`Client URL: ${process.env.CLIENT_URL || 'http://localhost:5173'}`);

    // Run cleanup every 5 minutes to remove inactive games
    setInterval(() => {
        const cleaned = cleanupInactiveGames();
        if (cleaned > 0) {
            console.log(`Cleaned up ${cleaned} inactive games. Active games: ${getActiveGamesCount()}`);
        }
    }, 5 * 60 * 1000); // 5 minutes

    console.log('Game cleanup scheduled every 5 minutes');
});
