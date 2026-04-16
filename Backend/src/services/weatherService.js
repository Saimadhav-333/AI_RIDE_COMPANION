import axios from 'axios';

export const getWeather = async (city) => {
  try {
    const apiKey = process.env.WEATHER_API_KEY;

    const url = `https://api.openweathermap.org/data/2.5/weather`;

    const response = await axios.get(url, {
      params: {
        q: city,
        appid: apiKey,
        units: "metric"
      }
    });

    const data = response.data;

    return {
      temperature: data.main.temp,
      condition: data.weather[0].main,
      description: data.weather[0].description
    };

  } catch (error) {
    console.error("Weather API Error:", error.message);
    throw error;
  }
};