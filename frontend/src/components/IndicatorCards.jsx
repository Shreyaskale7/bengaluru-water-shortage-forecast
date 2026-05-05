import React from 'react';

/**
 * IndicatorCards Component - Enhanced Premium Design
 * Displays key water-related indicators in card format
 */
const IndicatorCards = ({ indicators }) => {
    const cards = [
        {
            title: 'Rainfall',
            value: `${indicators.rainfall_mm.toFixed(1)}`,
            unit: 'mm',
            icon: '🌧️',
            gradient: 'from-blue-500 to-cyan-600',
            bgGradient: 'from-blue-50 to-cyan-50',
            borderColor: 'border-blue-200'
        },
        {
            title: 'Groundwater',
            value: `${indicators.groundwater_depth_m.toFixed(1)}`,
            unit: 'm depth',
            icon: '💧',
            gradient: 'from-cyan-500 to-teal-600',
            bgGradient: 'from-cyan-50 to-teal-50',
            borderColor: 'border-cyan-200'
        },
        {
            title: 'Temperature',
            value: `${indicators.avg_temperature_c.toFixed(1)}`,
            unit: '°C',
            icon: '🌡️',
            gradient: 'from-orange-500 to-red-600',
            bgGradient: 'from-orange-50 to-red-50',
            borderColor: 'border-orange-200'
        },
        {
            title: 'Population',
            value: `${(indicators.population_density / 1000).toFixed(1)}K`,
            unit: 'per km²',
            icon: '👥',
            gradient: 'from-purple-500 to-pink-600',
            bgGradient: 'from-purple-50 to-pink-50',
            borderColor: 'border-purple-200'
        }
    ];

    return (
        <div className="glass-effect rounded-2xl shadow-2xl p-8 card-hover animate-slide-up">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">📈</span>
                </div>
                <h2 className="text-2xl font-bold font-poppins bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Key Indicators
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((card, index) => (
                    <div
                        key={index}
                        className={`relative rounded-2xl border-2 p-6 bg-gradient-to-br ${card.bgGradient} ${card.borderColor} card-hover overflow-hidden group`}
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        {/* Background decoration */}
                        <div className="absolute top-0 right-0 w-20 h-20 opacity-20 group-hover:opacity-30 transition-opacity">
                            <div className={`w-full h-full rounded-full bg-gradient-to-br ${card.gradient} blur-2xl`}></div>
                        </div>

                        <div className="relative">
                            {/* Icon */}
                            <div className={`w-14 h-14 mb-4 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shadow-lg`}>
                                <span className="text-3xl">{card.icon}</span>
                            </div>

                            {/* Title */}
                            <p className="text-sm font-bold font-inter text-gray-600 uppercase tracking-wide mb-3">
                                {card.title}
                            </p>

                            {/* Value */}
                            <div className="flex items-baseline gap-1">
                                <p className={`text-4xl font-black font-space bg-gradient-to-r ${card.gradient} bg-clip-text text-transparent`}>
                                    {card.value}
                                </p>
                                <span className="text-sm font-semibold text-gray-500">
                                    {card.unit}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default IndicatorCards;
