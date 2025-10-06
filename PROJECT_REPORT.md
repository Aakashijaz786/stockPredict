# StockPredict - Financial Forecasting Application

## Project Overview

StockPredict is a comprehensive financial forecasting application that provides real-time stock, cryptocurrency, and Forex price predictions using machine learning models. The application features a modern web interface, robust backend API, and advanced ML forecasting capabilities.

## Repository Information

- **GitHub Repository**: https://github.com/Aakashijaz786/stockPredict
- **Developer**: Aakashijaz786
- **Project Type**: Full-stack web application with ML integration

## Architecture

### System Components

1. **Frontend (React + TypeScript)**
   - Modern React application with TypeScript
   - Interactive candlestick charts for price visualization
   - Real-time forecast display with confidence intervals
   - Model performance metrics dashboard

2. **Backend (Node.js + Express)**
   - RESTful API for data management
   - MongoDB integration for data persistence
   - Real-time data processing and caching

3. **ML Service (Python + FastAPI)**
   - ARIMA forecasting model
   - LSTM neural network model
   - Real-time metrics calculation (RMSE, MAE, MAPE)

4. **Database (MongoDB)**
   - Historical price data storage
   - Prediction results and metadata
   - Instrument information management

## Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **React Query** for data fetching
- **Axios** for API communication

### Backend
- **Node.js** with Express.js
- **TypeScript** for type safety
- **Mongoose** for MongoDB integration
- **CORS** for cross-origin requests

### ML Service
- **Python 3.12**
- **FastAPI** for API framework
- **NumPy** for numerical computations
- **Scikit-learn** for ML algorithms
- **Pydantic** for data validation

### Database
- **MongoDB** for document storage
- **Mongoose** for object modeling

## Key Features

### 1. Real-time Data Visualization
- Interactive candlestick charts (OHLC)
- Historical price data display
- Forecast overlay with confidence bands
- Multiple time horizon support (1h, 3h, 24h, 72h)

### 2. Advanced Forecasting Models
- **ARIMA Model**: Traditional time series forecasting
- **LSTM Model**: Deep learning neural network
- **Ensemble Methods**: Model combination for improved accuracy

### 3. Performance Metrics
- **RMSE** (Root Mean Square Error)
- **MAE** (Mean Absolute Error)
- **MAPE** (Mean Absolute Percentage Error)
- Real-time model comparison

### 4. User Interface
- Modern, responsive design
- Dark/light theme support
- Interactive model selection
- Real-time forecast generation
- Performance metrics dashboard

## API Endpoints

### Backend API (`/api`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server health check |
| GET | `/historical-data` | Fetch historical price data |
| POST | `/historical-data` | Bulk upsert historical data |
| POST | `/forecast` | Generate new forecast |
| GET | `/predictions` | Retrieve stored predictions |
| GET | `/instruments` | Get available instruments |

### ML Service API (`/ml`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | ML service health check |
| POST | `/forecast/arima` | ARIMA model forecasting |
| POST | `/forecast/lstm` | LSTM model forecasting |

## Database Schema

### Historical Data Collection
```typescript
interface HistoricalData {
  symbol: string;
  date: Date;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}
```

### Prediction Storage
```typescript
interface Prediction {
  symbol: string;
  date: Date;
  forecast_horizon: string;
  predicted_values: Array<{date: Date; value: number}>;
  modelName: string;
  metrics: {
    rmse?: number;
    mae?: number;
    mape?: number;
  };
}
```

## Installation & Setup

### Prerequisites
- Node.js 18+ 
- Python 3.12+
- MongoDB 6.0+
- Git

### 1. Clone Repository
```bash
git clone https://github.com/Aakashijaz786/stockPredict.git
cd stockPredict
```

### 2. Backend Setup
```bash
# Install dependencies
npm install

# Set environment variables
export MONGO_URI="mongodb://localhost:27017/stockpredict"
export ML_BASE_URL="http://127.0.0.1:8003"

# Start backend server
npx tsx server/index.ts
```

### 3. ML Service Setup
```bash
# Navigate to ML service
cd ml_service

# Create virtual environment
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set environment variables
export ML_PORT=8003

# Start ML service
python main.py
```

### 4. Frontend Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Usage Instructions

### 1. Start All Services
1. Start MongoDB service
2. Start ML service: `cd ml_service && python main.py`
3. Start backend: `npx tsx server/index.ts`
4. Start frontend: `npm run dev`

### 2. Access Application
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- ML Service: http://localhost:8003

### 3. Generate Forecasts
1. Select a financial instrument (e.g., AAPL, BTC-USD)
2. Choose forecast horizon (1h, 3h, 24h, 72h)
3. Select ML model (ARIMA or LSTM)
4. Click "Generate Forecast"
5. View results on candlestick chart

