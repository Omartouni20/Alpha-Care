import { api, unwrapResponse } from './client';

export const getPublicStories = async () => unwrapResponse(await api.get('/stories'));
export const getAdminStories = async () => unwrapResponse(await api.get('/stories/admin'));
export const incrementStoryView = async (id) => unwrapResponse(await api.post(`/stories/${id}/view`));

export const createStory = async (payload) => {
  const formData = new FormData();
  formData.append('title', payload.title);
  formData.append('description', payload.description || '');
  formData.append('video', payload.video);

  const response = await api.post('/stories', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });

  return unwrapResponse(response);
};

export const updateStory = async (id, payload) => unwrapResponse(await api.patch(`/stories/${id}`, payload));
export const deleteStory = async (id) => unwrapResponse(await api.delete(`/stories/${id}`));
