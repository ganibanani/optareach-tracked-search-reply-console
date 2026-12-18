import axios from 'axios';

const API_URL = 'https://optareach.com/api/v1';

const apiKey = process.env.OPTAREACH_API_KEY;

export const fetchTrackedSearches = async () => {
  const response = await axios.get(`${API_URL}/platforms/tracked-searches`, {
    headers: {
      'x-api-key': apiKey,
    },
  });
  return response.data;
};