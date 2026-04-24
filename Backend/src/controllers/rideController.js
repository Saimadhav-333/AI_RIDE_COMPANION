import { calculateDistance } from '../services/distanceService.js';
import { calculateFuel } from '../services/fuelService.js';
import { getWeather } from '../services/weatherService.js';
import { getAISuggestion } from '../services/aiService.js';
import { getPlaceName } from '../services/reverseGeocodeService.js';
import { getCoordinates } from '../services/geocodeService.js';
import { getMidpoint } from '../utils/midpoint.js';
import { getNearbyPlacesByCoords } from '../services/placesService.js';
import { generateRoutePoints } from '../utils/routePoints.js';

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

    // 1. Get coordinates
    const fromLocation = `${from}, India`;
    const toLocation = `${to}, India`;

    const fromCoords = await getCoordinates(fromLocation);
    const toCoords = await getCoordinates(toLocation);

    // 2. Calculate midpoint
    const midpoint = getMidpoint(fromCoords, toCoords);

    // 3. Get stops near midpoint
    // const fuelStops = await getNearbyPlacesByCoords(midpoint.lat, midpoint.lng, "gas_station");
    // const foodStops = await getNearbyPlacesByCoords(midpoint.lat, midpoint.lng, "restaurant");

    // Decide number of stops (every ~150 km)
    const stopsCount = Math.floor(distance / 150);

    // Generate route points
    const routePoints = generateRoutePoints(fromCoords, toCoords, stopsCount);

    // Fetch places for each point
    const stops = [];

    for (let point of routePoints) {
      const fuel = await getNearbyPlacesByCoords(point.lat, point.lng, "gas_station");
      const food = await getNearbyPlacesByCoords(point.lat, point.lng, "restaurant");

      // ✅ Get city name
      const placeName = await getPlaceName(point.lat, point.lng);

      stops.push({
        name: placeName,   // 👈 CITY NAME
        lat: point.lat,
        lng: point.lng,
        fuel,
        food
      });
    }

    // // ✅ Final Response
    // res.json({
    //   from,
    //   to,
    //   distance,
    //   fuelNeeded,
    //   weather,
    //   suggestion: aiSuggestion,
    //   midpoint,
    //   stops: {
    //     fuel: fuelStops,
    //     food: foodStops
    //   }
    // });
    res.json({
      from,
      to,
      distance,
      fuelNeeded,
      weather,
      suggestion: aiSuggestion,
      stops
    });

  } catch (error) {
    console.error("Ride Controller Error:", error.message);

    res.status(500).json({
      error: "Server error",
      details: error.message
    });
  }
};