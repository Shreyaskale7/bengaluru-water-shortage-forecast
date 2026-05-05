
import { PredictionInput, PredictionResult } from "../types";

const API_URL = "http://localhost:8000";

// Helper function to convert month name to number
const monthToNumber = (month: string): number => {
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return months.indexOf(month) + 1;
};

// Helper function to generate realistic dummy data for fallback
const generateDummyData = (month: number) => {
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

// Generate advisories based on risk level
const generateAdvisories = (risk: string): string[] => {
    if (risk === 'High Risk') {
        return [
            'Implement immediate water conservation measures across residential and commercial sectors',
            'Deploy emergency water tankers to critical shortage zones',
            'Enforce strict groundwater extraction monitoring and limits',
            'Launch public awareness campaigns on water-saving practices'
        ];
    } else if (risk === 'Moderate Risk') {
        return [
            'Monitor rainfall patterns and groundwater levels closely',
            'Prepare contingency plans for potential water shortages',
            'Encourage voluntary water conservation in the community',
            'Maintain and upgrade existing water infrastructure'
        ];
    } else {
        return [
            'Continue regular water quality and quantity monitoring',
            'Maintain existing water infrastructure and distribution systems',
            'Promote sustainable water usage practices for long-term security',
            'Plan for future water demand based on population growth projections'
        ];
    }
};

// Generate explanation based on indicators and risk
const generateExplanation = (risk: string, zone: string, month: string, year: number, indicators: any): string => {
    const riskDescriptions = {
        'High Risk': `Based on predictive modeling for ${zone} in ${month} ${year}, significant water stress is anticipated. Low rainfall projections (${indicators.rainfall.toFixed(0)}mm), combined with high population density (${indicators.populationDensity.toLocaleString()}/km²) and elevated groundwater depth (${indicators.groundwater.toFixed(1)}m), indicate critical shortage conditions requiring immediate intervention.`,
        'Moderate Risk': `Analysis for ${zone} in ${month} ${year} suggests moderate water stress levels. While rainfall is expected to be ${indicators.rainfall.toFixed(0)}mm, the combination of urban density (${indicators.populationDensity.toLocaleString()}/km²) and groundwater levels (${indicators.groundwater.toFixed(1)}m) warrants careful monitoring and preparedness measures.`,
        'Low Risk': `Forecasting for ${zone} in ${month} ${year} indicates stable water availability. Projected rainfall of ${indicators.rainfall.toFixed(0)}mm, manageable population density (${indicators.populationDensity.toLocaleString()}/km²), and sustainable groundwater depth (${indicators.groundwater.toFixed(1)}m) suggest adequate water resources with proper management.`
    };

    return riskDescriptions[risk as keyof typeof riskDescriptions] || riskDescriptions['Low Risk'];
};

export const fetchPrediction = async (input: PredictionInput): Promise<PredictionResult> => {
    try {
        const monthNumber = monthToNumber(input.month);
        const dummyData = generateDummyData(monthNumber);

        // Prepare payload for backend API
        const payload = {
            zone: input.zone,
            month: monthNumber,
            year: input.year,
            ...dummyData
        };

        // Try to call backend API
        const response = await fetch(`${API_URL}/predict`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            throw new Error('Backend API request failed');
        }

        const backendResult = await response.json();

        // Transform backend response to match frontend expectations
        const risk = backendResult.risk === 'High' ? 'High Risk' :
            backendResult.risk === 'Low' ? 'Low Risk' : 'Moderate Risk';

        const indicators = {
            rainfall: dummyData.rainfall_mm,
            groundwater: dummyData.groundwater_depth_m,
            temperature: dummyData.avg_temperature_c,
            populationDensity: dummyData.population_density
        };

        return {
            risk,
            explanation: generateExplanation(risk, input.zone, input.month, input.year, indicators),
            indicators,
            advisories: generateAdvisories(risk)
        };

    } catch (error) {
        console.warn('Backend API unavailable, using mock prediction:', error);

        // Fallback to mock prediction
        const monthNumber = monthToNumber(input.month);
        const dummyData = generateDummyData(monthNumber);

        // Simple risk calculation
        const riskScore =
            (dummyData.rainfall_mm < 80 ? 2 : 0) +
            (dummyData.groundwater_depth_m > 35 ? 2 : 0) +
            (dummyData.avg_temperature_c > 30 ? 1 : 0) +
            (dummyData.population_density > 15000 ? 1 : 0);

        const risk = riskScore >= 4 ? 'High Risk' :
            riskScore >= 2 ? 'Moderate Risk' : 'Low Risk';

        const indicators = {
            rainfall: dummyData.rainfall_mm,
            groundwater: dummyData.groundwater_depth_m,
            temperature: dummyData.avg_temperature_c,
            populationDensity: dummyData.population_density
        };

        return {
            risk,
            explanation: generateExplanation(risk, input.zone, input.month, input.year, indicators),
            indicators,
            advisories: generateAdvisories(risk)
        };
    }
};
