import api from './api';

const donationService = {
  // Create new donation
  createDonation: async (donationData) => {
    try {
      const response = await api.post('/donations', donationData);
      console.log(response.data);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get all donations
  getDonations: async () => {
    try {
      const response = await api.get('/donations');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get donation by ID
  getDonationById: async (id) => {
    try {
      const response = await api.get(`/donations/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update donation status
  updateDonationStatus: async (id, status) => {
    try {
      const response = await api.put(`/donations/${id}/status`, { status });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get donation requests
  getDonationRequests: async () => {
    try {
      const response = await api.get('/donationRequests');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get donation requests by user id
  getDonationRequestsByUserId: async (userId) => {
    try {
      const response = await api.get(`/donationRequests/user/${userId}`);
      return response.data;
    } catch (error) {
      console.log(error);
      throw error.response?.data || error.message;
    }
  },

  // Create donation request
  /**
   * Creates a new donation request
   * @param {Object} requestData - The donation request data
   * @param {string} requestData.donation - The ID of the donation being requested
   * @param {string} requestData.status - The status of the request
   * @returns {Promise<Object>} The created donation request
   */
  createDonationRequest: async (requestData) => {
    try {
      const response = await api.post('/donationRequests', {
        donation: requestData.donationId,
        recipient: JSON.parse(localStorage.getItem('user')).id,
        status: requestData.status
      });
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

  // Cancel donation request
  cancelDonationRequest: async (requestId) => {
    try {
      const response = await api.put(`/donationRequests/${requestId}/status`, {
        status: 'cancelled'
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update donation request status
  updateDonationRequestStatus: async (requestId, newStatus) => {
    try {
      const response = await api.put(`/donationRequests/${requestId}/status`, { status: newStatus });
      console.log(response.data);
      return response.data;
    } catch (error) {
      console.log(error);
      throw error.response?.data || error.message;
    }
    },

  // Get approved donation requests by recipient id
  getApprovedDonationRequestsByRecipientId: async (recipientId) => {
    try {
      const response = await api.get(`/donationRequests/approved/${recipientId}`);
      return response.data;
    } catch (error) {
      console.log(error);
      throw error.response?.data || error.message;
    }
  }
};

export default donationService; 