export const calculatePercentChange = (
  startPrice: number,
  endPrice: number,
) => {
  if (startPrice <= 0) {
    throw new Error("Start price must be greater than zero");
  }
  return (endPrice / startPrice - 1) * 100;
};
