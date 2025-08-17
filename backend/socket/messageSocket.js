// sockets/messageSocket.js

export const registerMessageHandlers = (socket) => {
  socket.on('sendMessage', (data) => {
    console.log(`📩 Message from ${socket.user.id}:`, data);

    // Simulate message delivery
    socket.emit('receiveMessage', {
      ...data,
      from: socket.user.id,
      deliveredAt: new Date(),
    });
  });
};
