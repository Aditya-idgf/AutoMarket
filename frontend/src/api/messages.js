import { fetchApi } from './apiClient';

export const getConversations = () => {
  return fetchApi('/messages/conversations', { method: 'GET' });
};

export const getMessages = (conversationId) => {
  return fetchApi(`/messages/conversations/${conversationId}`, { method: 'GET' });
};

export const sendMessage = (payload) => {
  // payload can contain: content, receiverId, listingId, conversationId
  return fetchApi('/messages', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
};

export const getUnreadCount = () => {
  return fetchApi('/messages/unread', { method: 'GET' });
};
