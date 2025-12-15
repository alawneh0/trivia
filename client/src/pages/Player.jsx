import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { socket } from '../socket';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../components/LanguageSwitcher';

const Player = () => {
    const { t, i18n } = useTranslation();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const [step, setStep] = useState('JOIN'); // JOIN, WAITING, VOTING, WAITING_FOR_QUESTION, PLAYING, ENDED
    const [joinCode, setJoinCode] = useState(searchParams.get('code') || '');
    const [username, setUsername] = useState('');
    const [team, setTeam] = useState('Red');
    const [gameId, setGameId] = useState(null);
    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [hasAnswered, setHasAnswered] = useState(false);
    const [result, setResult] = useState(null);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [hasVoted, setHasVoted] = useState(false);
    const [timeLeft, setTimeLeft] = useState(15);
    const [hasJoined, setHasJoined] = useState(false); // New state for join status
    const [error, setError] = useState(''); // New state for errors
    const [gameStatus, setGameStatus] = useState(''); // New state for game status
    const [categoryVotes, setCategoryVotes] = useState({}); // New state for category votes
    const [currentRound, setCurrentRound] = useState(0); // New state for current round
    const [maxRounds, setMaxRounds] = useState(0); // New state for max rounds
    const [score, setScore] = useState(0); // New state for player score

    const isArabic = i18n.language === 'ar';

    useEffect(() => {
        // Generate or retrieve persistent player ID
        let id = localStorage.getItem('playerId');
        if (!id) {
            id = 'player_' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('playerId', id);
        }

        // Check for existing game session
        const storedGameId = localStorage.getItem('playerGameId');
        if (storedGameId) {
            socket.emit('rejoin_game', { gameId: storedGameId, type: 'PLAYER', playerId: id }, (response) => {
                if (response && response.success) {
                    console.log('Rejoined game:', storedGameId);
                    setGameId(storedGameId); // Use setGameId instead of setGameCode
                    setHasJoined(true);
                    // State will be synced via game_state_sync
                } else {
                    localStorage.removeItem('playerGameId');
                }
            });
        }

        socket.on('connect', () => {
            console.log('Connected to server');
        });

        socket.on('game_joined', ({ gameId, playerId: joinedPlayerId }) => {
            setHasJoined(true);
            setGameId(gameId); // Use setGameId instead of setGameCode
            localStorage.setItem('playerGameId', gameId);
            if (joinedPlayerId) localStorage.setItem('playerId', joinedPlayerId);
        });

        socket.on('error', (message) => {
            setError(message);
            setTimeout(() => setError(''), 3000);
        });

        socket.on('game_state_sync', (state) => {
            console.log('Player state synced:', state);
            // Restore state
            if (state.status) setGameStatus(state.status);
            if (state.currentQuestion) setCurrentQuestion(state.currentQuestion);
            if (state.categories) setCategories(state.categories);
            if (state.categoryVotes) setCategoryVotes(state.categoryVotes);
            if (state.selectedCategory) setSelectedCategory(state.selectedCategory);
            if (state.currentRound !== undefined) setCurrentRound(state.currentRound);
            if (state.maxRounds !== undefined) setMaxRounds(state.maxRounds);

            // Find our own score/answers if needed
            if (state.players) {
                const myPlayer = state.players.find(p => p.playerId === id || p.id === socket.id);
                if (myPlayer) {
                    setScore(myPlayer.score);
                    // Check if we answered the current question
                    if (state.currentQuestion) {
                        const answerIndex = state.currentQuestion.questionIndex - 1;
                        if (myPlayer.answers && myPlayer.answers[answerIndex] !== undefined) {
                            setHasAnswered(true);
                        } else {
                            setHasAnswered(false);
                        }
                    }
                }
            }
            // Update step based on game status
            if (state.status === 'waiting_for_players') setStep('WAITING');
            if (state.status === 'voting') setStep('VOTING');
            if (state.status === 'waiting_for_question') setStep('WAITING_FOR_QUESTION');
            if (state.status === 'playing') setStep('PLAYING');
            if (state.status === 'round_ended') setStep('ROUND_ENDED');
            if (state.status === 'game_over') setStep('ENDED');
        });

        socket.on('language_updated', (data) => {
            if (data.language !== i18n.language) {
                i18n.changeLanguage(data.language);
                document.documentElement.dir = data.language === 'ar' ? 'rtl' : 'ltr';
                document.documentElement.lang = data.language;
            }
        });

        socket.on('voting_started', (data) => {
            setStep('VOTING');
            setCategories(data.categories);
            setHasVoted(false);
            setSelectedCategory(null);
            setCategoryVotes({}); // Reset category votes
        });

        socket.on('category_selected', () => {
            setStep('WAITING_FOR_QUESTION');
        });

        socket.on('game_started', () => {
            setStep('WAITING_FOR_QUESTION');
        });

        socket.on('new_question', (data) => {
            setStep('PLAYING');
            setCurrentQuestion(data);
            setHasAnswered(false);
            setTimeLeft(data.duration); // Set initial time from server
        });

        socket.on('timer_tick', (data) => {
            setTimeLeft(data.timeLeft);
        });

        socket.on('game_over', (data) => {
            if (data.reason === 'host_disconnected') {
                alert(t('player.hostDisconnected'));
                setStep('JOIN');
                setGameId(null);
                setPlayerId(null);
                localStorage.removeItem('gameId');
                localStorage.removeItem('playerId');
                localStorage.removeItem('team');
                return;
            }
            setStep('ENDED');
            setResult(data);
        });

        socket.on('round_ended', (data) => {
            setStep('ROUND_ENDED');
            setResult(data);
        });

        return () => {
            socket.off('connect');
            socket.off('game_joined');
            socket.off('error');
            socket.off('game_state_sync');
            socket.off('language_updated');
            socket.off('voting_started');
            socket.off('category_selected');
            socket.off('game_started');
            socket.off('new_question');
            socket.off('timer_tick');
            socket.off('game_over');
            socket.off('round_ended');
        };
    }, [i18n.language]); // Added i18n.language to dependency array

    const handleJoin = () => {
        if (!username || !joinCode) return;

        const playerId = localStorage.getItem('playerId');
        socket.emit('join_game', { joinCode: joinCode.toUpperCase(), username, team, playerId }, (response) => {
            if (response.error) {
                alert(response.error);
            } else {
                setGameId(response.gameId);
                // Set language from host
                if (response.language && response.language !== i18n.language) {
                    i18n.changeLanguage(response.language);
                    document.documentElement.dir = response.language === 'ar' ? 'rtl' : 'ltr';
                    document.documentElement.lang = response.language;
                }
                setStep('WAITING');
            }
        });
    };

    const submitAnswer = (index) => {
        if (hasAnswered) return;
        socket.emit('submit_answer', { gameId, answerIndex: index });
        setHasAnswered(true);
    };

    const voteForCategory = (categoryId) => {
        socket.emit('vote_category', { gameId, categoryId });
        setSelectedCategory(categoryId);
        setHasVoted(true);
    };

    if (step === 'JOIN') {
        return (
            <>
                <LanguageSwitcher />
                <div className="card animate-fade-in">
                    <h1>{t('player.joinGame')}</h1>
                    <input
                        placeholder={t('player.gameCode')}
                        value={joinCode}
                        onChange={e => setJoinCode(e.target.value)}
                        style={{ textTransform: 'uppercase' }}
                    />
                    <input
                        placeholder={t('player.username')}
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                    />
                    <select value={team} onChange={e => setTeam(e.target.value)}>
                        <option value="Red">{t('player.redTeam')}</option>
                        <option value="Blue">{t('player.blueTeam')}</option>
                    </select>
                    <button className="btn-primary" onClick={handleJoin}>{t('player.joinButton')}</button>
                </div>
            </>
        );
    }

    if (step === 'WAITING') {
        const teamColor = team === 'Red' ? 'var(--accent-pink)' : 'var(--accent-cyan)';
        const teamName = team === 'Red' ? t('player.redTeam') : t('player.blueTeam');

        return (
            <>
                <LanguageSwitcher />
                <div className="card animate-fade-in">
                    <h2>{t('player.welcome', { username })}</h2>
                    <p>{t('player.youAreOn')} <span style={{ color: teamColor }}>{teamName}</span>.</p>
                    <p style={{ marginTop: '2rem', color: 'var(--text-secondary)' }}>{t('player.waitingForHost')}</p>
                </div>
            </>
        );
    }

    if (step === 'VOTING') {
        return (
            <>
                <LanguageSwitcher />
                <div className="card animate-fade-in" style={{
                    width: '100%',
                    maxWidth: '600px',
                    padding: '1.5rem',
                    margin: '0.5rem'
                }}>
                    <h2 style={{ marginBottom: '0.75rem', fontSize: '1.5rem' }}>
                        {isArabic ? 'اختر الفئة' : 'Choose Category'}
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                        {isArabic ? 'صوّت لفئة الأسئلة المفضلة لديك' : 'Vote for your favorite category'}
                    </p>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: '0.75rem',
                        marginBottom: '1rem',
                        width: '100%'
                    }}>
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => voteForCategory(cat.id)}
                                disabled={hasVoted}
                                className="category-card"
                                style={{
                                    padding: '1rem',
                                    borderRadius: '12px',
                                    border: selectedCategory === cat.id ? `3px solid ${cat.color}` : '2px solid #334155',
                                    background: selectedCategory === cat.id ? `${cat.color}22` : '#1e293b',
                                    cursor: hasVoted ? 'default' : 'pointer',
                                    transition: 'all 0.3s ease',
                                    transform: selectedCategory === cat.id ? 'scale(1.05)' : 'scale(1)',
                                    opacity: hasVoted && selectedCategory !== cat.id ? 0.5 : 1,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    minHeight: '120px',
                                    justifyContent: 'center'
                                }}
                            >
                                <div style={{ fontSize: '2.5rem' }}>{cat.icon}</div>
                                <div style={{
                                    fontSize: '0.9rem',
                                    fontWeight: 'bold',
                                    color: selectedCategory === cat.id ? cat.color : 'white',
                                    textAlign: 'center',
                                    lineHeight: '1.2',
                                    wordBreak: 'break-word',
                                    width: '100%'
                                }}>
                                    {isArabic ? cat.nameAr : cat.name}
                                </div>
                            </button>
                        ))}
                    </div>

                    {hasVoted && (
                        <div style={{
                            textAlign: 'center',
                            color: 'var(--accent-green)',
                            marginTop: '1rem',
                            animation: 'fadeIn 0.5s',
                            fontSize: '1rem'
                        }}>
                            ✓ {isArabic ? 'تم التصويت!' : 'Vote Submitted!'}
                        </div>
                    )}
                </div>
            </>
        );
    }

    if (step === 'WAITING_FOR_QUESTION') {
        return (
            <>
                <LanguageSwitcher />
                <div className="card animate-fade-in">
                    <h2>{t('player.getReady')}</h2>
                    <p>{t('player.lookAtTV')}</p>
                </div>
            </>
        );
    }

    if (step === 'PLAYING' && currentQuestion) {
        const options = isArabic && currentQuestion.optionsAr ? currentQuestion.optionsAr : currentQuestion.options;

        return (
            <>
                <LanguageSwitcher />
                <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '500px' }}>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '1rem',
                        color: 'var(--text-secondary)'
                    }}>
                        <span>{t('host.question')} {currentQuestion.questionIndex} / {currentQuestion.totalQuestions}</span>
                        <div style={{
                            fontSize: '2rem',
                            fontWeight: 'bold',
                            color: timeLeft <= 5 ? 'var(--accent-pink)' : 'var(--accent-cyan)',
                            animation: timeLeft <= 5 ? 'pulse 1s infinite' : 'none'
                        }}>
                            {timeLeft}s
                        </div>
                    </div>

                    {hasAnswered ? (
                        <div style={{ padding: '2rem', fontSize: '1.2rem' }}>{t('player.answerSubmitted')}</div>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            {options.map((opt, idx) => (
                                <button
                                    key={idx}
                                    className="btn-primary"
                                    style={{ padding: '2rem', fontSize: '1.2rem', background: '#334155' }}
                                    onClick={() => submitAnswer(idx)}
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </>
        );
    }

    if (step === 'ROUND_ENDED' && result) {
        return (
            <>
                <LanguageSwitcher />
                <div className="card animate-fade-in" style={{
                    textAlign: 'center',
                    padding: '2rem'
                }}>
                    <h1 style={{
                        fontSize: 'clamp(2rem, 5vw, 3rem)',
                        marginBottom: '1rem',
                        background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-pink))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        {isArabic ? `الجولة ${result.currentRound} انتهت!` : `Round ${result.currentRound} Complete!`}
                    </h1>
                    <p style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                        {isArabic ? 'الجولة القادمة تبدأ قريباً...' : 'Next round starting soon...'}
                    </p>
                    <div style={{
                        display: 'flex',
                        gap: '2rem',
                        justifyContent: 'center',
                        marginTop: '2rem'
                    }}>
                        <div style={{
                            padding: '1rem 2rem',
                            background: 'rgba(236, 72, 153, 0.1)',
                            borderRadius: '12px',
                            border: '2px solid var(--accent-pink)'
                        }}>
                            <div style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                                {isArabic ? 'الفريق الأحمر' : 'Red Team'}
                            </div>
                            <div style={{ fontSize: '2rem', color: 'var(--accent-pink)', fontWeight: 'bold' }}>
                                {result.scores.Red || 0}
                            </div>
                        </div>
                        <div style={{
                            padding: '1rem 2rem',
                            background: 'rgba(6, 182, 212, 0.1)',
                            borderRadius: '12px',
                            border: '2px solid var(--accent-cyan)'
                        }}>
                            <div style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                                {isArabic ? 'الفريق الأزرق' : 'Blue Team'}
                            </div>
                            <div style={{ fontSize: '2rem', color: 'var(--accent-cyan)', fontWeight: 'bold' }}>
                                {result.scores.Blue || 0}
                            </div>
                        </div>
                    </div>
                </div>
            </>
        );
    }

    if (step === 'ENDED' && result) {
        const myScore = result.players.find(p => p.username === username)?.score || 0;
        return (
            <>
                <LanguageSwitcher />
                <div className="card animate-fade-in">
                    <h1>{t('player.gameOver')}</h1>
                    <p>{t('player.yourScore')} {myScore}</p>
                    <button className="btn-secondary" onClick={() => navigate('/')}>{t('player.exit')}</button>
                </div>
            </>
        );
    }

    return null;
};

export default Player;

