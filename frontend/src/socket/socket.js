import { io } from 'socket.io-client';

let socket;

export const initiateSocket = (token) => {
  if (socket) return socket;

  socket = io('http://localhost:8000', {
    autoConnect: false,
    auth: { token },
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
  });

  socket.connect();

  socket.on('connect_error', (err) => {
    console.error('Socket connection error:', err.message);
  });

  return socket;
};

export const getSocket = () => socket;
