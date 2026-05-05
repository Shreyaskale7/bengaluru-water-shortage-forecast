
export type BBMPZone = 
  | 'East' 
  | 'South' 
  | 'West' 
  | 'Mahadevapura' 
  | 'Bommanahalli' 
  | 'Yelahanka' 
  | 'RR Nagar' 
  | 'Dasarahalli';

export type RiskLevel = 'High Risk' | 'Low Risk' | 'Moderate Risk';

export interface PredictionResult {
  risk: RiskLevel;
  explanation: string;
  indicators: {
    rainfall: number;
    groundwater: number;
    temperature: number;
    populationDensity: number;
  };
  advisories: string[];
}

export interface PredictionInput {
  zone: BBMPZone;
  month: string;
  year: number;
}
