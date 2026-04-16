import axios from 'axios';

export const getNearbyPlaces = async (location, type) => {
  try {
    const apiKey = process.env.GOOGLE_MAPS_API_KEY;

    const url = "https://maps.googleapis.com/maps/api/place/textsearch/json";

    const response = await axios.get(url, {
      params: {
        query: `${type} near ${location}`,
        key: apiKey
      }
    });

    const results = response.data.results.slice(0, 3); // top 3

    return results.map(place => ({
      name: place.name,
      address: place.formatted_address
    }));

  } catch (error) {
    console.error("Places API Error:", error.message);
    return [];
  }
};