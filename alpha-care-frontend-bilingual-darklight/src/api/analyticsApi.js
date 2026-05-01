import { api, unwrapResponse } from './client';

export const trackVisit = async (payload) => unwrapResponse(await api.post('/analytics/visit', payload));
export const trackSectionView = async (payload) => unwrapResponse(await api.post('/analytics/section-view', payload));
export const getAnalyticsOverview = async () => unwrapResponse(await api.get('/analytics/overview'));
export const getTopPages = async () => unwrapResponse(await api.get('/analytics/pages'));
export const getTopSections = async () => unwrapResponse(await api.get('/analytics/sections'));
