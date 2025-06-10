import api from './api';

const donationService = {
  // Create a new donation
  createDonation: async (donationData) => {
    try {
      const response = await api.post('/donation', donationData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get user's donations
  getUserDonations: async () => {
    try {
      const response = await api.get('/donation');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get urgent donation needs
  getUrgentNeeds: async () => {
    try {
      const response = await api.get('/donation/urgent');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default donationService; 