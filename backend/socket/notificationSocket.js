// sockets/notificationSocket.js

export const registerNotificationHandlers = (socket) => {
  socket.on('subscribeToNotifications', ({ userId }) => {
    console.log(`🔔 User ${userId} subscribed to notifications`);
    socket.join(`notifications:${userId}`);
  });

  // Example notification
  setTimeout(() => {
    socket.emit('newNotification', {
      title: 'Welcome!',
      message: `Hello, ${socket.user.name || 'User'} 👋`,
    });
  }, 1500);
};
