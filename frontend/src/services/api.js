import axios from 'axios';

const api = axios.create({
  baseURL: 'https://restaurant-reservation-backend-psi.vercel.app/api',
});

export default api;

