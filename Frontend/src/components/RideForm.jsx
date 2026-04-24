import { useState } from "react";

const RideForm = ({ onSearch }) => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const handleSubmit = () => {
    if (!from || !to) return;
    onSearch(from, to);
  };

  return (
    <div style={{ padding: "2rem 0 1rem" }}>
      <div className="bg-white border border-gray-200 rounded-2xl p-8 max-w-2xl mx-auto">

        {/* Header */}
        <div className="flex items-center gap-2 mb-7">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M3 12C3 7.03 7.03 3 12 3s9 4.03 9 9-4.03 9-9 9-9-4.03-9-9z" stroke="#1D9E75" strokeWidth="1.5"/>
            <path d="M8 12h8M14 9l3 3-3 3" stroke="#1D9E75" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="text-lg font-medium text-gray-900">Plan your ride</span>
          <span className="ml-auto text-xs text-gray-400 bg-gray-100 rounded-lg px-3 py-1 border border-gray-200">
            Route planner
          </span>
        </div>

        {/* Input Bar */}
        <div className="flex border border-gray-300 rounded-xl overflow-hidden bg-gray-50 mb-4">

          {/* From */}
          <div className="flex flex-1 items-center gap-2 px-4 border-r border-gray-200">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="shrink-0">
              <circle cx="8" cy="8" r="3" fill="#1D9E75"/>
              <circle cx="8" cy="8" r="6.5" stroke="#1D9E75" strokeWidth="1"/>
            </svg>
            <input
              type="text"
              placeholder="Origin city"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="border-none bg-transparent py-3 text-sm w-full text-gray-800 outline-none placeholder-gray-400"
            />
          </div>

          {/* Arrow Divider */}
          <div className="flex items-center justify-center px-2 bg-gray-50">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <path d="M5 10h10M12 7l3 3-3 3" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* To */}
          <div className="flex flex-1 items-center gap-2 px-4 border-l border-gray-200">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="shrink-0">
              <path d="M8 1.5C5.515 1.5 3.5 3.515 3.5 6c0 3.5 4.5 8.5 4.5 8.5S12.5 9.5 12.5 6c0-2.485-2.015-4.5-4.5-4.5z" fill="#D85A30" stroke="#D85A30" strokeWidth="0.5"/>
              <circle cx="8" cy="6" r="1.5" fill="white"/>
            </svg>
            <input
              type="text"
              placeholder="Destination city"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="border-none bg-transparent py-3 text-sm w-full text-gray-800 outline-none placeholder-gray-400"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          className="w-full py-3 rounded-xl text-white text-sm font-medium flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
          style={{ background: "#1D9E75" }}
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
            <path d="M4 10h12M13 6l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Plan ride
        </button>

        {/* Hint */}
        <p className="mt-3 text-xs text-gray-400 text-center flex items-center justify-center gap-1">
          <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="7" r="6" stroke="#9CA3AF" strokeWidth="1"/>
            <path d="M7 6v4M7 4.5v.5" stroke="#9CA3AF" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          Fuel stops, weather &amp; food recommendations included
        </p>

      </div>
    </div>
  );
};

export default RideForm;


// import { useState } from "react";

// const RideForm = ({ onSearch }) => {
//   const [from, setFrom] = useState("");
//   const [to, setTo] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onSearch(from, to);
//   };

//   return (
//     <form onSubmit={handleSubmit} className="p-4 bg-white shadow rounded mb-4">
//       <div className="flex gap-4">
//         <input
//           type="text"
//           placeholder="From"
//           value={from}
//           onChange={(e) => setFrom(e.target.value)}
//           className="border p-2 w-full"
//         />
//         <input
//           type="text"
//           placeholder="To"
//           value={to}
//           onChange={(e) => setTo(e.target.value)}
//           className="border p-2 w-full"
//         />
//         <button className="bg-blue-500 text-white px-4 rounded">
//           Plan Ride
//         </button>
//       </div>
//     </form>
//   );
// };

// export default RideForm;