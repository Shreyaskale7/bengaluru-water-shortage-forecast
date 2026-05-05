# 💧 Bengaluru Water Shortage Forecasting System

**ML-Based Local Water Shortage Forecasting for BBMP Zones (2026-2030)**

A complete full-stack application combining TypeScript/React frontend with Python/FastAPI backend for predicting water shortage risk in Bengaluru.

---

## 🎯 Project Overview

This system predicts **water shortage risk** for Bengaluru's BBMP zones using:
- **Machine Learning**: Random Forest classifier
- **Government Data Sources**: IMD, CGWB, Census, NRSC/ISRO
- **Forecast Period**: 2026-2030 (5 years)
- **Risk Levels**: High Risk, Moderate Risk, Low Risk

---

## 🏗️ Project Structure

```
DTL/
├── backend/                    # Python FastAPI Backend
│   ├── main.py                # API server with /predict endpoint
│   ├── model_training.py      # ML model training script
│   ├── model.pkl             # Trained Random Forest model
│   ├── feature_columns.pkl   # Feature names
│   └── requirements.txt      # Python dependencies
│
├── src/                       # TypeScript/React Frontend
│   ├── components/
│   │   ├── Dashboard.tsx     # Main dashboard with tabs
│   │   └── Layout.tsx        # App layout and header
│   ├── services/
│   │   └── backendService.ts # Backend API integration
│   ├── App.tsx               # Root component
│   ├── index.tsx             # Entry point
│   ├── types.ts              # TypeScript type definitions
│   └── constants.ts          # App constants (zones, months, years)
│
├── dataset/                   # Dataset Generation
│   ├── generate_dataset.py   # Synthetic data generator
│   └── bengaluru_water_data.csv
│
├── index.html                # HTML entry point
├── package.json              # Node dependencies
├── tsconfig.json             # TypeScript config
├── vite.config.ts            # Vite config
└── README.md                 # This file
```

---

## 🚀 Quick Start

### Prerequisites
- **Python 3.8+**
- **Node.js 16+**
- **npm or yarn**

### Step 1: Start Backend Server

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

✅ Backend runs at: **http://localhost:8000**  
📚 API docs at: **http://localhost:8000/docs**

### Step 2: Start Frontend

Open a **new terminal**:

```bash
# From project root (DTL/)
npm install
npm run dev
```

✅ Frontend runs at: **http://localhost:5173**

### Step 3: Use the Application

1. Open **http://localhost:5173** in your browser
2. Select **BBMP Zone**, **Month**, and **Year** (2026-2030)
3. Click **"Generate Forecast"**
4. View results in three tabs:
   - **Risk Assessment**: Overall risk level and drivers
   - **Environment Metrics**: Detailed indicators
   - **Strategic Advisories**: Recommended actions

---

## 🎨 Features

### Frontend (TypeScript + React)
- ✅ **Professional UI** with Tailwind CSS
- ✅ **Tabbed Interface** for organized data presentation
- ✅ **Real-time Predictions** via backend API
- ✅ **Fallback Mode** with mock data if backend unavailable
- ✅ **Responsive Design** for all screen sizes

### Backend (Python + FastAPI)
- ✅ **ML Model**: Random Forest classifier (~85-90% accuracy)
- ✅ **REST API**: `/predict` endpoint with JSON I/O
- ✅ **CORS Enabled**: For frontend integration
- ✅ **Auto Documentation**: Swagger UI at `/docs`

### Data & ML
- ✅ **8 Input Features**: Rainfall, temperature, groundwater, population, urbanization
- ✅ **Synthetic Dataset**: 1,440 records (8 zones × 180 months)
- ✅ **Government-based Ranges**: Realistic data from IMD, CGWB, Census

---

## 📊 API Documentation

### Endpoint: `POST /predict`

