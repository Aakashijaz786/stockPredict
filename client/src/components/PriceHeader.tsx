import { TrendingUp, TrendingDown } from "lucide-react";
import type { Instrument } from "./InstrumentSearch";

interface PriceHeaderProps {
  instrument: Instrument;
}

export default function PriceHeader({ instrument }: PriceHeaderProps) {
  const isPositive = (instrument.changePercent ?? 0) >= 0;

  return (
    <div className="flex items-center justify-between gap-4 flex-wrap">
      <div className="flex items-center gap-4">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold font-mono" data-testid="text-symbol">
              {instrument.symbol}
            </h1>
            <span className="text-sm text-muted-foreground px-2 py-0.5 bg-muted rounded-md">
              {instrument.type.toUpperCase()}
            </span>
          </div>
          <p className="text-sm text-muted-foreground" data-testid="text-name">
            {instrument.name}
          </p>
        </div>
      </div>

      {instrument.currentPrice !== undefined && (
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <div className="text-3xl font-bold font-mono" data-testid="text-price">
              ${instrument.currentPrice.toFixed(2)}
            </div>
            {instrument.change !== undefined && instrument.changePercent !== undefined && (
              <div className="flex items-center gap-2">
                {isPositive ? (
                  <TrendingUp className="h-4 w-4 text-bullish" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-bearish" />
                )}
                <span
                  className={`text-sm font-semibold font-mono ${
                    isPositive ? "text-bullish" : "text-bearish"
                  }`}
                  data-testid="text-change"
                >
                  {isPositive ? "+" : ""}
                  {instrument.change.toFixed(2)} ({isPositive ? "+" : ""}
                  {instrument.changePercent.toFixed(2)}%)
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
