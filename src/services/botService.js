import { apiService } from '../api/apiService';

export const botService = {
  // Get all bots for the current user
  getBots: () => {
    const user = JSON.parse(localStorage.getItem('user'));
    return apiService.get(`/bots?filters[users_permissions_user][id][$eq]=${user?.id}&populate=*`);
  },

  // Get a single bot by ID
  getBot: (id) => {
    return apiService.get(`/bots/${id}`);
  },

  // Create a new bot
  createBot: (botData) => {
    const user = JSON.parse(localStorage.getItem('user'));
    return apiService.post('/bots', {
      ...botData,
      users_permissions_user: user?.id
    });
  },

  // Update an existing bot
  updateBot: (id, botData) => {
    return apiService.put(`/bots/${id}`, botData);
  },

  // Delete a bot
  deleteBot: async (id) => {
    return await apiService.delete(`/bots/${id}`);
  },
  getScriptTemplate: async () => {
    return await apiService.get('/script');
  },
  // Get bot statistics
  getBotStats: (botId) => {
    return apiService.get(`/bots/${botId}/stats`);
  }
};

export default botService;
