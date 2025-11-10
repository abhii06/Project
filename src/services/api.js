import axios from 'axios';

const API_URL = 'http://localhost:3000'; 

export const fetchPassengers = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/passengers`);
    return response.data; 
  } catch (error) {
    console.error('Error fetching passengers:', error);
    throw error;
  }
};