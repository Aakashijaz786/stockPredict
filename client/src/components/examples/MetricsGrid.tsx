import MetricsGrid from "../MetricsGrid";

export default function MetricsGridExample() {
  return (
    <MetricsGrid
      metrics={{
        model: "lstm",
        rmse: 2.3456,
        mae: 1.8902,
        mape: 2.45,
        trainingTime: 12500,
      }}
    />
  );
}
