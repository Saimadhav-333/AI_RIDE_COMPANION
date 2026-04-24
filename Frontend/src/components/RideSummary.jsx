const RideSummary = ({ data }) => {
  if (!data) return null;

  const weather = data.weather;

  return (
    <div className="max-w-2xl mx-auto mb-6">

      {/* Trip Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-800 capitalize">{data.from}</span>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
              <path d="M4 10h12M13 6l4 4-4 4" stroke="#1D9E75" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-sm font-medium text-gray-800 capitalize">{data.to}</span>
          </div>
        </div>
        <span className="text-xs text-gray-400 bg-gray-100 border border-gray-200 rounded-lg px-3 py-1">
          Trip summary
        </span>
      </div>

      {/* Stat Cards Row */}
      <div className="grid grid-cols-3 gap-3 mb-4">

        {/* Distance */}
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M2 8h12M10 4l4 4-4 4" stroke="#1D9E75" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-xs text-gray-400">Distance</span>
          </div>
          <p className="text-2xl font-medium text-gray-900">{data.distance}</p>
          <p className="text-xs text-gray-400 mt-0.5">kilometers</p>
        </div>

        {/* Fuel */}
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="3" width="8" height="11" rx="1" stroke="#D85A30" strokeWidth="1.2"/>
              <path d="M10 6h1.5a1 1 0 0 1 1 1v3a1 1 0 0 0 1 1v0" stroke="#D85A30" strokeWidth="1.2" strokeLinecap="round"/>
              <path d="M4 7h4" stroke="#D85A30" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            <span className="text-xs text-gray-400">Fuel needed</span>
          </div>
          <p className="text-2xl font-medium text-gray-900">{data.fuelNeeded}</p>
          <p className="text-xs text-gray-400 mt-0.5">litres</p>
        </div>

        {/* Weather */}
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="3" stroke="#F59E0B" strokeWidth="1.2"/>
              <path d="M8 1v1M8 14v1M1 8h1M14 8h1M3.22 3.22l.7.7M12.08 12.08l.7.7M12.08 3.22l-.7.7M3.92 12.08l-.7.7" stroke="#F59E0B" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            <span className="text-xs text-gray-400">Weather</span>
          </div>
          <p className="text-2xl font-medium text-gray-900">{weather.temperature}°C</p>
          <p className="text-xs text-gray-400 mt-0.5 capitalize">{weather.description}</p>
        </div>

      </div>

      {/* AI Suggestion */}
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: "#EAF3DE" }}>
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="5.5" stroke="#639922" strokeWidth="1"/>
              <path d="M7 5v3M7 9.5v.5" stroke="#639922" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-xs font-medium text-gray-500">Ride suggestion</span>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed">{data.suggestion}</p>
      </div>

    </div>
  );
};

export default RideSummary;

// const RideSummary = ({ data }) => {
//   if (!data) return null;

//   return (
//     <div className="p-4 bg-gray-100 rounded mb-4">
//       <p>🚗 Distance: {data.distance} km</p>
//       <p>⛽ Fuel: {data.fuelNeeded} L</p>
//       <p>🌦️ Weather: {data.weather.temperature}°C ({data.weather.condition})</p>
//       <p>🤖 AI: {data.suggestion}</p>
//     </div>
//   );
// };

// export default RideSummary;