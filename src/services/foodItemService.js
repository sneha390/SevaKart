import api from './api';

const foodItemService = {
  // Get all food items
  getAllFoodItems: async () => {
    try {
      const response = await api.get('/foodItems');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Create a new food item
  createFoodItem: async (foodItemData) => {
    try {
      const response = await api.post('/foodItems', foodItemData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update a food item
  updateFoodItem: async (id, foodItemData) => {
    try {
      const response = await api.put(`/foodItems/${id}`, foodItemData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Delete a food item
  deleteFoodItem: async (id) => {
    try {
      const response = await api.delete(`/foodItems/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get a single food item
  getFoodItem: async (id) => {
    try {
      const response = await api.get(`/foodItems/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default foodItemService; 