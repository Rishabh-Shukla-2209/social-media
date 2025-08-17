// notificationSocket.js
import socket from './socket';

// Emit to subscribe to notifications (optional)
export const subscribeToNotifications = (userId) => {
  socket.emit('subscribeToNotifications', { userId });
};

// Listen for new notifications
export const listenToNotifications = (callback) => {
  socket.on('newNotification', callback);
};

// Stop listening
export const removeNotificationListener = () => {
  socket.off('newNotification');
};
