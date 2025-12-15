const { io } = require('socket.io-client');

const URL = 'http://localhost:3000';

const hostSocket = io(URL);
const playerSocket = io(URL);

console.log('Starting Test...');

hostSocket.on('connect', () => {
    console.log('Host connected');
    hostSocket.emit('create_game', (response) => {
        console.log('Game Created:', response);
        const { gameId, joinCode } = response;

        // Player joins
        playerSocket.on('connect', () => {
            console.log('Player connected');
            playerSocket.emit('join_game', { joinCode, username: 'TestPlayer', team: 'Red' }, (res) => {
                console.log('Player Joined:', res);

                // Host starts game
                setTimeout(() => {
                    console.log('Host starting game...');
                    hostSocket.emit('start_game', { gameId });
                }, 1000);
            });
        });

        playerSocket.on('new_question', (data) => {
            console.log('Player received question:', data.question);
            // Answer immediately
            setTimeout(() => {
                console.log('Player submitting answer...');
                playerSocket.emit('submit_answer', { gameId, answerIndex: 0 }); // Just pick first option
            }, 500);
        });

        hostSocket.on('game_over', (data) => {
            console.log('Game Over:', data);
            hostSocket.disconnect();
            playerSocket.disconnect();
            process.exit(0);
        });
    });
});

// Timeout
setTimeout(() => {
    console.log('Test timed out');
    process.exit(1);
}, 30000);
