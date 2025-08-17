// messageSocket.js
import socket from './socket';

// Emit a message
export const emitMessage = (messageData) => {
  socket.emit('sendMessage', messageData);
};

// Listen for incoming messages
export const listenToMessages = (callback) => {
  socket.on('receiveMessage', callback);
};

// Stop listening
export const removeMessageListener = () => {
  socket.off('receiveMessage');
};
