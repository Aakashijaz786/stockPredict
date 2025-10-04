import { useState } from "react";
import InstrumentSearch, { Instrument } from "@/components/InstrumentSearch";
import PriceHeader from "@/components/PriceHeader";
import ForecastControls, { ForecastHorizon, ModelType } from "@/components/ForecastControls";
import CandlestickChart, { CandleData, ForecastData } from "@/components/CandlestickChart";
import MetricsGrid, { ModelMetric } from "@/components/MetricsGrid";
import ModelComparisonTable, { ModelComparison } from "@/components/ModelComparisonTable";
import DataTable from "@/components/DataTable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const mockInstruments: Instrument[] = [
  { symbol: "AAPL", name: "Apple Inc.", type: "stock", currentPrice: 182.52, change: 2.34, changePercent: 1.3 },
  { symbol: "GOOGL", name: "Alphabet Inc.", type: "stock", currentPrice: 141.80, change: -0.52, changePercent: -0.36 },
  { symbol: "TSLA", name: "Tesla, Inc.", type: "stock", currentPrice: 248.50, change: 5.20, changePercent: 2.14 },
  { symbol: "MSFT", name: "Microsoft Corp.", type: "stock", currentPrice: 378.91, change: 1.23, changePercent: 0.33 },
  { symbol: "NVDA", name: "NVIDIA Corp.", type: "stock", currentPrice: 495.22, change: 8.45, changePercent: 1.74 },
  { symbol: "BTC-USD", name: "Bitcoin", type: "crypto", currentPrice: 43250.00, change: 1250.00, changePercent: 2.98 },
  { symbol: "ETH-USD", name: "Ethereum", type: "crypto", currentPrice: 2280.50, change: -45.30, changePercent: -1.95 },
  { symbol: "BNB-USD", name: "Binance Coin", type: "crypto", currentPrice: 315.20, change: 5.80, changePercent: 1.87 },
  { symbol: "EUR/USD", name: "Euro / US Dollar", type: "forex", currentPrice: 1.0842, change: 0.0012, changePercent: 0.11 },
  { symbol: "GBP/USD", name: "British Pound / US Dollar", type: "forex", currentPrice: 1.2654, change: -0.0023, changePercent: -0.18 },
  { symbol: "USD/JPY", name: "US Dollar / Japanese Yen", type: "forex", currentPrice: 149.82, change: 0.34, changePercent: 0.23 },
];

const generateMockHistoricalData = (basePrice: number): CandleData[] => {
  const now = Date.now();
  const hourMs = 60 * 60 * 1000;
  return Array.from({ length: 48 }, (_, i) => {
    const price = basePrice + Math.sin(i / 4) * (basePrice * 0.03) + (Math.random() - 0.5) * (basePrice * 0.02);
    return {
      timestamp: now - (48 - i) * hourMs,
      open: price + (Math.random() - 0.5) * (basePrice * 0.01),
      high: price + Math.random() * (basePrice * 0.015),
      low: price - Math.random() * (basePrice * 0.015),
      close: price + (Math.random() - 0.5) * (basePrice * 0.01),
      volume: Math.random() * 1000000,
    };
  });
};

const generateMockForecastData = (lastPrice: number, horizon: ForecastHorizon): ForecastData[] => {
  const now = Date.now();
  const hourMs = 60 * 60 * 1000;
  const points = { "1h": 4, "3h": 12, "24h": 24, "72h": 72 }[horizon];

  return Array.from({ length: points }, (_, i) => {
    const trend = lastPrice * 0.001 * i;
    const predicted = lastPrice + trend + (Math.random() - 0.5) * (lastPrice * 0.01);
    return {
      timestamp: now + (i + 1) * hourMs,
      predicted,
      confidenceLower: predicted - lastPrice * 0.02,
      confidenceUpper: predicted + lastPrice * 0.02,
    };
  });
};

