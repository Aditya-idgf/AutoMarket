import { fetchApi } from './apiClient';

const buildQueryString = (params) => {
  if (!params) return '';
  const query = Object.entries(params)
    .filter(([_, value]) => value !== undefined && value !== '')
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join('&');
  return query ? `?${query}` : '';
};

export const getCars = (filters = {}) => {
  const queryString = buildQueryString(filters);
  return fetchApi(`/cars${queryString}`, { method: 'GET' });
};

export const getCarById = (id) => {
  return fetchApi(`/cars/${id}`, { method: 'GET' });
};

// My Listings
export const getSellerCars = () => {
  return fetchApi('/my-listings/cars', { method: 'GET' });
};

export const createCarListing = (carData) => {
  return fetchApi('/my-listings/cars', {
    method: 'POST',
    body: JSON.stringify(carData),
  });
};

export const getSellerCarById = (id) => {
  return fetchApi(`/my-listings/cars/${id}`, { method: 'GET' });
};

export const updateCarListing = (id, carData) => {
  return fetchApi(`/my-listings/cars/${id}`, {
    method: 'PUT',
    body: JSON.stringify(carData),
  });
};

export const deleteCarListing = (id) => {
  return fetchApi(`/my-listings/cars/${id}`, { method: 'DELETE' });
};

// Favourites
export const getFavourites = () => {
  return fetchApi('/favourites', { method: 'GET' });
};

export const addFavourite = (carId) => {
  return fetchApi(`/favourites/${carId}`, { method: 'POST' });
};

export const removeFavourite = (carId) => {
  return fetchApi(`/favourites/${carId}`, { method: 'DELETE' });
};