**Request:**
```json
{
  "zone": "Mahadevapura",
  "month": 6,
  "year": 2026,
  "rainfall_mm": 120.5,
  "rainfall_deviation_pct": -15.0,
  "avg_temperature_c": 28.5,
  "rainy_days": 8,
  "groundwater_depth_m": 25.0,
  "groundwater_trend_m": -0.5,
  "population_density": 15000,
  "builtup_area_pct": 65.0
}
```

**Response:**
```json
{
  "zone": "Mahadevapura",
  "risk": "High",
  "confidence": 0.82
}
```

---

## 🧠 Machine Learning Model

### Model Details
- **Algorithm**: Random Forest Classifier
- **Trees**: 100 estimators
- **Training Data**: 80% (1,152 records)
- **Test Data**: 20% (288 records)
- **Accuracy**: ~85-90%

### Input Features (8)
1. `Rainfall_mm` - Monthly rainfall
2. `Rainfall_Deviation_pct` - Deviation from normal
3. `Avg_Temperature_C` - Average temperature
4. `Rainy_Days` - Number of rainy days
5. `Groundwater_Depth_m` - Depth to groundwater
6. `Groundwater_Trend_m` - Seasonal change
7. `Population_Density` - Persons per km²
8. `Builtup_Area_pct` - Urban built-up area

### Output
- **Risk Level**: High / Moderate / Low
- **Confidence Score**: 0-1 probability
- **Explanation**: Detailed analysis
- **Advisories**: Strategic recommendations

---

## 🔧 Development

### Backend Development

```bash
cd backend

# Train model
python model_training.py

# Start dev server
uvicorn main:app --reload --port 8000

# Test API
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d @test_payload.json
```

### Frontend Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🎓 For College Students / Viva

### Key Points to Explain

1. **Problem Statement**
   - Predicting water shortage for Bengaluru BBMP zones
   - Using ML with government-based indicators
   - Forecast period: 2026-2030

2. **Technology Stack**
   - **Frontend**: TypeScript, React, Vite, Tailwind CSS
   - **Backend**: Python, FastAPI, scikit-learn
   - **ML**: Random Forest (interpretable, accurate)

3. **System Architecture**
   - Frontend calls backend REST API
   - Backend loads ML model and makes predictions
   - Results displayed in professional dashboard

4. **Data Sources**
   - IMD: Rainfall, temperature
   - CGWB: Groundwater levels
   - Census/BBMP: Population density
   - NRSC/ISRO: Urban built-up area

5. **Unique Features**
   - Future forecasting (2026-2030)
   - Tabbed interface for organized data
   - Automatic fallback to mock data
   - Strategic advisory recommendations

---

## ⚠️ Academic Constraints

This project is for **academic demonstration** only:

- ✅ Uses synthetic data (not real government data)
- ✅ Simplified ML model (no hyperparameter tuning)
- ✅ Not for production deployment
- ✅ Focus on learning and demonstration

---

## 🐛 Troubleshooting

### Backend Issues

**Port 8000 in use:**
```bash
uvicorn main:app --reload --port 8001
# Update API_URL in src/services/backendService.ts
```

**Model not found:**
```bash
cd backend
python model_training.py
```

### Frontend Issues

**Dependencies not installed:**
```bash
npm install
```

**Backend connection failed:**
- Check backend is running on http://localhost:8000
- Frontend will automatically use mock data as fallback

**TypeScript errors:**
```bash
npm install --save-dev @types/react @types/react-dom
```

---

## 📈 Future Enhancements

- [ ] Add historical data visualization charts
- [ ] Implement user authentication
- [ ] Deploy to cloud (Vercel + Railway)
- [ ] Add more ML models for comparison
- [ ] Integrate real government APIs
- [ ] Mobile app version

---

## 📝 License

Academic project for educational purposes.

---

## 👥 Credits

- **Frontend Design**: Professional TypeScript/React dashboard
- **Backend**: FastAPI with Random Forest ML model
- **Data**: Synthetic data based on government source ranges

---

**Made for College Students • 2026**

For questions, refer to inline code comments designed for viva preparation!