const mockModelComparisons: ModelComparison[] = [
  { model: "lstm", rmse: 2.3456, mae: 1.8902, mape: 2.45, trainingTime: 12500, active: true },
  { model: "gru", rmse: 2.4123, mae: 1.9234, mape: 2.58, trainingTime: 11200, active: false },
  { model: "arima", rmse: 3.1245, mae: 2.4567, mape: 3.12, trainingTime: 5400, active: false },
  { model: "transformer", rmse: 2.2891, mae: 1.8234, mape: 2.38, trainingTime: 18700, active: false },
  { model: "ensemble", rmse: 2.1567, mae: 1.7456, mape: 2.21, trainingTime: 35000, active: false },
];

export default function Dashboard() {
  const [selectedInstrument, setSelectedInstrument] = useState<Instrument>(mockInstruments[0]);
  const [historicalData, setHistoricalData] = useState<CandleData[]>(() =>
    generateMockHistoricalData(mockInstruments[0].currentPrice || 180)
  );
  const [forecastData, setForecastData] = useState<ForecastData[] | undefined>(undefined);
  const [showForecast, setShowForecast] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentMetrics, setCurrentMetrics] = useState<ModelMetric>({
    model: "lstm",
    rmse: 2.3456,
    mae: 1.8902,
    mape: 2.45,
    trainingTime: 12500,
  });
  const [selectedModel, setSelectedModel] = useState<string>("lstm");

  const handleInstrumentSelect = (instrument: Instrument) => {
    setSelectedInstrument(instrument);
    setHistoricalData(generateMockHistoricalData(instrument.currentPrice || 180));
    setShowForecast(false);
    setForecastData(undefined);
  };

  const handleGenerateForecast = (horizon: ForecastHorizon, model: ModelType) => {
    console.log(`Generating forecast: ${horizon} using ${model}`);
    setLoading(true);

    setTimeout(() => {
      const lastPrice = historicalData[historicalData.length - 1].close;
      const forecast = generateMockForecastData(lastPrice, horizon);
      setForecastData(forecast);
      setShowForecast(true);
      setLoading(false);

      const modelMetrics = mockModelComparisons.find((m) => m.model === model);
      if (modelMetrics) {
        setCurrentMetrics({
          model: modelMetrics.model,
          rmse: modelMetrics.rmse,
          mae: modelMetrics.mae,
          mape: modelMetrics.mape,
          trainingTime: modelMetrics.trainingTime,
        });
      }
      setSelectedModel(model);
    }, 1500);
  };

  const handleModelSelect = (model: string) => {
    console.log("Selected model:", model);
    setSelectedModel(model);
    const modelMetrics = mockModelComparisons.find((m) => m.model === model);
    if (modelMetrics) {
      setCurrentMetrics({
        model: modelMetrics.model,
        rmse: modelMetrics.rmse,
        mae: modelMetrics.mae,
        mape: modelMetrics.mape,
        trainingTime: modelMetrics.trainingTime,
      });
    }
  };

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="space-y-4">
        <div className="max-w-md">
          <InstrumentSearch
            instruments={mockInstruments}
            onSelect={handleInstrumentSelect}
            selectedInstrument={selectedInstrument}
          />
        </div>

        <PriceHeader instrument={selectedInstrument} />
      </div>

      <ForecastControls onGenerate={handleGenerateForecast} loading={loading} />

      <Tabs defaultValue="chart" className="w-full">
        <TabsList>
          <TabsTrigger value="chart" data-testid="tab-chart">
            Chart View
          </TabsTrigger>
          <TabsTrigger value="data" data-testid="tab-data">
            Data Table
          </TabsTrigger>
        </TabsList>
        <TabsContent value="chart" className="space-y-6">
          <CandlestickChart
            historicalData={historicalData}
            forecastData={forecastData}
            showForecast={showForecast}
          />
        </TabsContent>
        <TabsContent value="data">
          <DataTable historicalData={historicalData} forecastData={forecastData} showForecast={showForecast} />
        </TabsContent>
      </Tabs>

      {showForecast && <MetricsGrid metrics={currentMetrics} />}

      <ModelComparisonTable
        models={mockModelComparisons.map((m) => ({
          ...m,
          active: m.model === selectedModel,
        }))}
        onModelSelect={handleModelSelect}
      />
    </div>
  );
}
