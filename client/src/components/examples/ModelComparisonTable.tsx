import ModelComparisonTable, { ModelComparison } from "../ModelComparisonTable";

const mockModels: ModelComparison[] = [
  { model: "lstm", rmse: 2.3456, mae: 1.8902, mape: 2.45, trainingTime: 12500, active: true },
  { model: "gru", rmse: 2.4123, mae: 1.9234, mape: 2.58, trainingTime: 11200, active: false },
  { model: "arima", rmse: 3.1245, mae: 2.4567, mape: 3.12, trainingTime: 5400, active: false },
  { model: "transformer", rmse: 2.2891, mae: 1.8234, mape: 2.38, trainingTime: 18700, active: false },
  { model: "ensemble", rmse: 2.1567, mae: 1.7456, mape: 2.21, trainingTime: 35000, active: false },
];

export default function ModelComparisonTableExample() {
  return (
    <ModelComparisonTable
      models={mockModels}
      onModelSelect={(model) => console.log("Selected model:", model)}
    />
  );
}
