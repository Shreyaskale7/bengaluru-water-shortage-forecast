import React from 'react';

/**
 * InputSection Component - Enhanced Premium Design
 * Provides dropdowns for Zone, Month, and Year selection
 */
const InputSection = ({ zone, setZone, month, setMonth, year, setYear, onPredict, loading }) => {
    // BBMP Zones in Bengaluru
    const zones = [
        'East',
        'South',
        'West',
        'Mahadevapura',
        'Bommanahalli',
        'Yelahanka',
        'RR Nagar',
        'Dasarahalli'
    ];

    // Months
    const months = [
        { value: 1, label: 'January' },
        { value: 2, label: 'February' },
        { value: 3, label: 'March' },
        { value: 4, label: 'April' },
        { value: 5, label: 'May' },
        { value: 6, label: 'June' },
        { value: 7, label: 'July' },
        { value: 8, label: 'August' },
        { value: 9, label: 'September' },
        { value: 10, label: 'October' },
        { value: 11, label: 'November' },
        { value: 12, label: 'December' }
    ];

    // Years (2026-2030)
    const years = Array.from({ length: 5 }, (_, i) => 2026 + i);

    return (
        <div className="glass-effect rounded-2xl shadow-2xl p-8 card-hover animate-slide-up">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">⚙️</span>
                </div>
                <h2 className="text-2xl font-bold font-poppins bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Configure Parameters
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Zone Dropdown */}
                <div className="space-y-2">
                    <label className="block text-sm font-semibold font-inter text-gray-700 uppercase tracking-wide">
                        🏙️ BBMP Zone
                    </label>
                    <select
                        value={zone}
                        onChange={(e) => setZone(e.target.value)}
                        className="w-full px-5 py-3.5 bg-white border-2 border-gray-200 rounded-xl font-medium text-gray-800 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 cursor-pointer hover:border-blue-300"
                    >
                        {zones.map((z) => (
                            <option key={z} value={z}>{z}</option>
                        ))}
                    </select>
                </div>

                {/* Month Dropdown */}
                <div className="space-y-2">
                    <label className="block text-sm font-semibold font-inter text-gray-700 uppercase tracking-wide">
                        📅 Month
                    </label>
                    <select
                        value={month}
                        onChange={(e) => setMonth(parseInt(e.target.value))}
                        className="w-full px-5 py-3.5 bg-white border-2 border-gray-200 rounded-xl font-medium text-gray-800 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 cursor-pointer hover:border-blue-300"
                    >
                        {months.map((m) => (
                            <option key={m.value} value={m.value}>{m.label}</option>
                        ))}
                    </select>
                </div>

                {/* Year Dropdown */}
                <div className="space-y-2">
                    <label className="block text-sm font-semibold font-inter text-gray-700 uppercase tracking-wide">
                        🗓️ Year
                    </label>
                    <select
                        value={year}
                        onChange={(e) => setYear(parseInt(e.target.value))}
                        className="w-full px-5 py-3.5 bg-white border-2 border-gray-200 rounded-xl font-medium text-gray-800 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 cursor-pointer hover:border-blue-300"
                    >
                        {years.map((y) => (
                            <option key={y} value={y}>{y}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Predict Button */}
            <button
                onClick={onPredict}
                disabled={loading}
                className={`w-full py-4 px-8 rounded-xl font-bold font-poppins text-lg text-white transition-all duration-300 transform ${loading
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98]'
                    }`}
            >
                {loading ? (
                    <span className="flex items-center justify-center gap-3">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Analyzing Data...
                    </span>
                ) : (
                    '🔮 Predict Water Shortage'
                )}
            </button>
        </div>
    );
};

export default InputSection;
