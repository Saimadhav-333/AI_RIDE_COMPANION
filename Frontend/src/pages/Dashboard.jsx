import { useState } from "react";
import RideForm from "../components/RideForm";
import RideSummary from "../components/RideSummary";
import StopsList from "../components/StopsList";
import MapView from "../components/MapView";
import { getRidePlan } from "../api/rideApi";

const Dashboard = () => {
  const [data, setData] = useState(null);

  const handleSearch = async (from, to) => {
    const res = await getRidePlan(from, to);
    setData(res);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">🚀 AI Ride Companion</h1>

      <RideForm onSearch={handleSearch} />

      <RideSummary data={data} />
      <StopsList stops={data?.stops} />
      <MapView stops={data?.stops} />
    </div>
  );
};

export default Dashboard;