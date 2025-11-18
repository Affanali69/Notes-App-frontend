// frontend/src/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://notes-app-server-eosin.vercel.app/', // Backend ka URL
  withCredentials: true, // 👈 Cookies bhejega aur receive karega (Bahut Zaroori!)
});

export default api;