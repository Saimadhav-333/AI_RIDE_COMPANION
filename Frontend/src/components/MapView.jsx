import { useEffect, useRef } from "react";

const MapView = ({ stops, from, to }) => {
  if (!stops || stops.length === 0) return null;

  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (mapInstanceRef.current) return;

    // Load Leaflet CSS
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(link);

    // Load Leaflet JS
    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.onload = () => initMap();
    document.head.appendChild(script);
  }, []);

  const initMap = () => {
    const L = window.L;
    if (!L || !mapRef.current || mapInstanceRef.current) return;

    const allLats = stops.map((s) => s.lat);
    const allLngs = stops.map((s) => s.lng);
    const centerLat = (Math.min(...allLats) + Math.max(...allLats)) / 2;
    const centerLng = (Math.min(...allLngs) + Math.max(...allLngs)) / 2;

    const map = L.map(mapRef.current, { zoomControl: false }).setView(
      [centerLat, centerLng],
      7
    );
    mapInstanceRef.current = map;

    L.control.zoom({ position: "bottomright" }).addTo(map);

    // Tile layer
    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
      {
        attribution: "&copy; OpenStreetMap &copy; CARTO",
        maxZoom: 19,
      }
    ).addTo(map);

    // Draw route polyline through all stops
    const routeCoords = stops.map((s) => [s.lat, s.lng]);
    L.polyline(routeCoords, {
      color: "#1D9E75",
      weight: 3.5,
      opacity: 0.85,
      dashArray: "8, 6",
    }).addTo(map);

    // Custom marker icon factory
    const makeIcon = (label, isFirst, isLast) => {
      const bg = isFirst ? "#1D9E75" : isLast ? "#D85A30" : "#378ADD";
      const html = `
        <div style="
          width:30px; height:30px; border-radius:50%;
          background:${bg}; border:3px solid white;
          box-shadow:0 2px 6px rgba(0,0,0,0.25);
          display:flex; align-items:center; justify-content:center;
          font-size:11px; font-weight:600; color:white;
        ">${label}</div>`;
      return L.divIcon({
        className: "",
        html,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });
    };

    // Markers with hover tooltips
    stops.forEach((stop, index) => {
      const isFirst = index === 0;
      const isLast = index === stops.length - 1;
      const label = isFirst ? "A" : isLast ? "B" : index + 1;

      const fuelList =
        stop.fuel.length > 0
          ? stop.fuel.map((f) => `<li>${f.name}</li>`).join("")
          : "<li style='color:#aaa'>None nearby</li>";

      const foodList =
        stop.food.length > 0
          ? stop.food.map((f) => `<li>${f.name}</li>`).join("")
          : "<li style='color:#aaa'>None nearby</li>";

      const tooltipContent = `
        <div style="font-family:sans-serif; min-width:180px;">
          <p style="font-weight:600; font-size:13px; margin:0 0 8px; color:#1a1a1a;">${stop.name}</p>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
            <div>
              <p style="font-size:10px; font-weight:600; color:#D85A30; margin:0 0 4px; text-transform:uppercase; letter-spacing:0.5px;">Fuel</p>
              <ul style="margin:0; padding-left:12px; font-size:11px; color:#444; line-height:1.6;">${fuelList}</ul>
            </div>
            <div>
              <p style="font-size:10px; font-weight:600; color:#1D9E75; margin:0 0 4px; text-transform:uppercase; letter-spacing:0.5px;">Food</p>
              <ul style="margin:0; padding-left:12px; font-size:11px; color:#444; line-height:1.6;">${foodList}</ul>
            </div>
          </div>
        </div>`;

      const marker = L.marker([stop.lat, stop.lng], {
        icon: makeIcon(label, isFirst, isLast),
      }).addTo(map);

      marker.bindTooltip(tooltipContent, {
        direction: "top",
        offset: [0, -16],
        opacity: 1,
        className: "custom-tooltip",
      });
    });

    // Fit map to all markers
    map.fitBounds(routeCoords, { padding: [40, 40] });
  };

  return (
    <div className="max-w-2xl mx-auto mb-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="1" y="3" width="14" height="10" rx="2" stroke="#378ADD" strokeWidth="1.2"/>
            <path d="M4 9l2-2 2 2 3-3" stroke="#378ADD" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="text-base font-medium text-gray-900">Route map</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: "#1D9E75" }} />
            Start
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: "#378ADD" }} />
            Stop
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: "#D85A30" }} />
            End
          </span>
        </div>
      </div>

      {/* Map */}
      <div
        className="border border-gray-200 rounded-xl overflow-hidden"
        style={{ height: "380px" }}
      >
        <div ref={mapRef} style={{ height: "100%", width: "100%" }} />
      </div>

      {/* Tooltip style injection */}
      <style>{`
        .custom-tooltip {
          background: white !important;
          border: 0.5px solid #e5e7eb !important;
          border-radius: 10px !important;
          box-shadow: 0 4px 16px rgba(0,0,0,0.10) !important;
          padding: 10px 12px !important;
        }
        .custom-tooltip::before {
          border-top-color: white !important;
        }
        .leaflet-tooltip-top::before {
          border-top-color: #e5e7eb !important;
        }
      `}</style>
    </div>
  );
};

export default MapView;

// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// import "leaflet/dist/leaflet.css";

// const MapView = ({ stops }) => {
//   if (!stops || stops.length === 0) return null;

//   return (
//     <MapContainer center={[15, 77]} zoom={6} className="h-96 w-full">
//       <TileLayer
//         attribution='&copy; OpenStreetMap contributors'
//         url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//       />

//       {stops.map((stop, index) => (
//         <Marker key={index} position={[stop.lat, stop.lng]}>
//             <Popup>
//   📍 {stop.name}
// </Popup>
//           <Popup>Stop {index + 1}</Popup>
//         </Marker>
//       ))}
//     </MapContainer>
//   );
// };

// export default MapView;