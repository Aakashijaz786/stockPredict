import PriceHeader from "../PriceHeader";

export default function PriceHeaderExample() {
  return (
    <PriceHeader
      instrument={{
        symbol: "AAPL",
        name: "Apple Inc.",
        type: "stock",
        currentPrice: 182.52,
        change: 2.34,
        changePercent: 1.3,
      }}
    />
  );
}
