const StopsList = ({ stops }) => {
  if (!stops) return null;

  return (
    <div className="p-4 bg-white shadow rounded mb-4">
      <h2 className="font-bold mb-2">📍 Stops</h2>

      {stops.map((stop, index) => (
        <div key={index} className="mb-3">
          <p className="font-semibold text-blue-600">
  📍 Stop {index + 1}: {stop.name}
</p>

          <p>⛽ Fuel:</p>
          {stop.fuel.map((f, i) => (
            <p key={i}>- {f.name}</p>
          ))}

          <p>🍴 Food:</p>
          {stop.food.map((f, i) => (
            <p key={i}>- {f.name}</p>
          ))}
        </div>
      ))}
    </div>
  );
};

export default StopsList;