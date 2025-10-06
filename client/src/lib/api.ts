export type HistoricalRow = {
  symbol: string;
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
  indicators?: { ma7?: number | null; ma21?: number | null; volatility?: number | null };
};

export type PredictionRow = {
  symbol: string;
  date: string;
  forecast_horizon: string;
  predicted_values: Array<{ date: string; value: number }>;
  modelName: string;
};

export async function fetchHistoricalData(symbol: string): Promise<HistoricalRow[]> {
  const res = await fetch(`/api/historical-data?symbol=${encodeURIComponent(symbol)}`);
  if (!res.ok) throw new Error(`Failed to fetch historical data: ${res.status}`);
  return res.json();
}

export async function requestForecast(symbol: string, horizonStr: string, model: "arima" | "lstm"): Promise<{ values: Array<{ date: string; value: number }>; metrics?: { rmse?: number; mae?: number; mape?: number } }> {
  const horizon = parseInt(horizonStr.replace(/[^0-9]/g, ""), 10);
  const res = await fetch(`/api/forecast`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ symbol, horizon, model }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Forecast failed: ${text}`);
  }
  const data = await res.json() as { predicted_values: Array<{ date: string; value: number }>; metrics?: { rmse?: number; mae?: number; mape?: number } };
  return { values: data.predicted_values, metrics: data.metrics };
}

export async function fetchPredictions(symbol: string, horizonStr: string): Promise<PredictionRow[]> {
  const res = await fetch(`/api/predictions?symbol=${encodeURIComponent(symbol)}&forecast_horizon=${encodeURIComponent(horizonStr)}`);
  if (!res.ok) throw new Error(`Failed to fetch predictions: ${res.status}`);
  return res.json();
}


