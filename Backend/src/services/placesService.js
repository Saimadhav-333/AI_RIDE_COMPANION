import axios from 'axios';

export const getNearbyPlacesByCoords = async (lat, lng, type) => {
  try {
    const apiKey = process.env.GOOGLE_MAPS_API_KEY;

    const url = "https://maps.googleapis.com/maps/api/place/nearbysearch/json";

    const response = await axios.get(url, {
      params: {
        location: `${lat},${lng}`,
        radius: 5000, // 5 km
        type: type,
        key: apiKey
      }
    });

    return response.data.results.slice(0, 3).map(place => ({
      name: place.name,
      address: place.vicinity
    }));

  } catch (error) {
    console.error("Places Error:", error.message);
    return [];
  }
};