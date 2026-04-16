import axios from 'axios';

export const getCoordinates = async (place) => {
  try {
    const apiKey = process.env.GOOGLE_MAPS_API_KEY;

    const url = "https://maps.googleapis.com/maps/api/geocode/json";

    const response = await axios.get(url, {
      params: {
        address: place,
        key: apiKey
      }
    });

    const results = response.data.results;

    // ✅ IMPORTANT FIX (prevents crash)
    if (!results || results.length === 0) {
      throw new Error(`No location found for: ${place}`);
    }

    const location = results[0].geometry.location;

    return {
      lat: location.lat,
      lng: location.lng
    };

  } catch (error) {
    console.error("Geocode Error:", error.message);
    throw error;
  }
};