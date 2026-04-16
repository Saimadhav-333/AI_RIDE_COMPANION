import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const MapView = ({ stops }) => {
  if (!stops || stops.length === 0) return null;

  return (
    <MapContainer center={[15, 77]} zoom={6} className="h-96 w-full">
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {stops.map((stop, index) => (
        <Marker key={index} position={[stop.lat, stop.lng]}>
            <Popup>
  📍 {stop.name}
</Popup>
          <Popup>Stop {index + 1}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default MapView;