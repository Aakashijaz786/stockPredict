from typing import List
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import PolynomialFeatures
from math import sqrt

app = FastAPI(title="ML Forecast Service", version="0.1.0")


class ForecastRequest(BaseModel):
    series: List[float] = Field(..., description="Historical close prices in chronological order")
    horizon: int = Field(..., gt=0, le=500, description="Number of future steps to forecast")


class ForecastResponse(BaseModel):
    predictions: List[float]


@app.get("/health")
def health():
    return {"ok": True}


@app.post("/forecast/arima")
def forecast_arima(req: ForecastRequest):
    """Simple moving average + trend as ARIMA alternative with metrics"""
    y = np.asarray(req.series, dtype=float)
    if y.size < 10:
        raise HTTPException(status_code=400, detail="Need at least 10 points for ARIMA")
    
    # Simple moving average with trend
    window = min(10, len(y) // 2)
    ma = np.mean(y[-window:])
    trend = (y[-1] - y[-window]) / window if window > 1 else 0
    
    predictions = []
    for i in range(1, req.horizon + 1):
        pred = ma + (trend * i)
        predictions.append(float(pred))

    # naive backtest metric on last window vs constant ma
    last_window = y[-window:]
    naive_pred = np.full_like(last_window, ma)
    rmse = float(sqrt(np.mean((last_window - naive_pred) ** 2)))
    mae = float(np.mean(np.abs(last_window - naive_pred)))
    mape = float(np.mean(np.abs((last_window - naive_pred) / np.clip(last_window, 1e-8, None))) * 100.0)

    return {"predictions": predictions, "metrics": {"rmse": rmse, "mae": mae, "mape": mape}}


@app.post("/forecast/lstm")
def forecast_lstm(req: ForecastRequest):
    """Polynomial regression as LSTM alternative with metrics"""
    y = np.asarray(req.series, dtype=float)
    if y.size < 20:
        raise HTTPException(status_code=400, detail="Need at least 20 points for LSTM")
    
    # Create features: time indices and polynomial features
    X = np.arange(len(y)).reshape(-1, 1)
    poly_features = PolynomialFeatures(degree=2, include_bias=False)
    X_poly = poly_features.fit_transform(X)
    
    # Fit polynomial regression
    model = LinearRegression()
    model.fit(X_poly, y)
    
    # Predict future values
    future_X = np.arange(len(y), len(y) + req.horizon).reshape(-1, 1)
    future_X_poly = poly_features.transform(future_X)
    predictions = model.predict(future_X_poly).astype(float).tolist()

    # simple in-sample metrics
    in_sample = model.predict(X_poly)
    rmse = float(sqrt(np.mean((y - in_sample) ** 2)))
    mae = float(np.mean(np.abs(y - in_sample)))
    mape = float(np.mean(np.abs((y - in_sample) / np.clip(y, 1e-8, None))) * 100.0)

    return {"predictions": predictions, "metrics": {"rmse": rmse, "mae": mae, "mape": mape}}


if __name__ == "__main__":
    import uvicorn, os
    port = int(os.getenv("ML_PORT", "8001"))
    uvicorn.run(app, host="0.0.0.0", port=port)


