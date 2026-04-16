export const generateRoutePoints = (fromCoords, toCoords, stopsCount) => {
  const points = [];

  const latStep = (toCoords.lat - fromCoords.lat) / (stopsCount + 1);
  const lngStep = (toCoords.lng - fromCoords.lng) / (stopsCount + 1);

  for (let i = 1; i <= stopsCount; i++) {
    points.push({
      lat: fromCoords.lat + latStep * i,
      lng: fromCoords.lng + lngStep * i
    });
  }

  return points;
};