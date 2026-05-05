import React from 'react';

/**
 * PredictionResult Component - Enhanced Premium Design
 * Displays the water shortage risk prediction with color coding
 */
const PredictionResult = ({ prediction }) => {
    if (!prediction) {
        return (
            <div className="glass-effect rounded-2xl shadow-2xl p-8 card-hover animate-slide-up">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                        <span className="text-2xl">📊</span>
                    </div>
                    <h2 className="text-2xl font-bold font-poppins bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                        Prediction Result
                    </h2>
                </div>
                <div className="text-center py-12">
                    <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                        <span className="text-4xl">🎯</span>
                    </div>
                    <p className="text-gray-500 font-medium font-inter">
                        Select parameters and click "Predict Water Shortage" to see results
                    </p>
                </div>
            </div>
        );
    }

    const isHighRisk = prediction.risk === 'High';

    return (
        <div className="glass-effect rounded-2xl shadow-2xl p-8 card-hover animate-slide-up">
            <div className="flex items-center gap-3 mb-6">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isHighRisk
                        ? 'bg-gradient-to-br from-red-500 to-rose-600'
                        : 'bg-gradient-to-br from-green-500 to-emerald-600'
                    }`}>
                    <span className="text-2xl">{isHighRisk ? '⚠️' : '✅'}</span>
                </div>
                <h2 className={`text-2xl font-bold font-poppins ${isHighRisk
                        ? 'bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent'
                        : 'bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent'
                    }`}>
                    Prediction Result
                </h2>
            </div>

            {/* Risk Level Display */}
            <div className={`rounded-2xl p-8 mb-6 border-2 relative overflow-hidden ${isHighRisk
                    ? 'bg-gradient-to-br from-red-50 to-rose-50 border-red-200'
                    : 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200'
                }`}>
                <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                    <div className={`w-full h-full rounded-full ${isHighRisk ? 'bg-red-500' : 'bg-green-500'
                        } blur-3xl`}></div>
                </div>

                <div className="relative grid grid-cols-2 gap-6">
                    <div>
                        <p className="text-sm font-bold font-inter text-gray-600 uppercase tracking-wider mb-2">
                            Water Shortage Risk
                        </p>
                        <div className="flex items-baseline gap-2">
                            <p className={`text-5xl font-black font-space ${isHighRisk ? 'text-red-600' : 'text-green-600'
                                }`}>
                                {prediction.risk}
                            </p>
                            <span className={`text-2xl font-bold ${isHighRisk ? 'text-red-500' : 'text-green-500'
                                }`}>
                                Risk
                            </span>
                        </div>
                    </div>

                    <div className="text-right">
                        <p className="text-sm font-bold font-inter text-gray-600 uppercase tracking-wider mb-2">
                            Confidence Score
                        </p>
                        <div className="flex items-baseline justify-end gap-2">
                            <p className="text-5xl font-black font-space text-gray-800">
                                {(prediction.confidence * 100).toFixed(0)}
                            </p>
                            <span className="text-2xl font-bold text-gray-600">%</span>
                        </div>
                        <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full transition-all duration-1000 ${isHighRisk ? 'bg-gradient-to-r from-red-500 to-rose-600' : 'bg-gradient-to-r from-green-500 to-emerald-600'
                                    }`}
                                style={{ width: `${prediction.confidence * 100}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Zone Information */}
            <div className="bg-gradient-to-r from-gray-50 to-slate-50 rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-xl">📍</span>
                    <p className="text-sm font-bold font-inter text-gray-700 uppercase tracking-wide">
                        Zone Information
                    </p>
                </div>
                <p className="text-lg font-semibold font-poppins text-gray-800 mb-3">
                    {prediction.zone}
                </p>
                <p className="text-sm text-gray-600 font-inter leading-relaxed">
                    Prediction based on <span className="font-semibold">rainfall patterns</span>, <span className="font-semibold">groundwater levels</span>, <span className="font-semibold">temperature trends</span>, <span className="font-semibold">population density</span>, and <span className="font-semibold">urbanization metrics</span>.
                </p>
            </div>
        </div>
    );
};

export default PredictionResult;
