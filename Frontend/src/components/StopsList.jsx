const StopsList = ({ stops }) => {
  if (!stops || stops.length === 0) return null;

  return (
    <div className="max-w-2xl mx-auto mb-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 1.5C5.515 1.5 3.5 3.515 3.5 6c0 3.5 4.5 8.5 4.5 8.5S12.5 9.5 12.5 6c0-2.485-2.015-4.5-4.5-4.5z" fill="#D85A30" stroke="#D85A30" strokeWidth="0.5"/>
            <circle cx="8" cy="6" r="1.5" fill="white"/>
          </svg>
          <span className="text-base font-medium text-gray-900">Route stops</span>
        </div>
        <span className="text-xs text-gray-400 bg-gray-100 border border-gray-200 rounded-lg px-3 py-1">
          {stops.length} stops
        </span>
      </div>

      {/* Timeline */}
      <div className="relative">

        {/* Vertical line */}
        <div className="absolute left-[19px] top-6 bottom-6 w-px bg-gray-200" />

        {stops.map((stop, index) => (
          <div key={index} className="relative flex gap-4 mb-5 last:mb-0">

            {/* Stop number dot */}
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-medium shrink-0 z-10 border-2 border-white"
              style={{ background: "#EAF3DE", color: "#3B6D11" }}
            >
              {index + 1}
            </div>

            {/* Card */}
            <div className="flex-1 bg-white border border-gray-200 rounded-xl p-4 pb-3">

              {/* Stop name */}
              <p className="text-sm font-medium text-gray-900 mb-3">{stop.name}</p>

              <div className="grid grid-cols-2 gap-3">

                {/* Fuel */}
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                      <rect x="2" y="3" width="8" height="11" rx="1" stroke="#D85A30" strokeWidth="1.2"/>
                      <path d="M10 6h1.5a1 1 0 0 1 1 1v3a1 1 0 0 0 1 1v0" stroke="#D85A30" strokeWidth="1.2" strokeLinecap="round"/>
                      <path d="M4 7h4" stroke="#D85A30" strokeWidth="1.2" strokeLinecap="round"/>
                    </svg>
                    <span className="text-xs font-medium text-gray-500">Fuel</span>
                  </div>

                  {stop.fuel.length === 0 ? (
                    <p className="text-xs text-gray-300 italic">No stops nearby</p>
                  ) : (
                    <div className="flex flex-col gap-1.5">
                      {stop.fuel.map((f, i) => (
                        <div key={i} className="flex flex-col">
                          <span className="text-xs text-gray-700">{f.name}</span>
                          <span className="text-xs text-gray-400 truncate">{f.address}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Divider */}
                <div className="border-l border-gray-100 pl-3">
                  <div className="flex items-center gap-1.5 mb-2">
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                      <path d="M3 3h10v2a5 5 0 0 1-5 5 5 5 0 0 1-5-5V3z" stroke="#1D9E75" strokeWidth="1.2"/>
                      <path d="M8 10v3M5 13h6" stroke="#1D9E75" strokeWidth="1.2" strokeLinecap="round"/>
                    </svg>
                    <span className="text-xs font-medium text-gray-500">Food</span>
                  </div>

                  {stop.food.length === 0 ? (
                    <p className="text-xs text-gray-300 italic">No stops nearby</p>
                  ) : (
                    <div className="flex flex-col gap-1.5">
                      {stop.food.map((f, i) => (
                        <div key={i} className="flex flex-col">
                          <span className="text-xs text-gray-700">{f.name}</span>
                          <span className="text-xs text-gray-400 truncate">{f.address}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StopsList;


// const StopsList = ({ stops }) => {
//   if (!stops) return null;

//   return (
//     <div className="p-4 bg-white shadow rounded mb-4">
//       <h2 className="font-bold mb-2">📍 Stops</h2>

//       {stops.map((stop, index) => (
//         <div key={index} className="mb-3">
//           <p className="font-semibold text-blue-600">
//   📍 Stop {index + 1}: {stop.name}
// </p>

//           <p>⛽ Fuel:</p>
//           {stop.fuel.map((f, i) => (
//             <p key={i}>- {f.name}</p>
//           ))}

//           <p>🍴 Food:</p>
//           {stop.food.map((f, i) => (
//             <p key={i}>- {f.name}</p>
//           ))}
//         </div>
//       ))}
//     </div>
//   );
// };

// export default StopsList;