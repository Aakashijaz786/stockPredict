import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { Request, Response } from "express";

export async function registerRoutes(app: Express): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  // Define API routes
  app.get("/api/health", async (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get("/api/historical-data", async (req: Request, res: Response) => {
    try {
      const { symbol } = req.query;
      if (!symbol) {
        return res.status(400).json({ message: "Symbol is required" });
      }
      const data = await storage.getHistoricalData(symbol as string);
      res.json(data);
    } catch (error) {
      res.status(500).json({ message: "Error fetching historical data", error });
    }
  });

  app.get("/api/instruments", async (_req: Request, res: Response) => {
    try {
      const symbols = await storage.getDistinctSymbols();
      res.json(symbols.map(s => ({ symbol: s })));
    } catch (error) {
      res.status(500).json({ message: "Error fetching instruments", error });
    }
  });

  app.post("/api/historical-data", async (req: Request, res: Response) => {
    try {
      const { rows } = req.body as { rows: Array<{ symbol: string; date: string; open: number; high: number; low: number; close: number; volume: number; indicators?: { ma7?: number; ma21?: number; volatility?: number } }> };
      if (!rows || !Array.isArray(rows)) {
        return res.status(400).json({ message: "rows array is required" });
      }
      const parsed = rows.map(r => ({
        symbol: r.symbol,
        date: new Date(r.date),
        open: r.open,
        high: r.high,
        low: r.low,
        close: r.close,
        volume: r.volume,
        indicators: {
          ma7: r.indicators?.ma7 ?? null,
          ma21: r.indicators?.ma21 ?? null,
          volatility: r.indicators?.volatility ?? null,
        },
      }));
      await storage.upsertHistoricalData(parsed);
      res.status(200).json({ message: "Historical data upserted", count: parsed.length });
    } catch (error) {
      res.status(500).json({ message: "Error upserting historical data", error });
    }
  });

  app.post("/api/predictions", async (req: Request, res: Response) => {
    try {
      const { symbol, forecast_horizon, predicted_values, modelName } = req.body;
      if (!symbol || !forecast_horizon || !predicted_values || !modelName) {
        return res.status(400).json({ message: "All fields are required" });
      }
      await storage.storePrediction({ symbol, forecast_horizon, predicted_values, modelName, date: new Date() });
      res.status(201).json({ message: "Prediction stored successfully" });
    } catch (error) {
      res.status(500).json({ message: "Error storing prediction", error });
    }
  });

  app.get("/api/predictions", async (req: Request, res: Response) => {
    try {
      const { symbol, forecast_horizon } = req.query;
      if (!symbol || !forecast_horizon) {
        return res.status(400).json({ message: "Symbol and forecast horizon are required" });
      }
      const predictions = await storage.getPredictions(symbol as string, forecast_horizon as string);
      res.json(predictions);
    } catch (error) {
      res.status(500).json({ message: "Error fetching predictions", error });
    }
  });

  app.post("/api/forecast", async (req: Request, res: Response) => {
    try {
      const { symbol, horizon, model } = req.body as { symbol: string; horizon: number; model: "arima" | "lstm" };
      if (!symbol || !horizon || !model) {
        return res.status(400).json({ message: "symbol, horizon and model are required" });
      }

      const recent = await storage.getRecentHistoricalCloses(symbol, 200);
      if (!recent || recent.length === 0) {
        return res.status(400).json({ message: "No historical data available for symbol" });
      }

      const series = recent.map(r => r.close);
      const endpoint = model === "arima" ? "arima" : "lstm";
      const mlBase = process.env.ML_BASE_URL || "http://127.0.0.1:8001";

      const response = await fetch(`${mlBase}/forecast/${endpoint}` as any, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ series, horizon }),
      } as any);
      if (!response.ok) {
        const errText = await response.text();
        return res.status(502).json({ message: "ML service error", detail: errText });
      }
      const data = await response.json() as { predictions: number[]; metrics?: { rmse?: number; mae?: number; mape?: number } };

      const lastDate = recent[recent.length - 1].date;
      const dayMs = 24 * 60 * 60 * 1000;
      const predicted_values = data.predictions.map((v, i) => ({ date: new Date(new Date(lastDate).getTime() + (i + 1) * dayMs), value: v }));

      await storage.storePrediction({ symbol, forecast_horizon: `${horizon}h`, predicted_values, modelName: model, metrics: data.metrics });
      res.status(201).json({ message: "Forecast generated", predicted_values, metrics: data.metrics });
    } catch (error) {
      res.status(500).json({ message: "Error generating forecast", error });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
