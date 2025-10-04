import { useMemo } from "react";
import { Card } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, ComposedChart, Bar } from "recharts";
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

const Candlestick = (props: any) => {
  const { x, y, width, height, low, high, openClose } = props;
  
  if (!openClose || openClose.length < 2) {
    return null;
  }
  
  const isGrowing = openClose[1] > openClose[0];
  const color = isGrowing ? "hsl(142 70% 55%)" : "hsl(0 70% 62%)";
  const ratio = Math.abs(height / (openClose[0] - openClose[1])) || 1;

  return (
    <g stroke={color} fill="none" strokeWidth="1">
      <path
        d={`
          M ${x},${y}
          L ${x},${y + height}
          L ${x + width},${y + height}
          L ${x + width},${y}
          L ${x},${y}
        `}
        fill={color}
        fillOpacity={0.8}
      />
      <path
        d={`
          M ${x + width / 2}, ${y + (isGrowing ? height : 0)}
          v ${(isGrowing ? -1 : 1) * Math.abs(openClose[0] - low) * ratio}
        `}
        stroke={color}
        strokeWidth="1"
      />
      <path
        d={`
          M ${x + width / 2}, ${y + (isGrowing ? 0 : height)}
          v ${(isGrowing ? 1 : -1) * Math.abs(high - openClose[1]) * ratio}
        `}
        stroke={color}
        strokeWidth="1"
      />
    </g>
  );
};

export default function CandlestickChart({ historicalData, forecastData, showForecast }: CandlestickChartProps) {
  const chartData = useMemo(() => {
    const historical = historicalData.map((d) => ({
      timestamp: d.timestamp,
      open: d.open,
      high: d.high,
      low: d.low,
      close: d.close,
      openClose: [d.open, d.close],
      type: "historical" as const,
    }));

    if (!showForecast || !forecastData || forecastData.length === 0) {
      return historical;
    }

    const lastHistorical = historical[historical.length - 1];
    const forecast = forecastData.map((d, idx) => {
      const prevPrice = idx === 0 ? lastHistorical.close : forecastData[idx - 1].predicted;
      return {
        timestamp: d.timestamp,
        forecast: d.predicted,
        confidenceLower: d.confidenceLower,
        confidenceUpper: d.confidenceUpper,
        type: "forecast" as const,
        open: prevPrice,
        close: d.predicted,
        high: d.confidenceUpper || d.predicted,
        low: d.confidenceLower || d.predicted,
        openClose: null,
      };
    });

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
              <p className="text-sm font-mono">
                <span className="text-muted-foreground">O:</span> ${data.open?.toFixed(2)}
                <span className="ml-2 text-muted-foreground">H:</span> ${data.high?.toFixed(2)}
              </p>
              <p className="text-sm font-mono">
                <span className="text-muted-foreground">L:</span> ${data.low?.toFixed(2)}
                <span className="ml-2 text-muted-foreground">C:</span> ${data.close?.toFixed(2)}
              </p>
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

          <Bar
            dataKey="openClose"
            shape={<Candlestick />}
            fill="none"
          />

          {showForecast && (
            <Line
              type="monotone"
              dataKey="forecast"
              stroke="hsl(210 100% 65%)"
              strokeWidth={3}
              strokeDasharray="5 5"
              dot={{ fill: "hsl(210 100% 65%)", r: 3 }}
              connectNulls
            />
          )}
        </ComposedChart>
      </ResponsiveContainer>

      <div className="flex items-center justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-3 bg-bullish rounded-sm"></div>
          <span className="text-xs text-muted-foreground">Bullish</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-3 bg-bearish rounded-sm"></div>
          <span className="text-xs text-muted-foreground">Bearish</span>
        </div>
        {showForecast && (
          <>
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-primary" style={{ borderTop: "3px dashed hsl(210 100% 65%)" }}></div>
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
