export const calculateFuel = (distance, mileage) => {
  return +(distance / mileage).toFixed(2);
};