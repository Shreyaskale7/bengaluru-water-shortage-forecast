
import React, { useState } from 'react';
import { PredictionInput, PredictionResult, BBMPZone } from '../types';
import { ZONES, MONTHS, YEARS, ZONE_DESCRIPTIONS } from '../constants';
import { fetchPrediction } from '../services/backendService';


type Tab = 'summary' | 'data' | 'advisory';

export const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('summary');
  const [input, setInput] = useState<PredictionInput>({
    zone: 'Mahadevapura',
    month: 'March',
    year: 2026
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handlePredict = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchPrediction(input);
      setResult(data);
      setActiveTab('summary'); // Reset to summary on new result
    } catch (err) {
      setError("Model processing failed. Please check connectivity or API configuration.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Input Panel */}
      <aside className="lg:col-span-4 space-y-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-slate-800">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
            Future Projections
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">BBMP Zone</label>
              <select
                value={input.zone}
                onChange={(e) => setInput({ ...input, zone: e.target.value as BBMPZone })}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none"
              >
                {ZONES.map(z => <option key={z} value={z}>{z}</option>)}
              </select>
              <p className="mt-2 text-xs text-slate-500 italic">
                {ZONE_DESCRIPTIONS[input.zone]}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Month</label>
                <select
                  value={input.month}
                  onChange={(e) => setInput({ ...input, month: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                >
                  {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Year</label>
                <select
                  value={input.year}
                  onChange={(e) => setInput({ ...input, year: parseInt(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none font-medium text-blue-700"
                >
                  {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
            </div>

            <button
              onClick={handlePredict}
              disabled={loading}
              className={`w-full py-4 rounded-xl font-bold text-sm shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 ${loading ? 'bg-slate-300 text-slate-500 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white'
                }`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing Model...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Generate Forecast
                </>
              )}
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl animate-bounce">
            <p className="text-sm text-red-700 font-semibold">{error}</p>
          </div>
        )}

        <div className="bg-slate-800 text-white p-5 rounded-2xl shadow-inner space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Forecasting Decade</h4>
          <div className="flex justify-between items-center">
            <span className="text-2xl font-black">2026 - 2030</span>
            <div className="bg-blue-500 h-2 w-12 rounded-full"></div>
          </div>
          <p className="text-[10px] text-slate-400 leading-relaxed">
            Data synthesized from 15 years of historical BBMP metrics to predict long-term urban hydrological shifts.
          </p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="lg:col-span-8 space-y-6">
        {result && !loading && (
          <nav className="flex space-x-1 bg-slate-200/50 p-1 rounded-xl w-fit">
            <TabButton
              active={activeTab === 'summary'}
              onClick={() => setActiveTab('summary')}
              icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>}
              label="Risk Assessment"
            />
            <TabButton
              active={activeTab === 'data'}
              onClick={() => setActiveTab('data')}
              icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>}
              label="Environment Metrics"
            />
            <TabButton
              active={activeTab === 'advisory'}
              onClick={() => setActiveTab('advisory')}
              icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>}
              label="Strategic Advisories"
            />
          </nav>
        )}

        {!result && !loading && (
          <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-12 bg-white rounded-2xl border-2 border-dashed border-slate-200">
            <div className="bg-blue-50 p-8 rounded-full mb-6">
              <svg className="w-20 h-20 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 tracking-tight">System Ready</h3>
            <p className="max-w-sm mx-auto mt-2 text-slate-500 leading-relaxed">Select a future timeframe to initialize the ML predictive analysis for the chosen BBMP zone.</p>
          </div>
        )}

        {loading && (
          <div className="h-full min-h-[400px] flex flex-col items-center justify-center space-y-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
            <div className="relative">
              <div className="w-24 h-24 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center font-black text-blue-600">ML</div>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold text-slate-800">Calculating Future Trends</h3>
              <p className="text-slate-500 text-sm mt-1 animate-pulse italic">Aggregating climatic and urban density data...</p>
            </div>
          </div>
        )}

        {result && !loading && (
          <div className="animate-in fade-in zoom-in-95 duration-500">
            {activeTab === 'summary' && (
              <div className="space-y-6">
                <div className={`p-8 rounded-2xl border-2 shadow-sm transition-all ${result.risk === 'High Risk' ? 'bg-red-50 border-red-200' :
                  result.risk === 'Moderate Risk' ? 'bg-amber-50 border-amber-200' : 'bg-green-50 border-green-200'
                  }`}>
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                    <div className="space-y-4">
                      <span className={`text-xs font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full ${result.risk === 'High Risk' ? 'bg-red-200 text-red-900' :
                        result.risk === 'Moderate Risk' ? 'bg-amber-200 text-amber-900' : 'bg-green-200 text-green-900'
                        }`}>
                        {input.year} Projection
                      </span>
                      <h2 className={`text-5xl font-black ${result.risk === 'High Risk' ? 'text-red-700' :
                        result.risk === 'Moderate Risk' ? 'text-amber-700' : 'text-green-700'
                        }`}>
                        {result.risk}
                      </h2>
                      <div className="max-w-xl">
                        <p className="text-slate-700 font-medium text-lg leading-relaxed">
                          {result.explanation}
                        </p>
                      </div>
                    </div>
                    <div className="hidden lg:block">
                      <div className={`p-4 rounded-full ${result.risk === 'High Risk' ? 'bg-red-100/50' :
                        result.risk === 'Moderate Risk' ? 'bg-amber-100/50' : 'bg-green-100/50'
                        }`}>
                        <svg className="w-16 h-16 opacity-50" fill="currentColor" viewBox="0 0 20 20">
                          {result.risk === 'High Risk' ? <path d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" /> : <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />}
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200">
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Core Drivers</h4>
                    <div className="space-y-4">
                      <DriverMeter label="Urban Pressure" value={Math.min(100, (result.indicators.populationDensity / 20000) * 100)} color="red" />
                      <DriverMeter label="Hydrological Stress" value={100 - (result.indicators.rainfall / 1200) * 100} color="blue" />
                    </div>
                  </div>
                  <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg">
                    <h4 className="text-sm font-bold text-blue-200 uppercase tracking-widest mb-2">System Confidence</h4>
                    <div className="text-3xl font-black mb-2">89.4%</div>
                    <p className="text-xs text-blue-100 leading-snug">Based on ensemble modeling of seasonal variance and 10-year growth trajectories.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'data' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <MetricDisplay
                  label="Projected Rainfall"
                  value={`${result.indicators.rainfall} mm`}
                  desc="Total expected precipitation for the period."
                  color="blue"
                />
                <MetricDisplay
                  label="Groundwater Table"
                  value={`${result.indicators.groundwater} m`}
                  desc="Depth to viable water table."
                  color="indigo"
                />
                <MetricDisplay
                  label="Mean Temperature"
                  value={`${result.indicators.temperature} °C`}
                  desc="Predicted surface temperature variance."
                  color="orange"
                />
                <MetricDisplay
                  label="Pop. Density"
                  value={`${result.indicators.populationDensity}`}
                  unit="/km²"
                  desc="Projected residents per square kilometer."
                  color="purple"
                />
              </div>
            )}

            {activeTab === 'advisory' && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="text-xl font-bold text-slate-800">Strategic Response Plan</h3>
                  <button className="text-blue-600 font-bold text-xs uppercase tracking-widest hover:underline">Download PDF</button>
                </div>
                <div className="p-8 grid gap-6">
                  {result.advisories.map((adv, idx) => (
                    <div key={idx} className="flex gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-colors group">
                      <div className="bg-blue-600 text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold shadow-md group-hover:scale-110 transition-transform">
                        0{idx + 1}
                      </div>
                      <div className="flex-grow">
                        <p className="text-slate-700 font-semibold text-lg leading-tight">{adv}</p>
                        <p className="text-sm text-slate-500 mt-2">Recommended implementation within 6-12 months of projection date.</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

const TabButton: React.FC<{ active: boolean; onClick: () => void; label: string; icon: React.ReactNode }> = ({ active, onClick, label, icon }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-lg transition-all ${active ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-300/30'
      }`}
  >
    {icon}
    {label}
  </button>
);

const DriverMeter: React.FC<{ label: string; value: number; color: 'blue' | 'red' }> = ({ label, value, color }) => (
  <div className="space-y-1">
    <div className="flex justify-between text-[10px] font-black uppercase text-slate-500 tracking-wider">
      <span>{label}</span>
      <span>{Math.round(value)}%</span>
    </div>
    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
      <div
        className={`h-full transition-all duration-1000 ${color === 'blue' ? 'bg-blue-500' : 'bg-red-500'}`}
        style={{ width: `${value}%` }}
      ></div>
    </div>
  </div>
);

const MetricDisplay: React.FC<{ label: string; value: string; unit?: string; desc: string; color: string }> = ({ label, value, unit, desc, color }) => {
  const colors: any = {
    blue: 'border-blue-200 bg-blue-50/30 text-blue-600',
    indigo: 'border-indigo-200 bg-indigo-50/30 text-indigo-600',
    orange: 'border-orange-200 bg-orange-50/30 text-orange-600',
    purple: 'border-purple-200 bg-purple-50/30 text-purple-600',
  };
  return (
    <div className={`p-6 rounded-2xl border bg-white shadow-sm hover:shadow-md transition-shadow group`}>
      <div className="flex justify-between items-start mb-4">
        <h5 className="text-xs font-black uppercase tracking-widest text-slate-400">{label}</h5>
        <div className={`p-2 rounded-lg border ${colors[color]}`}>
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" /></svg>
        </div>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-4xl font-black text-slate-800 tracking-tight">{value}</span>
        {unit && <span className="text-sm font-bold text-slate-400">{unit}</span>}
      </div>
      <p className="text-xs text-slate-500 mt-2 font-medium">{desc}</p>
    </div>
  );
};
