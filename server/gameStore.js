const { v4: uuidv4 } = require('uuid');

const games = new Map();

// Helper to generate a short join code (e.g., 4 uppercase letters)
const generateJoinCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let code = '';
    for (let i = 0; i < 4; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
};

const createGame = () => {
    const gameId = uuidv4();
    let joinCode = generateJoinCode();

    // Ensure uniqueness of join code
    while ([...games.values()].some(g => g.joinCode === joinCode)) {
        joinCode = generateJoinCode();
    }

    const gameState = {
        gameId,
        joinCode,
        status: 'LOBBY', // LOBBY, VOTING, PLAYING, ENDED
        players: [], // { id, username, team, score }
        currentRound: 0,
        maxRounds: 1, // Default to 1 round, can be set by host
        questions: [], // To be populated
        currentQuestionIndex: -1,
        answers: {}, // { playerId: answerIndex }
        scores: { team1: 0, team2: 0 },
        teams: ['Red', 'Blue'], // Default teams
        questionTimer: null, // Track the question timer for cleanup
        usedQuestionIds: [], // Track Firestore question IDs used across rounds
        usedCategories: [], // Track used categories to prevent duplicates
        categoryVotes: {}, // { categoryId: count }
        playerVotes: {}, // { playerId: categoryId }
        selectedCategory: null, // The chosen category for the round
        votingTimer: null, // Track voting timer for cleanup
        language: 'en', // Host's selected language
        lastActivity: Date.now(), // Track last activity for cleanup
        createdAt: Date.now() // Track creation time
    };

    games.set(gameId, gameState);
    games.set(joinCode, gameId); // Map joinCode to gameId for easy lookup

    return gameState;
};

const getGameByCode = (joinCode) => {
    const gameId = games.get(joinCode);
    if (!gameId) return null;
    return games.get(gameId);
};

const getGameById = (gameId) => {
    return games.get(gameId);
};

const addPlayer = (gameId, player) => {
    const game = games.get(gameId);
    if (!game) return null;

    // Check if username taken
    if (game.players.some(p => p.username === player.username)) {
        // Allow reconnect? For now, just reject or append number
        // returning error for simplicity
        return { error: 'Username taken' };
    }

    game.players.push({
        ...player,
        score: 0,
        answers: [] // Store answer indices
    });
    return { game };
};

const removePlayer = (gameId, playerId) => {
    const game = games.get(gameId);
    if (!game) return;
    game.players = game.players.filter(p => p.id !== playerId);
};

const updateActivity = (gameId) => {
    const game = games.get(gameId);
    if (game && typeof game === 'object') {
        game.lastActivity = Date.now();
    }
};

const deleteGame = (gameId) => {
    const game = games.get(gameId);
    if (!game || typeof game === 'string') return;

    // Clear timers if any
    if (game.questionTimer) {
        clearInterval(game.questionTimer);
    }
    if (game.votingTimer) {
        clearInterval(game.votingTimer);
    }
    if (game.emptyTimeout) {
        clearTimeout(game.emptyTimeout);
    }

    // Remove joinCode mapping
    if (game.joinCode) {
        games.delete(game.joinCode);
    }

    // Remove game
    games.delete(gameId);
};

const cleanupInactiveGames = () => {
    const now = Date.now();
    const INACTIVITY_TIMEOUT = 30 * 60 * 1000; // 30 minutes
    const MAX_GAME_AGE = 4 * 60 * 60 * 1000; // 4 hours
    const LOBBY_TIMEOUT = 2 * 60 * 60 * 1000; // 2 hours for lobby games

    let cleanedCount = 0;

    for (const [key, value] of games.entries()) {
        // Skip join code mappings (they're just strings pointing to gameIds)
        if (typeof value === 'string') continue;

        const game = value;
        const gameId = key;

        const timeSinceActivity = now - game.lastActivity;
        const gameAge = now - game.createdAt;

        // Clean up if:
        // 1. Game ended and inactive for 30 minutes
        // 2. Game is older than 4 hours (regardless of status)
        // 3. Game in LOBBY with no players and older than 2 hours
        // 4. Game not in LOBBY, has no players, and inactive for 30 minutes

        let shouldCleanup = false;
        let reason = '';

        if (game.status === 'ENDED' && timeSinceActivity > INACTIVITY_TIMEOUT) {
            shouldCleanup = true;
            reason = 'ended and inactive';
        } else if (gameAge > MAX_GAME_AGE) {
            shouldCleanup = true;
            reason = 'max age exceeded';
        } else if (game.status === 'LOBBY' && game.players.length === 0 && gameAge > LOBBY_TIMEOUT) {
            shouldCleanup = true;
            reason = 'lobby timeout with no players';
        } else if (game.status !== 'LOBBY' && game.players.length === 0 && timeSinceActivity > INACTIVITY_TIMEOUT) {
            shouldCleanup = true;
            reason = 'no players and inactive';
        }

        if (shouldCleanup) {
            console.log(`Cleaning up game ${gameId} (${reason}, age: ${Math.round(gameAge / 60000)}m, inactive: ${Math.round(timeSinceActivity / 60000)}m, status: ${game.status}, players: ${game.players.length})`);
            deleteGame(gameId);
            cleanedCount++;
        }
    }

    if (cleanedCount > 0) {
        console.log(`Cleaned up ${cleanedCount} inactive games. Active games: ${getActiveGamesCount()}`);
    }

    return cleanedCount;
};

const getActiveGamesCount = () => {
    let count = 0;
    for (const [, value] of games.entries()) {
        // Only count actual game objects, not join code mappings
        if (typeof value === 'object') {
            count++;
        }
    }
    return count;
};

module.exports = {
    createGame,
    getGameByCode,
    getGameById,
    addPlayer,
    removePlayer,
    updateActivity,
    deleteGame,
    cleanupInactiveGames,
    getActiveGamesCount,
    games // Export games Map for cleanup operations
};
