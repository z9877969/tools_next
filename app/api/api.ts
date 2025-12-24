import axios, { AxiosError } from 'axios';

export type ApiError = AxiosError<{ message: string }>;
const baseURL = 'https://toolnext-group-project-backend.onrender.com' + '/api';

export const api = axios.create({
  baseURL,
  withCredentials: true,
});

