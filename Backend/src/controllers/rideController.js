import { calculateDistance } from '../services/distanceService.js';
import { calculateFuel } from '../services/fuelService.js';
import { getWeather } from '../services/weatherService.js';

export const getRidePlan = async (req, res) => {
  try {
    const { from, to } = req.query;

    if (!from || !to) {
      return res.status(400).json({ error: "from and to are required" });
    }

    // Distance
    const distance = await calculateDistance(from, to);

    // Fuel
    const mileage = 40;
    const fuelNeeded = calculateFuel(distance, mileage);

    // Weather (destination)
    const weather = await getWeather(to);

    // Smart suggestion logic
    let suggestion = "Ride is comfortable";

    if (distance > 300) {
      suggestion = "Plan at least one break";
    }

    if (weather.temperature > 38) {
      suggestion = "Too hot! Take frequent breaks 🥵";
    }

    if (weather.condition.toLowerCase().includes("rain")) {
      suggestion = "Rain expected! Ride carefully 🌧️";
    }

    res.json({
      from,
      to,
      distance,
      fuelNeeded,
      weather,
      suggestion
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};