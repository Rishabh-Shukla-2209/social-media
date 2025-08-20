// server.js
import dotenv from 'dotenv'
dotenv.config();
import http from 'http';
import app from './app.js';
import { initSocket } from './socket/socket.js';
import { registerMessageHandlers } from './socket/messageSocket.js';
import { registerNotificationHandlers } from './socket/notificationSocket.js';
import connectDB from './config/db.js'

// Create server from Express app
const server = http.createServer(app);

// Initialize Socket.IO
const io = initSocket(server);

// On new socket connection
io.on('connection', (socket) => {
  console.log(`✅ Socket connected: ${socket.id} (User: ${socket.user?.id})`);

  registerMessageHandlers(socket);
  registerNotificationHandlers(socket);

  socket.on('disconnect', () => {
    console.log(`❌ Socket disconnected: ${socket.id}`);
  });
});

// Start server
const PORT = process.env.PORT || 8000;
server.listen(PORT, async () => {
  console.log(`🚀 Server is live on http://localhost:${PORT}`);
  await connectDB();
});