## Model Performance

### ARIMA Model
- **Algorithm**: Moving average with trend analysis
- **Use Case**: Short-term price predictions
- **Performance**: Good for stable markets

### LSTM Model
- **Algorithm**: Long Short-Term Memory neural network
- **Use Case**: Complex pattern recognition
- **Performance**: Better for volatile markets

### Metrics Calculation
- **RMSE**: Measures prediction accuracy
- **MAE**: Average absolute error
- **MAPE**: Percentage-based error metric

## Development Workflow

### 1. Code Structure
```
stockPredict/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/         # Page components
│   │   └── lib/           # API client
├── server/                # Node.js backend
│   ├── index.ts          # Server entry point
│   ├── routes.ts         # API routes
│   └── storage.ts        # Database operations
├── ml_service/           # Python ML service
│   ├── main.py          # FastAPI application
│   └── requirements.txt # Python dependencies
└── shared/              # Shared schemas
```

### 2. Git Workflow
```bash
# Add changes
git add .

# Commit with descriptive message
git commit -m "Add new forecasting feature"

# Push to repository
git push origin main
```

## Testing

### Backend Testing
```bash
# Test API endpoints
curl http://localhost:5000/api/health
curl http://localhost:5000/api/instruments
```

### ML Service Testing
```bash
# Test ML endpoints
curl http://localhost:8003/health
curl -X POST http://localhost:8003/forecast/arima \
  -H "Content-Type: application/json" \
  -d '{"series": [100, 101, 102, 103, 104], "horizon": 3}'
```

## Deployment

### Production Setup
1. **Environment Variables**:
   - `MONGO_URI`: Production MongoDB connection
   - `ML_BASE_URL`: Production ML service URL
   - `NODE_ENV`: Set to "production"

2. **Build Process**:
   ```bash
   # Build frontend
   npm run build
   
   # Start production server
   npm start
   ```

3. **Docker Deployment** (Optional):
   ```dockerfile
   # Dockerfile for containerized deployment
   FROM node:18-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm install
   COPY . .
   EXPOSE 5000
   CMD ["npm", "start"]
   ```

## Performance Optimization

### Frontend
- React Query for efficient data caching
- Lazy loading for components
- Optimized bundle size with Vite

### Backend
- MongoDB indexing for fast queries
- Request caching for historical data
- Error handling and logging

### ML Service
- Model caching for faster predictions
- Batch processing for multiple forecasts
- Memory optimization for large datasets

## Security Considerations

- Input validation on all API endpoints
- CORS configuration for cross-origin requests
- Environment variable protection
- Error message sanitization

## Future Enhancements

### Planned Features
1. **Additional ML Models**:
   - Transformer-based models
   - Ensemble methods
   - Sentiment analysis integration

2. **Enhanced UI**:
   - Real-time data streaming
   - Advanced charting options
   - Mobile responsiveness

3. **Data Sources**:
   - Multiple data providers
   - Real-time market data
   - News sentiment analysis

4. **Performance**:
   - Model optimization
   - Caching improvements
   - Scalability enhancements

## Troubleshooting

### Common Issues

1. **Port Conflicts**:
   ```bash
   # Find process using port
   netstat -ano | findstr :5000
   
   # Kill process
   taskkill /PID <PID> /F
   ```

2. **MongoDB Connection**:
   - Ensure MongoDB is running
   - Check connection string
   - Verify database permissions

3. **ML Service Issues**:
   - Check Python environment
   - Verify dependencies
   - Check port availability

### Error Codes
- `EADDRINUSE`: Port already in use
- `ECONNREFUSED`: Service not running
- `ENOTFOUND`: DNS resolution failed

## Contributing

### Development Guidelines
1. Follow TypeScript best practices
2. Write comprehensive tests
3. Document new features
4. Use conventional commit messages

### Code Style
- ESLint configuration for frontend
- Prettier for code formatting
- TypeScript strict mode

## License

This project is developed for educational purposes as part of a financial forecasting assignment.

## Contact

- **Developer**: Aakashijaz786
- **Repository**: https://github.com/Aakashijaz786/stockPredict
- **Email**: [Your Email]

---

## Quick Start Commands

```bash
# Complete setup in one go
git clone https://github.com/Aakashijaz786/stockPredict.git
cd stockPredict
npm install
cd ml_service && python -m venv .venv && .venv/Scripts/activate && pip install -r requirements.txt
cd .. && npx tsx server/index.ts &
cd ml_service && python main.py &
npm run dev
```

**Access the application at**: http://localhost:5173
