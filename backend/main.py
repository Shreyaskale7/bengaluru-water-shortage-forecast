"""
FastAPI Backend for Water Shortage Prediction
Provides REST API endpoint for ML model predictions
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import numpy as np
from typing import Dict

# Initialize FastAPI app
app = FastAPI(
    title="Bengaluru Water Shortage Prediction API",
    description="ML-based API for predicting water shortage risk in BBMP zones",
    version="1.0.0"
)

# Add CORS middleware to allow frontend requests
# This is necessary for React frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the trained ML model and feature columns
try:
    model = joblib.load('model.pkl')
    feature_columns = joblib.load('feature_columns.pkl')
    print("✅ Model loaded successfully!")
except Exception as e:
    print(f"❌ Error loading model: {e}")
    model = None
    feature_columns = None

# Define input data structure using Pydantic
class PredictionInput(BaseModel):
    """
    Input schema for prediction request
    All features required for water shortage prediction
    """
    zone: str
    month: int
    year: int
    rainfall_mm: float
    rainfall_deviation_pct: float
    avg_temperature_c: float
    rainy_days: int
    groundwater_depth_m: float
    groundwater_trend_m: float
    population_density: int
    builtup_area_pct: float
    
    class Config:
        schema_extra = {
            "example": {
                "zone": "Mahadevapura",
                "month": 6,
                "year": 2024,
                "rainfall_mm": 120.5,
                "rainfall_deviation_pct": -15.0,
                "avg_temperature_c": 28.5,
                "rainy_days": 8,
                "groundwater_depth_m": 25.0,
                "groundwater_trend_m": -0.5,
                "population_density": 15000,
                "builtup_area_pct": 65.0
            }
        }

# Define output data structure
class PredictionOutput(BaseModel):
    """
    Output schema for prediction response
    """
    zone: str
    risk: str  # "High" or "Low"
    confidence: float  # Probability score (0-1)

@app.get("/")
def read_root():
    """
    Root endpoint - API health check
    """
    return {
        "message": "Bengaluru Water Shortage Prediction API",
        "status": "active",
        "model_loaded": model is not None
    }

@app.post("/predict", response_model=PredictionOutput)
def predict_water_shortage(data: PredictionInput) -> Dict:
    """
    Predict water shortage risk for a given zone and time period
    
    Args:
        data: PredictionInput containing all required features
        
    Returns:
        PredictionOutput with risk level and confidence score
    """
    
    # Check if model is loaded
    if model is None:
        raise HTTPException(
            status_code=500, 
            detail="Model not loaded. Please ensure model.pkl exists."
        )
    
    try:
        # Prepare input features in the correct order
        # Must match the order used during training
        features = np.array([[
            data.rainfall_mm,
            data.rainfall_deviation_pct,
            data.avg_temperature_c,
            data.rainy_days,
            data.groundwater_depth_m,
            data.groundwater_trend_m,
            data.population_density,
            data.builtup_area_pct
        ]])
        
        # Make prediction
        # predict() returns class (0 or 1)
        # predict_proba() returns probability for each class
        prediction = model.predict(features)[0]
        probabilities = model.predict_proba(features)[0]
        
        # Get confidence score (probability of predicted class)
        confidence = float(probabilities[prediction])
        
        # Convert prediction to risk level
        risk_level = "High" if prediction == 1 else "Low"
        
        # Prepare response
        response = {
            "zone": data.zone,
            "risk": risk_level,
            "confidence": round(confidence, 2)
        }
        
        print(f"✅ Prediction: {data.zone} - {risk_level} (confidence: {confidence:.2f})")
        
        return response
        
    except Exception as e:
        print(f"❌ Prediction error: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(e)}"
        )

@app.get("/health")
def health_check():
    """
    Health check endpoint for monitoring
    """
    return {
        "status": "healthy",
        "model_loaded": model is not None,
        "features": feature_columns if feature_columns else []
    }

# Run the app
if __name__ == "__main__":
    import uvicorn
    print("🚀 Starting FastAPI server...")
    print("📍 API will be available at: http://localhost:8000")
    print("📚 API documentation at: http://localhost:8000/docs")
    uvicorn.run(app, host="0.0.0.0", port=8000)
