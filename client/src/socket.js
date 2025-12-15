import { io } from 'socket.io-client';

// Use environment variable for server URL (fallback to localhost for development)
const URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:3000';

export const socket = io(URL, {
    autoConnect: false
});
