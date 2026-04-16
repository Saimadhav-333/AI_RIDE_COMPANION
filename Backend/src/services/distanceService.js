import axios from 'axios';

export const calculateDistance = async (from, to) => {
  try {
    const apiKey = process.env.GOOGLE_MAPS_API_KEY;

    const url = `https://maps.googleapis.com/maps/api/distancematrix/json`;

    const response = await axios.get(url, {
      params: {
        origins: from,
        destinations: to,
        key: apiKey
      }
    });

    const data = response.data;

    if (
      data.rows.length === 0 ||
      data.rows[0].elements.length === 0 ||
      data.rows[0].elements[0].status !== "OK"
    ) {
      throw new Error("Invalid route");
    }

    // distance in meters → convert to km
    const distanceInMeters = data.rows[0].elements[0].distance.value;
    const distanceInKm = distanceInMeters / 1000;

    return distanceInKm;

  } catch (error) {
    console.error("Distance API Error:", error.message);
    throw error;
  }
};