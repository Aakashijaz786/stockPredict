import { useMemo } from "react";
import { Card } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, ComposedChart } from "recharts";
import { format } from "date-fns";

export interface CandleData {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

export interface ForecastData {
  timestamp: number;
  predicted: number;
  confidenceLower?: number;
  confidenceUpper?: number;
}

interface CandlestickChartProps {
  historicalData: CandleData[];
  forecastData?: ForecastData[];
  showForecast?: boolean;
}

export default function CandlestickChart({ historicalData, forecastData, showForecast }: CandlestickChartProps) {
  const chartData = useMemo(() => {
    const historical = historicalData.map((d) => ({
      timestamp: d.timestamp,
      price: d.close,
      high: d.high,
      low: d.low,
      type: "historical" as const,
    }));

    if (!showForecast || !forecastData) {
      return historical;
    }

    const forecast = forecastData.map((d) => ({
      timestamp: d.timestamp,
      price: d.predicted,
      forecast: d.predicted,
      confidenceLower: d.confidenceLower,
      confidenceUpper: d.confidenceUpper,
      type: "forecast" as const,
    }));

    return [...historical, ...forecast];
  }, [historicalData, forecastData, showForecast]);

  const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload || !payload.length) return null;

    const data = payload[0].payload;
    const isForecast = data.type === "forecast";

    return (
      <Card className="p-3 border-2">
        <div className="flex flex-col gap-1">
          <p className="text-xs text-muted-foreground">{format(data.timestamp, "MMM dd, HH:mm")}</p>
          {isForecast ? (
            <>
              <p className="text-sm font-mono font-semibold text-primary">
                Predicted: ${data.forecast?.toFixed(2)}
              </p>
              {data.confidenceLower && data.confidenceUpper && (
                <p className="text-xs text-muted-foreground font-mono">
                  Range: ${data.confidenceLower.toFixed(2)} - ${data.confidenceUpper.toFixed(2)}
                </p>
              )}
            </>
          ) : (
            <>
              <p className="text-sm font-mono font-semibold">Price: ${data.price?.toFixed(2)}</p>
              {data.high && data.low && (
                <p className="text-xs text-muted-foreground font-mono">
                  H: ${data.high.toFixed(2)} L: ${data.low.toFixed(2)}
                </p>
              )}
            </>
          )}
        </div>
      </Card>
    );
  };

  return (
    <Card className="p-6">
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <defs>
            <linearGradient id="confidenceGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(210 100% 60%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(210 100% 60%)" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
          <XAxis
            dataKey="timestamp"
            tickFormatter={(value) => format(value, "HH:mm")}
            stroke="hsl(var(--muted-foreground))"
            style={{ fontSize: "12px" }}
          />
          <YAxis
            domain={["dataMin - 5", "dataMax + 5"]}
            stroke="hsl(var(--muted-foreground))"
            style={{ fontSize: "12px", fontFamily: "var(--font-mono)" }}
            tickFormatter={(value) => `$${value.toFixed(0)}`}
          />
          <Tooltip content={<CustomTooltip />} />

          {showForecast && forecastData && (
            <>
              <Area
                type="monotone"
                dataKey="confidenceUpper"
                stroke="none"
                fill="url(#confidenceGradient)"
              />
              <Area
                type="monotone"
                dataKey="confidenceLower"
                stroke="none"
                fill="url(#confidenceGradient)"
              />
            </>
          )}

          <Line
            type="monotone"
            dataKey="price"
            stroke="hsl(142 70% 55%)"
            strokeWidth={2}
            dot={false}
            connectNulls
          />

          {showForecast && (
            <Line
              type="monotone"
              dataKey="forecast"
              stroke="hsl(210 100% 65%)"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
              connectNulls
            />
          )}
        </ComposedChart>
      </ResponsiveContainer>

      <div className="flex items-center justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-bullish"></div>
          <span className="text-xs text-muted-foreground">Historical Price</span>
        </div>
        {showForecast && (
          <>
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-primary" style={{ borderTop: "2px dashed hsl(210 100% 65%)" }}></div>
              <span className="text-xs text-muted-foreground">Forecast</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-3 bg-primary/20 rounded-sm"></div>
              <span className="text-xs text-muted-foreground">Confidence Range</span>
            </div>
          </>
        )}
      </div>
    </Card>
  );
}
