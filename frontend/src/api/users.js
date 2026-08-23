import { fetchApi } from './apiClient';

export const getUserProfile = (userId) => {
  return fetchApi(`/users/${userId}`, { method: 'GET' });
};
