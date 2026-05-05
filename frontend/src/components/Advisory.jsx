import React from 'react';

/**
 * Advisory Component - Enhanced Premium Design
 * Provides recommendations based on water shortage risk level
 */
const Advisory = ({ riskLevel }) => {
    const advisories = {
        High: [
            'Promote water conservation measures among residents',
            'Plan tanker deployment for affected areas',
            'Monitor groundwater extraction closely',
            'Implement water rationing if necessary',
            'Increase public awareness campaigns'
        ],
        Low: [
            'Continue regular water quality monitoring',
            'Maintain existing water infrastructure',
            'Encourage sustainable water usage practices',
            'Monitor rainfall patterns regularly',
            'Plan for future water demand'
        ]
    };

    const currentAdvisories = advisories[riskLevel] || advisories.Low;
    const isHighRisk = riskLevel === 'High';

    return (
        <div className="glass-effect rounded-2xl shadow-2xl p-8 card-hover animate-slide-up">
            <div className="flex items-center gap-3 mb-6">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isHighRisk
                        ? 'bg-gradient-to-br from-amber-500 to-orange-600'
                        : 'bg-gradient-to-br from-emerald-500 to-green-600'
                    }`}>
                    <span className="text-2xl">{isHighRisk ? '⚡' : '🛡️'}</span>
                </div>
                <h2 className={`text-2xl font-bold font-poppins ${isHighRisk
                        ? 'bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent'
                        : 'bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent'
                    }`}>
                    Advisory & Recommendations
                </h2>
            </div>

            {/* Alert Banner */}
            <div className={`rounded-xl p-6 mb-6 border-2 relative overflow-hidden ${isHighRisk
                    ? 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200'
                    : 'bg-gradient-to-r from-emerald-50 to-green-50 border-emerald-200'
                }`}>
                <div className="absolute top-0 right-0 w-24 h-24 opacity-10">
                    <div className={`w-full h-full rounded-full ${isHighRisk ? 'bg-orange-500' : 'bg-green-500'
                        } blur-2xl`}></div>
                </div>

                <div className="relative flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${isHighRisk
                            ? 'bg-gradient-to-br from-amber-400 to-orange-500'
                            : 'bg-gradient-to-br from-emerald-400 to-green-500'
                        }`}>
                        <span className="text-2xl">{isHighRisk ? '⚠️' : '✅'}</span>
                    </div>

                    <div>
                        <p className={`font-bold font-poppins text-lg mb-2 ${isHighRisk ? 'text-amber-800' : 'text-emerald-800'
                            }`}>
                            {isHighRisk ? 'High Risk Advisory' : 'Low Risk Advisory'}
                        </p>
                        <p className="text-sm font-medium font-inter text-gray-700 leading-relaxed">
                            {isHighRisk
                                ? 'Immediate action recommended to mitigate water shortage risk. Follow the recommendations below to ensure water security.'
                                : 'Current water situation is stable. Continue monitoring and maintain sustainable practices for long-term water security.'}
                        </p>
                    </div>
                </div>
            </div>

            {/* Recommendations List */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                    <div className="h-1 w-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
                    <p className="font-bold font-poppins text-gray-800 uppercase tracking-wide text-sm">
                        Recommended Actions
                    </p>
                </div>

                <div className="space-y-3">
                    {currentAdvisories.map((advisory, index) => (
                        <div
                            key={index}
                            className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-200 group"
                        >
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 font-bold font-space text-white ${isHighRisk
                                    ? 'bg-gradient-to-br from-amber-500 to-orange-600'
                                    : 'bg-gradient-to-br from-emerald-500 to-green-600'
                                }`}>
                                {index + 1}
                            </div>
                            <p className="text-sm font-medium font-inter text-gray-700 leading-relaxed pt-1 group-hover:text-gray-900 transition-colors">
                                {advisory}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Advisory;
