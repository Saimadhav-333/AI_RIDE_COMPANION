import axios from "axios";

const BASE_URL = "http://localhost:5000/api/ride";

export const getRidePlan = async (from, to) => {
  const response = await axios.get(`${BASE_URL}/plan`, {
    params: { from, to }
  });

  return response.data;
};