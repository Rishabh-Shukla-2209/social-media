// sockets/socket.js
import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';

export let io = null;

export const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: 'http://localhost:5173', // React frontend
      methods: ['GET', 'POST'],
    },
  });

  // Manual JWT verification (no Passport)
  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) return next(new Error('Authentication error: Token missing'));

    try {
      const decoded = jwt.verify(token, process.env.JWT_KEY);
      socket.user = decoded.id;
      next();
    } catch (err) {
      console.error('JWT error:', err.message);
      return next(new Error('Authentication error: Invalid token'));
    }
  });

  return io;
};
