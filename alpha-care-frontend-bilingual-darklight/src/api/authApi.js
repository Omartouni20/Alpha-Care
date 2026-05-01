import { api, unwrapResponse } from './client';

export const loginAdmin = async (payload) => unwrapResponse(await api.post('/auth/login', payload));
export const getProfile = async () => unwrapResponse(await api.get('/auth/me'));
