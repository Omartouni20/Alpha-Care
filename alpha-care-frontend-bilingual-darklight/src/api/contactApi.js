import { api, unwrapResponse } from './client';

export const createContact = async (payload) => unwrapResponse(await api.post('/contact', payload));
export const getContacts = async (status = '') => unwrapResponse(await api.get(`/contact${status ? `?status=${status}` : ''}`));
export const updateContactStatus = async (id, status) => unwrapResponse(await api.patch(`/contact/${id}/status`, { status }));
export const deleteContact = async (id) => unwrapResponse(await api.delete(`/contact/${id}`));
