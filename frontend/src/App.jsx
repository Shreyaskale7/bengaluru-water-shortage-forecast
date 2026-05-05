import React, { useState } from 'react';
import InputSection from './components/InputSection';
import PredictionResult from './components/PredictionResult';
import IndicatorCards from './components/IndicatorCards';
import Advisory from './components/Advisory';

/**
 * Main App Component - Enhanced Premium Design
 * Water Shortage Forecasting Dashboard for Bengaluru
 */
function App() {
  // State for user inputs
  const [zone, setZone] = useState('Mahadevapura');
  const [month, setMonth] = useState(6);
  const [year, setYear] = useState(2026);

  // State for prediction results
  const [prediction, setPrediction] = useState(null);
  const [indicators, setIndicators] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // API endpoint (change this if backend is running on different port)
  const API_URL = 'http://localhost:8000';

  /**
   * Generate realistic dummy data based on month and zone
   * Used as fallback when backend is unavailable
   */
  const generateDummyData = () => {
    // Monsoon months have higher rainfall
    const isMonsoon = month >= 6 && month <= 9;

    return {
      rainfall_mm: isMonsoon ? 150 + Math.random() * 100 : 30 + Math.random() * 50,
      rainfall_deviation_pct: -20 + Math.random() * 40,
      avg_temperature_c: 24 + Math.random() * 8,
      rainy_days: isMonsoon ? 12 + Math.floor(Math.random() * 8) : Math.floor(Math.random() * 5),
      groundwater_depth_m: 20 + Math.random() * 20,
      groundwater_trend_m: isMonsoon ? 0.5 + Math.random() * 1.5 : -1.5 + Math.random() * 1.5,
      population_density: 10000 + Math.floor(Math.random() * 8000),
      builtup_area_pct: 50 + Math.random() * 30
    };
  };

  /**
   * Make prediction using backend API
   * Falls back to mock data if API is unavailable
   */
  const handlePredict = async () => {
    setLoading(true);
    setError(null);

    try {
      // Generate input data
      const inputData = generateDummyData();

      // Prepare request payload
      const payload = {
        zone,
        month,
        year,
        ...inputData
      };

      // Try to call backend API
      try {
        const response = await fetch(`${API_URL}/predict`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error('API request failed');
        }

        const result = await response.json();
        setPrediction(result);
        setIndicators(inputData);

      } catch (apiError) {
        // Fallback to mock prediction if API is unavailable
        console.warn('Backend API unavailable, using mock data:', apiError);

        // Simple mock prediction logic
        const riskScore =
          (inputData.rainfall_mm < 80 ? 2 : 0) +
          (inputData.groundwater_depth_m > 35 ? 2 : 0) +
          (inputData.avg_temperature_c > 30 ? 1 : 0);

        const mockPrediction = {
          zone,
          risk: riskScore >= 3 ? 'High' : 'Low',
          confidence: 0.75 + Math.random() * 0.2
        };

        setPrediction(mockPrediction);
        setIndicators(inputData);
        setError('Using mock data (backend unavailable)');
      }

    } catch (err) {
      setError('Prediction failed. Please try again.');
      console.error('Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Header */}
      <header className="relative glass-effect border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center gap-4 mb-3">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl">
              <span className="text-4xl">💧</span>
            </div>
            <div>
              <h1 className="text-4xl font-black font-poppins text-white drop-shadow-lg">
                Bengaluru Water Forecasting
              </h1>
              <p className="text-sm font-medium font-inter text-white/80 mt-1 tracking-wide">
                ML-Powered Decision Support System for BBMP Zones
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Error Message */}
        {error && (
          <div className="glass-effect border-2 border-yellow-300 rounded-xl p-4 animate-slide-up">
            <div className="flex items-center gap-3">
              <span className="text-2xl">⚠️</span>
              <p className="text-sm font-semibold font-inter text-gray-800">{error}</p>
            </div>
          </div>
        )}

        {/* Input Section */}
        <InputSection
          zone={zone}
          setZone={setZone}
          month={month}
          setMonth={setMonth}
          year={year}
          setYear={setYear}
          onPredict={handlePredict}
          loading={loading}
        />

        {/* Prediction Result */}
        <PredictionResult prediction={prediction} />

        {/* Indicator Cards */}
        {indicators && (
          <IndicatorCards indicators={indicators} />
        )}

        {/* Advisory Section */}
        {prediction && (
          <Advisory riskLevel={prediction.risk} />
        )}

        {/* Footer Info */}
        <div className="glass-effect rounded-2xl shadow-2xl p-8 card-hover">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-slate-500 to-gray-600 rounded-xl flex items-center justify-center">
              <span className="text-2xl">ℹ️</span>
            </div>
            <h3 className="text-2xl font-bold font-poppins bg-gradient-to-r from-slate-600 to-gray-600 bg-clip-text text-transparent">
              About This System
            </h3>
          </div>

          <p className="text-sm font-medium font-inter text-gray-700 mb-4 leading-relaxed">
            This system uses <span className="font-bold text-blue-600">machine learning</span> to predict water shortage risk based on multiple data sources:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
              <span className="text-2xl">🌧️</span>
              <div>
                <p className="font-bold font-inter text-sm text-gray-800">Rainfall Patterns</p>
                <p className="text-xs text-gray-600">IMD (India Meteorological Department)</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl border border-cyan-200">
              <span className="text-2xl">💧</span>
              <div>
                <p className="font-bold font-inter text-sm text-gray-800">Groundwater Levels</p>
                <p className="text-xs text-gray-600">CGWB (Central Ground Water Board)</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-200">
              <span className="text-2xl">🌡️</span>
              <div>
                <p className="font-bold font-inter text-sm text-gray-800">Temperature Trends</p>
                <p className="text-xs text-gray-600">IMD (India Meteorological Department)</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200">
              <span className="text-2xl">👥</span>
              <div>
                <p className="font-bold font-inter text-sm text-gray-800">Population & Urbanization</p>
                <p className="text-xs text-gray-600">Census, BBMP, NRSC/ISRO</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <span className="text-xl">⚠️</span>
              <p className="text-xs font-semibold font-inter text-amber-800">
                Academic demonstration project. Not for production use. Predictions are based on synthetic data for educational purposes.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative mt-12 pb-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm font-medium font-inter text-white/80">
            Made with ❤️ for College Students • 2026
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
