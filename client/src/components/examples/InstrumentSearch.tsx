import InstrumentSearch, { Instrument } from "../InstrumentSearch";

const mockInstruments: Instrument[] = [
  { symbol: "AAPL", name: "Apple Inc.", type: "stock", currentPrice: 182.52, change: 2.34, changePercent: 1.3 },
  { symbol: "GOOGL", name: "Alphabet Inc.", type: "stock", currentPrice: 141.80, change: -0.52, changePercent: -0.36 },
  { symbol: "TSLA", name: "Tesla, Inc.", type: "stock", currentPrice: 248.50, change: 5.20, changePercent: 2.14 },
  { symbol: "BTC-USD", name: "Bitcoin", type: "crypto", currentPrice: 43250.00, change: 1250.00, changePercent: 2.98 },
  { symbol: "ETH-USD", name: "Ethereum", type: "crypto", currentPrice: 2280.50, change: -45.30, changePercent: -1.95 },
  { symbol: "EUR/USD", name: "Euro / US Dollar", type: "forex", currentPrice: 1.0842, change: 0.0012, changePercent: 0.11 },
  { symbol: "GBP/USD", name: "British Pound / US Dollar", type: "forex", currentPrice: 1.2654, change: -0.0023, changePercent: -0.18 },
];

export default function InstrumentSearchExample() {
  return (
    <div className="p-4 max-w-md">
      <InstrumentSearch
        instruments={mockInstruments}
        onSelect={(instrument) => console.log("Selected:", instrument)}
      />
    </div>
  );
}
