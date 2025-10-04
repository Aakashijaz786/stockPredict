import DataTable from "../DataTable";
import type { CandleData, ForecastData } from "../CandlestickChart";

const now = Date.now();
const hourMs = 60 * 60 * 1000;

const mockHistoricalData: CandleData[] = Array.from({ length: 12 }, (_, i) => {
  const basePrice = 180 + Math.sin(i / 3) * 5;
  return {
    timestamp: now - (12 - i) * hourMs,
    open: basePrice + Math.random() * 2 - 1,
    high: basePrice + Math.random() * 3,
    low: basePrice - Math.random() * 2,
    close: basePrice + Math.random() * 2 - 1,
    volume: Math.random() * 1000000,
  };
});

const mockForecastData: ForecastData[] = Array.from({ length: 3 }, (_, i) => ({
  timestamp: now + i * hourMs,
  predicted: 182 + i * 0.5,
}));

export default function DataTableExample() {
  return <DataTable historicalData={mockHistoricalData} forecastData={mockForecastData} showForecast={true} />;
}
