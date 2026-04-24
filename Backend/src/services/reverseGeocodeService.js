import axios from 'axios';

export const getPlaceName = async (lat, lng) => {
  try {
    const apiKey = process.env.GOOGLE_MAPS_API_KEY;

    const url = "https://maps.googleapis.com/maps/api/geocode/json";

    const response = await axios.get(url, {
      params: {
        latlng: `${lat},${lng}`,
        key: apiKey
      }
    });

    const results = response.data.results;

    if (!results || results.length === 0) {
      return "Unknown Location";
    }

    // Try to get city / town
    const components = results[0].address_components;

    const city = components.find(c =>
      c.types.includes("locality") ||
      c.types.includes("administrative_area_level_2")
    );

    return city ? city.long_name : results[0].formatted_address;

  } catch (error) {
    console.error("Reverse Geocode Error:", error.message);
    return "Unknown Location";
  }
};