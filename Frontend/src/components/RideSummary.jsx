const RideSummary = ({ data }) => {
  if (!data) return null;

  return (
    <div className="p-4 bg-gray-100 rounded mb-4">
      <p>🚗 Distance: {data.distance} km</p>
      <p>⛽ Fuel: {data.fuelNeeded} L</p>
      <p>🌦️ Weather: {data.weather.temperature}°C ({data.weather.condition})</p>
      <p>🤖 AI: {data.suggestion}</p>
    </div>
  );
};

export default RideSummary;