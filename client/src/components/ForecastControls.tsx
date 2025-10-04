import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Loader2, Play } from "lucide-react";

export type ForecastHorizon = "1h" | "3h" | "24h" | "72h";
export type ModelType = "arima" | "lstm" | "gru" | "transformer" | "ensemble";

interface ForecastControlsProps {
  onGenerate: (horizon: ForecastHorizon, model: ModelType) => void;
  onHorizonChange?: (horizon: ForecastHorizon) => void;
  loading?: boolean;
  currentHorizon?: ForecastHorizon;
}

export default function ForecastControls({ onGenerate, onHorizonChange, loading, currentHorizon }: ForecastControlsProps) {
  const [horizon, setHorizon] = useState<ForecastHorizon>(currentHorizon || "24h");
  const [model, setModel] = useState<ModelType>("lstm");

  const horizons: { value: ForecastHorizon; label: string }[] = [
    { value: "1h", label: "1 Hour" },
    { value: "3h", label: "3 Hours" },
    { value: "24h", label: "24 Hours" },
    { value: "72h", label: "72 Hours" },
  ];

  const models: { value: ModelType; label: string }[] = [
    { value: "arima", label: "ARIMA" },
    { value: "lstm", label: "LSTM" },
    { value: "gru", label: "GRU" },
    { value: "transformer", label: "Transformer" },
    { value: "ensemble", label: "Ensemble" },
  ];

  const handleHorizonChange = (newHorizon: ForecastHorizon) => {
    setHorizon(newHorizon);
    if (onHorizonChange) {
      onHorizonChange(newHorizon);
    }
  };

  return (
    <Card className="p-4">
      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex flex-col gap-2 flex-1 min-w-[200px]">
          <label className="text-sm font-medium">Forecast Horizon</label>
          <div className="flex gap-2">
            {horizons.map((h) => (
              <Button
                key={h.value}
                variant={horizon === h.value ? "default" : "outline"}
                size="sm"
                onClick={() => handleHorizonChange(h.value)}
                data-testid={`button-horizon-${h.value}`}
              >
                {h.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 min-w-[200px]">
          <label className="text-sm font-medium">Model</label>
          <Select value={model} onValueChange={(value) => setModel(value as ModelType)}>
            <SelectTrigger data-testid="select-model">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {models.map((m) => (
                <SelectItem key={m.value} value={m.value} data-testid={`option-model-${m.value}`}>
                  {m.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2 justify-end">
          <label className="text-sm font-medium opacity-0">Action</label>
          <Button
            onClick={() => onGenerate(horizon, model)}
            disabled={loading}
            data-testid="button-generate-forecast"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Play className="mr-2 h-4 w-4" />
                Generate Forecast
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
}
