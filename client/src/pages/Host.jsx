import React, { useEffect, useState } from 'react';
import { socket } from '../socket';
import { QRCodeSVG } from 'qrcode.react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { useSounds } from '../hooks/useSounds';

const Host = () => {
    const { t, i18n } = useTranslation();
    const sounds = useSounds();
    const [gameId, setGameId] = useState(null);
    const [joinCode, setJoinCode] = useState(null);
    const [players, setPlayers] = useState([]);
    const [status, setStatus] = useState('LOADING'); // LOADING, LOBBY, VOTING, PLAYING, ENDED
    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [timer, setTimer] = useState(0);
    const [finalQuestions, setFinalQuestions] = useState([]);
    const [scores, setScores] = useState({ Red: 0, Blue: 0 });
    const [categories, setCategories] = useState([]);
    const [categoryVotes, setCategoryVotes] = useState({});
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [isTieBreaker, setIsTieBreaker] = useState(false);
    const [selectedRounds, setSelectedRounds] = useState(1);
    const [currentRound, setCurrentRound] = useState(0);
    const [maxRounds, setMaxRounds] = useState(1);
    const [totalQuestions, setTotalQuestions] = useState(0);
    const [roundCountdown, setRoundCountdown] = useState(0);

    const isArabic = i18n.language === 'ar';

    const handleRoundsChange = (rounds) => {
        setSelectedRounds(rounds);
    };

    // Broadcast language changes to all players
    useEffect(() => {
        if (gameId) {
            socket.emit('set_language', { gameId, language: i18n.language });
        }
    }, [i18n.language, gameId]);

    useEffect(() => {
        // Prevent multiple game creations
        const createGame = () => {
            socket.emit('create_game', { language: i18n.language });
            socket.once('game_created', ({ gameId, joinCode }) => {
                setGameId(gameId);
                setJoinCode(joinCode);
                setStatus('LOBBY');
                localStorage.setItem('hostGameId', gameId);
            });
        };
        // Check if gameId exists in localStorage and try to reconnect
        const storedGameId = localStorage.getItem('hostGameId');
        if (storedGameId && !gameId) {
            console.log('Attempting to reconnect to game:', storedGameId);
            socket.emit('rejoin_game', { gameId: storedGameId, type: 'HOST' }, (response) => {
                if (response && response.success) {
                    console.log('Reconnected successfully to game:', storedGameId);
                    // State will be synced via 'game_state_sync' event
                } else {
                    console.log('Failed to reconnect, creating new game:', response ? response.message : 'No response');
                    localStorage.removeItem('hostGameId'); // Clear invalid gameId
                    createGame();
                }
            });
        } else if (!gameId) {
            // Only create a new game if no gameId is set and no stored gameId was found/reconnected
            createGame();
        }
    }, [gameId, i18n.language]);

    useEffect(() => {
        // Listeners
        socket.on('connect', () => {
            console.log('Socket connected');
        });

        socket.on('disconnect', (reason) => {
            console.log('Socket disconnected:', reason);
        });

        socket.on('connect_error', (error) => {
            console.error('Socket connection error:', error);
        });

        socket.on('player_joined', (data) => {
            setPlayers(data.players);
        });

        socket.on('voting_started', (data) => {
            setStatus('VOTING');
            setCategories(data.categories);
            setCategoryVotes({});
            setSelectedCategory(null); // Reset selected category
        });

        socket.on('voting_update', (data) => {
            setCategoryVotes(data.categoryVotes);
        });

        socket.on('category_selected', (data) => {
            setSelectedCategory(data.category);
            setIsTieBreaker(data.isTie);
            // Status stays VOTING to show the selected category for 3 seconds
        });

        socket.on('game_started', () => {
            setStatus('PLAYING');
            setCurrentQuestion(null); // Reset to show "Get Ready" state
            setSelectedCategory(null); // Clear the selected category display
        });



        socket.on('game_paused', ({ reason }) => {
            if (reason === 'no_players') {
                setStatus('PAUSED');
            }
        });

        socket.on('game_reset', () => {
            console.log('Game reset received');
            setStatus('LOBBY');
            setScores({ Red: 0, Blue: 0 });
            setFinalQuestions([]);
            setCategoryVotes({});
            setSelectedCategory(null);
        });

        socket.on('new_question', (data) => {
            setCurrentQuestion(data);
            setTimer(data.duration);
            // Play new question sound
            sounds.playNewQuestion();
            // Start tick-tock countdown
            sounds.startTickTock(data.duration);
        });

        socket.on('timer_tick', (data) => {
            // Use server timer for accuracy
            setTimer(data.timeLeft);
        });

        socket.on('game_over', (data) => {
            // Stop tick-tock and play game over sound
            sounds.stopTickTock();
            sounds.playGameOver();

            setStatus('ENDED');
            // Stop tick-tock
            sounds.stopTickTock();

            setScores(data.scores);
            setPlayers(data.players);
            setFinalQuestions(data.questions);
            setTotalQuestions(data.totalQuestions || data.questions.length);
            setStatus('ENDED');
            // Play game over sound
            sounds.playGameOver();
        });

        socket.on('round_ended', (data) => {
            // Stop tick-tock
            sounds.stopTickTock();

            // Update round info
            setCurrentRound(data.currentRound);
            setMaxRounds(data.maxRounds);
            setScores(data.scores);
            setPlayers(data.players);
            setStatus('ROUND_ENDED');

            // Start countdown
            setRoundCountdown(10);
            const countdownInterval = setInterval(() => {
                setRoundCountdown((prev) => {
                    if (prev <= 1) {
                        clearInterval(countdownInterval);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        });

        socket.on('game_state_sync', (state) => {
            console.log('Game state synced:', state);
            setStatus(state.status);
            if (state.currentQuestion) setCurrentQuestion(state.currentQuestion);
            if (state.players) setPlayers(state.players);
            if (state.scores) setScores(state.scores);
            if (state.currentRound !== undefined) setCurrentRound(state.currentRound);
            if (state.maxRounds !== undefined) setMaxRounds(state.maxRounds);
            if (state.gameId) setGameId(state.gameId);
            if (state.joinCode) setJoinCode(state.joinCode);
            if (state.categories) setCategories(state.categories);
            if (state.categoryVotes) setCategoryVotes(state.categoryVotes);
            if (state.selectedCategory) setSelectedCategory(state.selectedCategory);
            if (state.isTieBreaker !== undefined) setIsTieBreaker(state.isTieBreaker);
            if (state.timer !== undefined) setTimer(state.timer);
        });

        return () => {
            // Stop sounds
            sounds.stopTickTock();

            socket.off('connect');
            socket.off('disconnect');
            socket.off('connect_error');
            socket.off('player_joined');
            socket.off('voting_started');
            socket.off('voting_update');
            socket.off('category_selected');
            socket.off('game_started');
            socket.off('new_question');
            socket.off('timer_tick');
            socket.off('game_over');
            socket.off('round_ended');
            socket.off('game_reset');
            socket.off('game_state_sync');
        };
    }, [sounds]); // Only sounds as dependency

    const startGame = () => {
        console.log('Starting game with gameId:', gameId);
        // First set the number of rounds
        socket.emit('set_rounds', { gameId, rounds: selectedRounds });
        // Then start the game
        socket.emit('start_game', { gameId });
    };

    const playAgain = () => {
        console.log('Play again clicked with gameId:', gameId);
        if (!gameId) {
            console.error('No gameId available for play_again');
            return;
        }
        socket.emit('play_again', { gameId });
    };

    const newGame = () => {
        console.log('New game clicked with gameId:', gameId);
        if (!gameId) {
            console.error('No gameId available for reset_game');
            return;
        }
        socket.emit('reset_game', { gameId });
    };

    if (status === 'LOADING') {
        return (
            <>
                <LanguageSwitcher />
                <div className="animate-fade-in">{t('host.creatingGame')}</div>
            </>
        );
    }

    const handleKeyDown = (e, action) => {
        if (e.key === 'Enter') {
            action();
        }
    };

    if (status === 'LOBBY') {
        const joinUrl = `${window.location.origin}/play?code=${joinCode}`;

        return (
            <>
                <LanguageSwitcher />
                <div className="card animate-fade-in" style={{
                    width: '98vw',
                    maxWidth: '98vw',
                    height: '90vh',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '2rem',
                    overflow: 'hidden',
                    boxSizing: 'border-box'
                }}>
                    <div>
                        <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>{t('host.joinTitle')}</h1>
                        <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', marginBottom: '2rem' }}>
                            <div style={{ background: 'white', padding: '1rem', borderRadius: '1rem' }}>
                                <QRCodeSVG value={joinUrl} size={180} />
                            </div>
                            <div style={{ textAlign: isArabic ? 'right' : 'left' }}>
                                <h2 style={{ fontSize: '4rem', margin: 0, color: 'var(--accent-cyan)' }}>{joinCode}</h2>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '1.3rem' }}>{t('host.enterCode')}</p>
                            </div>
                        </div>
                    </div>

                    <div style={{
                        display: 'flex',
                        gap: '2rem',
                        justifyContent: 'center',
                        flex: 1,
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            flex: 1,
                            background: '#1e1b4b',
                            padding: '1.5rem',
                            borderRadius: '1rem',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center'
                        }}>
                            <h3 style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                                {isArabic ? 'عدد الجولات' : 'Number of Rounds'}
                            </h3>
                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                                {[1, 2, 3].map(num => (
                                    <div
                                        key={num}
                                        tabIndex="0"
                                        role="button"
                                        onClick={() => handleRoundsChange(num)}
                                        onKeyDown={(e) => handleKeyDown(e, () => handleRoundsChange(num))}
                                        style={{
                                            width: '60px',
                                            height: '60px',
                                            borderRadius: '50%',
                                            background: selectedRounds === num ? 'var(--accent-cyan)' : '#334155',
                                            color: selectedRounds === num ? '#0f172a' : 'white',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '1.5rem',
                                            fontWeight: 'bold',
                                            cursor: 'pointer',
                                            border: selectedRounds === num ? '4px solid white' : '2px solid transparent',
                                            transition: 'all 0.2s',
                                            outline: 'none'
                                        }}
                                        className="round-selector"
                                    >
                                        {num}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div style={{
                            flex: 1,
                            background: '#1e1b4b',
                            padding: '1.5rem',
                            borderRadius: '1rem',
                            overflowY: 'auto'
                        }}>
                            <h3 style={{ color: 'var(--text-secondary)', marginBottom: '1rem', position: 'sticky', top: 0, background: '#1e1b4b' }}>
                                {t('host.redTeam')} ({players.filter(p => p.team === 'Red').length})
                            </h3>
                            {players.filter(p => p.team === 'Red').map(p => (
                                <div key={p.id} className="animate-slide-in" style={{ padding: '0.5rem', borderBottom: '1px solid #334155' }}>
                                    {p.username}
                                </div>
                            ))}
                        </div>

                        <div style={{
                            flex: 1,
                            background: '#1e1b4b',
                            padding: '1.5rem',
                            borderRadius: '1rem',
                            overflowY: 'auto'
                        }}>
                            <h3 style={{ color: 'var(--text-secondary)', marginBottom: '1rem', position: 'sticky', top: 0, background: '#1e1b4b' }}>
                                {t('host.blueTeam')} ({players.filter(p => p.team === 'Blue').length})
                            </h3>
                            {players.filter(p => p.team === 'Blue').map(p => (
                                <div key={p.id} className="animate-slide-in" style={{ padding: '0.5rem', borderBottom: '1px solid #334155' }}>
                                    {p.username}
                                </div>
                            ))}
                        </div>
                    </div>

                    <button
                        className="btn-primary"
                        onClick={startGame}
                        tabIndex="0"
                        onKeyDown={(e) => handleKeyDown(e, startGame)}
                        disabled={players.length === 0}
                        style={{
                            marginTop: '2rem',
                            fontSize: '2rem',
                            padding: '1.5rem',
                            width: '100%',
                            opacity: players.length === 0 ? 0.5 : 1
                        }}
                    >
                        {t('host.startGame')}
                    </button>
                </div>
            </>
        );
    }

    if (status === 'VOTING') {
        // Show round countdown screen if countdown is active
        if (roundCountdown > 0) {
            return (
                <>
                    <LanguageSwitcher />
                    <div className="card animate-fade-in" style={{
                        width: '95vw',
                        maxWidth: '1400px',
                        height: '90vh',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        padding: '2rem',
                        textAlign: 'center'
                    }}>
                        <h1 style={{
                            fontSize: 'clamp(3rem, 8vw, 8rem)',
                            marginBottom: '2rem',
                            background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-pink))',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>
                            {isArabic ? `الجولة ${currentRound + 1} / ${maxRounds}` : `Round ${currentRound + 1} / ${maxRounds}`}
                        </h1>
                        <p style={{
                            fontSize: '2rem',
                            color: 'var(--text-secondary)',
                            marginBottom: '3rem'
                        }}>
                            {isArabic ? 'الجولة القادمة تبدأ في' : 'Next round starts in'}
                        </p>
                        <div style={{
                            fontSize: 'clamp(5rem, 15vw, 15rem)',
                            fontWeight: 'bold',
                            color: 'var(--accent-cyan)',
                            textShadow: '0 0 30px rgba(6, 182, 212, 0.5)'
                        }}>
                            {roundCountdown}
                        </div>
                        <div style={{
                            marginTop: '3rem',
                            padding: '2rem',
                            background: 'rgba(30, 27, 75, 0.5)',
                            borderRadius: '12px',
                            display: 'flex',
                            gap: '3rem',
                            justifyContent: 'center'
                        }}>
                            <div>
                                <div style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                                    {isArabic ? 'الفريق الأحمر' : 'Red Team'}
                                </div>
                                <div style={{ fontSize: '3rem', color: 'var(--accent-pink)', fontWeight: 'bold' }}>
                                    {scores.Red || 0}
                                </div>
                            </div>
                            <div>
                                <div style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                                    {isArabic ? 'الفريق الأزرق' : 'Blue Team'}
                                </div>
                                <div style={{ fontSize: '3rem', color: 'var(--accent-cyan)', fontWeight: 'bold' }}>
                                    {scores.Blue || 0}
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            );
        }

        return (
            <>
                <LanguageSwitcher />
                <LanguageSwitcher />
                <div className="card animate-fade-in" style={{
                    width: '100vw',
                    height: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '1rem',
                    overflow: 'hidden',
                    boxSizing: 'border-box',
                    borderRadius: 0,
                    margin: 0,
                    maxWidth: 'none'
                }}>
                    <div>
                        <h1 style={{
                            fontSize: '2.5rem',
                            marginBottom: '0.5rem',
                            background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-pink))',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            textAlign: 'center'
                        }}>
                            {isArabic ? '🗳️ التصويت جارٍ...' : '🗳️ Voting in Progress...'}
                        </h1>
                        {maxRounds > 1 && (
                            <p style={{ fontSize: '1.5rem', color: 'var(--accent-cyan)', marginBottom: '0.5rem', textAlign: 'center' }}>
                                {isArabic ? `الجولة ${currentRound + 1} / ${maxRounds}` : `Round ${currentRound + 1} / ${maxRounds}`}
                            </p>
                        )}
                        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '1rem', textAlign: 'center' }}>
                            {isArabic ? 'اللاعبون يصوتون لفئة الأسئلة' : 'Players are voting for question category'}
                        </p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                        gap: '1rem',
                        flex: 1,
                        alignContent: 'center',
                        justifyContent: 'center',
                        padding: '1rem'
                    }}>
                        {categories.map((cat) => {
                            const votes = categoryVotes[cat.id] || 0;
                            const maxVotes = Math.max(...Object.values(categoryVotes), 0);
                            const isLeading = votes > 0 && votes === maxVotes;
                            const isSelected = selectedCategory && selectedCategory.id === cat.id;

                            return (
                                <div key={cat.id} className="card" style={{
                                    background: isSelected
                                        ? `linear-gradient(135deg, ${cat.color}44, ${cat.color}22)`
                                        : `linear-gradient(135deg, ${cat.color}22, ${cat.color}11)`,
                                    border: isSelected
                                        ? `4px solid ${cat.color}`
                                        : (isLeading ? `2px solid ${cat.color}` : '2px solid transparent'),
                                    padding: '1rem',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'all 0.3s ease',
                                    transform: isSelected ? 'scale(1.05)' : (isLeading ? 'scale(1.02)' : 'scale(1)'),
                                    boxShadow: isSelected ? `0 0 20px ${cat.color}66` : 'none',
                                    opacity: selectedCategory && !isSelected ? 0.5 : 1,
                                    minHeight: '180px'
                                }}>
                                    <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>{cat.icon}</div>
                                    <h3 style={{
                                        fontSize: '1.4rem',
                                        color: cat.color,
                                        marginBottom: '0.25rem',
                                        textAlign: 'center',
                                        lineHeight: '1.1',
                                        height: '3.2rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        {isArabic ? cat.nameAr : cat.name}
                                    </h3>
                                    <div style={{
                                        textAlign: 'center',
                                        fontSize: '2.5rem',
                                        fontWeight: 'bold',
                                        color: 'white',
                                        marginBottom: '0'
                                    }}>
                                        {votes}
                                    </div>
                                    <div style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '1rem' }}>
                                        {isArabic ? 'أصوات' : 'votes'}
                                    </div>
                                    {isSelected && (
                                        <div style={{
                                            marginTop: '0.5rem',
                                            color: 'var(--accent-green)',
                                            fontSize: '1.2rem',
                                            fontWeight: 'bold',
                                            animation: 'pulse 1s infinite'
                                        }}>
                                            {isTieBreaker
                                                ? (isArabic ? '🎲 عشوائي' : '🎲 Random')
                                                : (isArabic ? '✓ تم الاختيار' : '✓ Selected')
                                            }
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </>
        );
    }

    if (status === 'PLAYING' && currentQuestion) {
        const questionText = isArabic && currentQuestion.questionAr ? currentQuestion.questionAr : currentQuestion.question;

        // Calculate answered count
        const answeredCount = players.filter(p =>
            p.answers && p.answers[currentQuestion.questionIndex - 1] !== undefined
        ).length;

        return (
            <>
                <LanguageSwitcher />
                <div className="card animate-fade-in" style={{
                    width: '98vw',
                    maxWidth: '98vw',
                    height: '95vh',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '2rem',
                    overflow: 'hidden',
                    boxSizing: 'border-box'
                }}>
                    {/* Header: Question Info & Timer */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        width: '100%',
                        marginBottom: '1rem',
                        padding: '0 2rem'
                    }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <span style={{ fontSize: '2rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>
                                {t('host.question')} <span style={{ color: 'white' }}>{currentQuestion.questionIndex}</span> / {currentQuestion.totalQuestions}
                            </span>
                            {maxRounds > 1 && (
                                <span style={{ fontSize: '1.8rem', color: 'var(--accent-cyan)' }}>
                                    {isArabic ? `الجولة ${currentRound + 1} / ${maxRounds}` : `Round ${currentRound + 1} / ${maxRounds}`}
                                </span>
                            )}
                        </div>

                        {/* Timer */}
                        <div style={{
                            position: 'relative',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '120px',
                            height: '120px',
                            borderRadius: '50%',
                            background: timer <= 5 ? 'rgba(236, 72, 153, 0.2)' : 'rgba(6, 182, 212, 0.2)',
                            border: `4px solid ${timer <= 5 ? 'var(--accent-pink)' : 'var(--accent-cyan)'}`,
                            animation: timer <= 5 ? 'pulse 1s infinite' : 'none'
                        }}>
                            <span style={{
                                color: timer <= 5 ? 'var(--accent-pink)' : 'white',
                                fontWeight: 'bold',
                                fontSize: '4rem'
                            }}>
                                {timer}
                            </span>
                        </div>
                    </div>

                    {/* Question Text */}
                    <div style={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '100%',
                        padding: '0 2rem'
                    }}>
                        <h2 style={{
                            fontSize: 'clamp(3rem, 7vw, 7rem)',
                            lineHeight: 1.3,
                            textAlign: 'center',
                            color: 'white',
                            textShadow: '0 4px 10px rgba(0,0,0,0.5)'
                        }}>
                            {questionText}
                        </h2>
                    </div>

                    {/* Footer: Players Answered */}
                    <div style={{
                        width: '100%',
                        padding: '1.5rem',
                        background: 'rgba(30, 41, 59, 0.8)',
                        borderRadius: '20px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '2rem',
                        marginTop: '1rem'
                    }}>
                        <div style={{ fontSize: '2rem', color: 'var(--text-secondary)' }}>
                            {isArabic ? 'إجابات اللاعبين:' : 'Players Answered:'}
                        </div>
                        <div style={{
                            fontSize: '3rem',
                            fontWeight: 'bold',
                            color: answeredCount === players.length ? 'var(--accent-green)' : 'white'
                        }}>
                            {answeredCount} / {players.length}
                        </div>
                        {answeredCount === players.length && (
                            <div style={{ fontSize: '2rem', animation: 'bounce 1s infinite' }}>
                                ✅
                            </div>
                        )}
                    </div>
                </div>
            </>
        );
    }

    if (status === 'PLAYING' && !currentQuestion) {
        return (
            <>
                <LanguageSwitcher />
                <div className="animate-fade-in">{t('host.getReady')}</div>
            </>
        );
    }

    if (status === 'PAUSED') {
        return (
            <>
                <LanguageSwitcher />
                <div className="card animate-fade-in" style={{
                    width: '90vw',
                    maxWidth: '800px',
                    textAlign: 'center',
                    padding: '3rem'
                }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>⚠️</div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                        {isArabic ? 'بانتظار اللاعبين...' : 'Waiting for players...'}
                    </h1>
                    <p style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                        {isArabic ? 'انقطع اتصال جميع اللاعبين. اللعبة ستستأنف عند عودتهم.' : 'All players disconnected. Game will resume when they return.'}
                    </p>
                    <div className="join-code-container" style={{ display: 'inline-block' }}>
                        <div className="join-code-label">{t('host.joinCode')}</div>
                        <div className="join-code">{joinCode}</div>
                    </div>
                </div>
            </>
        );
    }

    if (status === 'ROUND_ENDED') {
        return (
            <>
                <LanguageSwitcher />
                <div className="card animate-fade-in" style={{
                    width: '90vw',
                    maxWidth: '1200px',
                    textAlign: 'center',
                    padding: '3rem'
                }}>
                    <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                        {isArabic ? `نهاية الجولة ${currentRound}` : `End of Round ${currentRound}`}
                    </h1>

                    <div style={{ display: 'flex', gap: '4rem', justifyContent: 'center', margin: '3rem 0' }}>
                        <div style={{ textAlign: 'center' }}>
                            <h3 style={{ color: 'var(--accent-pink)', fontSize: '2rem', marginBottom: '0.5rem' }}>{t('host.redTeam')}</h3>
                            <div style={{ fontSize: '4rem', fontWeight: 'bold' }}>{scores.Red || 0}</div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <h3 style={{ color: 'var(--accent-cyan)', fontSize: '2rem', marginBottom: '0.5rem' }}>{t('host.blueTeam')}</h3>
                            <div style={{ fontSize: '4rem', fontWeight: 'bold' }}>{scores.Blue || 0}</div>
                        </div>
                    </div>

                    <div style={{ marginTop: '3rem' }}>
                        <p style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                            {isArabic ? 'الجولة التالية تبدأ في...' : 'Next round starts in...'}
                        </p>
                        <div style={{
                            fontSize: '4rem',
                            fontWeight: 'bold',
                            color: 'var(--accent-green)',
                            animation: 'pulse 1s infinite'
                        }}>
                            {roundCountdown}
                        </div>
                    </div>
                </div>
            </>
        );
    }

    if (status === 'ENDED') {
        const winnerKey = scores.Red > scores.Blue ? 'host.redTeam' : (scores.Blue > scores.Red ? 'host.blueTeam' : 'host.tie');
        const winner = t(winnerKey);

        // Calculate player performance metrics
        // Use totalQuestions from server if available, otherwise fallback to current round length
        const displayTotalQuestions = totalQuestions || (finalQuestions ? finalQuestions.length : 0);

        // Calculate stats using server-provided totalCorrectAnswers
        const playersWithStats = players.map(p => {
            // Use totalCorrectAnswers if available (cumulative), otherwise fallback to calculating from current round (legacy/fallback)
            let correctAnswers = p.totalCorrectAnswers;

            if (correctAnswers === undefined) {
                correctAnswers = 0;
                if (p.answers && finalQuestions) {
                    p.answers.forEach((ans, idx) => {
                        if (finalQuestions[idx] && ans === finalQuestions[idx].correctIndex) {
                            correctAnswers++;
                        }
                    });
                }
            }

            return {
                ...p,
                correctAnswers
            };
        });

        // Get best and worst for each team
        const redPlayers = playersWithStats.filter(p => p.team === 'Red');
        const bluePlayers = playersWithStats.filter(p => p.team === 'Blue');

        const bestRed = redPlayers.length > 0 ? redPlayers.reduce((max, p) => p.correctAnswers > max.correctAnswers ? p : max) : null;
        const worstRed = redPlayers.length > 1 ? redPlayers.reduce((min, p) => p.correctAnswers < min.correctAnswers ? p : min) : null;

        const bestBlue = bluePlayers.length > 0 ? bluePlayers.reduce((max, p) => p.correctAnswers > max.correctAnswers ? p : max) : null;
        const worstBlue = bluePlayers.length > 1 ? bluePlayers.reduce((min, p) => p.correctAnswers < min.correctAnswers ? p : min) : null;

        return (
            <>
                <LanguageSwitcher />
                <div className="card animate-fade-in" style={{
                    width: '98vw',
                    maxWidth: '98vw',
                    height: '90vh',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '1.5rem',
                    overflow: 'hidden'
                }}>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', textAlign: 'center' }}>{t('host.gameOver')}</h1>
                    <h2 style={{
                        fontSize: '2rem',
                        color: winnerKey === 'host.tie' ? 'var(--accent-green)' : (winnerKey === 'host.redTeam' ? 'var(--accent-pink)' : 'var(--accent-cyan)'),
                        marginBottom: '1rem',
                        textAlign: 'center'
                    }}>
                        {winner} {winnerKey !== 'host.tie' && t('host.wins')}
                    </h2>

                    <div style={{ display: 'flex', gap: '3rem', justifyContent: 'center', marginBottom: '1.5rem' }}>
                        <div style={{ textAlign: 'center' }}>
                            <h3 style={{ color: 'var(--accent-pink)', fontSize: '1.5rem', marginBottom: '0.3rem' }}>{t('host.redTeam')}</h3>
                            <div style={{ fontSize: '3rem', fontWeight: 'bold' }}>{scores.Red || 0}</div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <h3 style={{ color: 'var(--accent-cyan)', fontSize: '1.5rem', marginBottom: '0.3rem' }}>{t('host.blueTeam')}</h3>
                            <div style={{ fontSize: '3rem', fontWeight: 'bold' }}>{scores.Blue || 0}</div>
                        </div>
                    </div>

                    {/* Player Performance - Simple Rows */}
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', textAlign: 'center' }}>
                            {isArabic ? 'أداء اللاعبين' : 'Player Performance'}
                        </h3>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                            {/* Red Team */}
                            <div>
                                <div style={{
                                    fontSize: '1.3rem',
                                    color: 'var(--accent-pink)',
                                    marginBottom: '0.5rem',
                                    textAlign: 'center',
                                    fontWeight: 'bold'
                                }}>
                                    {t('host.redTeam')}
                                </div>
                                {bestRed && (
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '0.5rem 1rem',
                                        background: 'rgba(236, 72, 153, 0.1)',
                                        borderRadius: '8px',
                                        marginBottom: '0.5rem'
                                    }}>
                                        <span style={{ fontSize: '1.2rem' }}>
                                            🏆 {bestRed.username}
                                        </span>
                                        <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-green)' }}>
                                            {bestRed.correctAnswers}/{displayTotalQuestions}
                                        </span>
                                    </div>
                                )}
                                {worstRed && worstRed.username !== bestRed?.username && (
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '0.5rem 1rem',
                                        background: 'rgba(100, 100, 100, 0.1)',
                                        borderRadius: '8px'
                                    }}>
                                        <span style={{ fontSize: '1.2rem' }}>
                                            💪 {worstRed.username}
                                        </span>
                                        <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#94a3b8' }}>
                                            {worstRed.correctAnswers}/{displayTotalQuestions}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Blue Team */}
                            <div>
                                <div style={{
                                    fontSize: '1.3rem',
                                    color: 'var(--accent-cyan)',
                                    marginBottom: '0.5rem',
                                    textAlign: 'center',
                                    fontWeight: 'bold'
                                }}>
                                    {t('host.blueTeam')}
                                </div>
                                {bestBlue && (
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '0.5rem 1rem',
                                        background: 'rgba(6, 182, 212, 0.1)',
                                        borderRadius: '8px',
                                        marginBottom: '0.5rem'
                                    }}>
                                        <span style={{ fontSize: '1.2rem' }}>
                                            🏆 {bestBlue.username}
                                        </span>
                                        <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-green)' }}>
                                            {bestBlue.correctAnswers}/{displayTotalQuestions}
                                        </span>
                                    </div>
                                )}
                                {worstBlue && worstBlue.username !== bestBlue?.username && (
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '0.5rem 1rem',
                                        background: 'rgba(100, 100, 100, 0.1)',
                                        borderRadius: '8px'
                                    }}>
                                        <span style={{ fontSize: '1.2rem' }}>
                                            💪 {worstBlue.username}
                                        </span>
                                        <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#94a3b8' }}>
                                            {worstBlue.correctAnswers}/{displayTotalQuestions}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
                        <button
                            className="btn-primary"
                            onClick={playAgain}
                            tabIndex="0"
                            onKeyDown={(e) => handleKeyDown(e, playAgain)}
                            style={{ fontSize: '1.5rem', padding: '1rem 3rem' }}
                        >
                            {t('host.playAgain')}
                        </button>
                        <button
                            className="btn-secondary"
                            onClick={newGame}
                            tabIndex="0"
                            onKeyDown={(e) => handleKeyDown(e, newGame)}
                            style={{ fontSize: '1.5rem', padding: '1rem 3rem' }}
                        >
                            {t('host.newGame')}
                        </button>
                    </div>
                </div>
            </>
        );
    }

    return null;
};

export default Host;
