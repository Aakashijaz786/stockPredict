import ForecastControls from "../ForecastControls";

export default function ForecastControlsExample() {
  return (
    <ForecastControls
      onGenerate={(horizon, model) => console.log("Generate forecast:", horizon, model)}
      loading={false}
    />
  );
}
