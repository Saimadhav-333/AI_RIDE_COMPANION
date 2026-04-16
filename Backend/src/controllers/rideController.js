import { calculateDistance } from '../services/distanceService.js';
import { calculateFuel } from '../services/fuelService.js';
import { getWeather } from '../services/weatherService.js';
import { getAISuggestion } from '../services/aiService.js';
import { getNearbyPlaces } from '../services/placesService.js';

export const getRidePlan = async (req, res) => {
  try {
    const { from, to } = req.query;

    // ✅ Validation
    if (!from || !to) {
      return res.status(400).json({ error: "from and to are required" });
    }

    // ✅ 1. Get distance (Google Maps)
    const distance = await calculateDistance(from, to);

    // ✅ 2. Calculate fuel
    const mileage = 40; // you can make dynamic later
    const fuelNeeded = calculateFuel(distance, mileage);

    // ✅ 3. Get weather (destination city)
    const weather = await getWeather(to);

    // ✅ 4. AI Decision (Groq)
    const aiSuggestion = await getAISuggestion({
      distance,
      temperature: weather.temperature,
      condition: weather.condition,
      fuel: fuelNeeded
    });

    const fuelStops = await getNearbyPlaces(to, "fuel station");
    const foodStops = await getNearbyPlaces(to, "restaurant");

    // ✅ Final Response
    res.json({
      from,
      to,
      distance,
      fuelNeeded,
      weather,
      suggestion: aiSuggestion,
      stops: {
        fuel: fuelStops,
        food: foodStops
      }
    });

  } catch (error) {
    console.error("Ride Controller Error:", error.message);

    res.status(500).json({
      error: "Server error",
      details: error.message
    });
  }
};