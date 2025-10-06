import mongoose, { Schema, Document } from "mongoose";

export interface IStorage {
  getHistoricalData(symbol: string): Promise<HistoricalData[]>;
  upsertHistoricalData(rows: HistoricalUpsertRow[]): Promise<void>;
  getRecentHistoricalCloses(symbol: string, limit: number): Promise<Array<{ date: Date; close: number }>>;
  storePrediction(input: StorePredictionInput): Promise<void>;
  getPredictions(symbol: string, forecast_horizon: string): Promise<Prediction[]>;
  getDistinctSymbols(): Promise<string[]>;
}

// Define interfaces for data
export interface HistoricalData extends Document {
  symbol: string;
  date: Date;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  indicators?: {
    ma7?: number | null;
    ma21?: number | null;
    volatility?: number | null;
  };
}

export type HistoricalUpsertRow = {
  symbol: string;
  date: Date;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  indicators?: {
    ma7?: number | null;
    ma21?: number | null;
    volatility?: number | null;
  };
};

export interface Prediction extends Document {
  symbol: string;
  date: Date;
  forecast_horizon: string;
  predicted_values: Array<{ date: Date; value: number }>;
  modelName: string;
  metrics?: { rmse?: number; mae?: number; mape?: number };
}

export type StorePredictionInput = {
  symbol: string;
  forecast_horizon: string;
  predicted_values: Array<{ date: Date; value: number }>;
  modelName: string;
  date?: Date;
  metrics?: { rmse?: number; mae?: number; mape?: number };
};

// Define Mongoose schemas
const HistoricalDataSchema = new Schema<HistoricalData>({
  symbol: { type: String, required: true },
  date: { type: Date, required: true },
  open: Number,
  high: Number,
  low: Number,
  close: Number,
  volume: Number,
  indicators: {
    ma7: { type: Number, default: null },
    ma21: { type: Number, default: null },
    volatility: { type: Number, default: null },
  },
});

HistoricalDataSchema.index({ symbol: 1, date: 1 }, { unique: true });

const PredictionSchema = new Schema<Prediction>({
  symbol: { type: String, required: true },
  date: { type: Date, required: true },
  forecast_horizon: { type: String, required: true },
  predicted_values: [{
    date: { type: Date, required: true },
    value: { type: Number, required: true },
  }],
  modelName: { type: String, required: true },
  metrics: {
    rmse: { type: Number },
    mae: { type: Number },
    mape: { type: Number },
  },
});

// Create Mongoose models
const HistoricalDataModel = mongoose.model<HistoricalData>("HistoricalData", HistoricalDataSchema);
const PredictionModel = mongoose.model<Prediction>("Prediction", PredictionSchema);

// Implement storage methods
export class MongoStorage implements IStorage {
  async getHistoricalData(symbol: string): Promise<HistoricalData[]> {
    return HistoricalDataModel.find({ symbol }).sort({ date: 1 }).exec();
  }

  async upsertHistoricalData(rows: HistoricalUpsertRow[]): Promise<void> {
    if (!rows || rows.length === 0) return;
    const ops = rows.map((r) => ({
      updateOne: {
        filter: { symbol: r.symbol, date: r.date },
        update: { $set: r },
        upsert: true,
      },
    }));
    await HistoricalDataModel.bulkWrite(ops);
  }

  async getRecentHistoricalCloses(symbol: string, limit: number): Promise<Array<{ date: Date; close: number }>> {
    const docs = await HistoricalDataModel.find({ symbol }, { date: 1, close: 1, _id: 0 })
      .sort({ date: -1 })
      .limit(limit)
      .lean()
      .exec();
    return docs.reverse() as Array<{ date: Date; close: number }>;
  }

  async storePrediction(input: StorePredictionInput): Promise<void> {
    const predictionDoc = new PredictionModel({
      symbol: input.symbol,
      forecast_horizon: input.forecast_horizon,
      predicted_values: input.predicted_values,
      modelName: input.modelName,
      date: input.date ?? new Date(),
      metrics: input.metrics,
    });
    await predictionDoc.save();
  }

  async getPredictions(symbol: string, forecast_horizon: string): Promise<Prediction[]> {
    return PredictionModel.find({ symbol, forecast_horizon }).sort({ date: -1 }).exec();
  }

  async getDistinctSymbols(): Promise<string[]> {
    const docs = await HistoricalDataModel.distinct("symbol");
    return (docs as string[]).sort();
  }
}

export const storage: IStorage = new MongoStorage();
