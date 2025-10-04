import { Card } from "@/components/ui/card";
import { TrendingUp, Activity, Target, Clock } from "lucide-react";

export interface ModelMetric {
  model: string;
  rmse: number;
  mae: number;
  mape: number;
  trainingTime?: number;
}

interface MetricsGridProps {
  metrics: ModelMetric;
}

export default function MetricsGrid({ metrics }: MetricsGridProps) {
  const metricCards = [
    {
      title: "RMSE",
      value: metrics.rmse.toFixed(4),
      description: "Root Mean Squared Error",
      icon: Activity,
    },
    {
      title: "MAE",
      value: metrics.mae.toFixed(4),
      description: "Mean Absolute Error",
      icon: Target,
    },
    {
      title: "MAPE",
      value: `${metrics.mape.toFixed(2)}%`,
      description: "Mean Absolute Percentage Error",
      icon: TrendingUp,
    },
  ];

  if (metrics.trainingTime) {
    metricCards.push({
      title: "Training Time",
      value: `${(metrics.trainingTime / 1000).toFixed(1)}s`,
      description: "Model training duration",
      icon: Clock,
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Performance Metrics</h3>
        <span className="text-sm text-muted-foreground">Model: {metrics.model.toUpperCase()}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metricCards.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index} className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-medium text-muted-foreground">{metric.title}</h4>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold font-mono" data-testid={`text-metric-${metric.title.toLowerCase()}`}>
                {metric.value}
              </div>
              <p className="text-xs text-muted-foreground mt-1">{metric.description}</p>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
