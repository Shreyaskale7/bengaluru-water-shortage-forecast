"""
Dataset Generation Script for Bengaluru Water Shortage Forecasting
This script generates synthetic but realistic data based on government source ranges
"""

import pandas as pd
import numpy as np
from datetime import datetime, timedelta

# Set random seed for reproducibility
np.random.seed(42)

# BBMP Zones in Bengaluru
ZONES = ['East', 'South', 'West', 'Mahadevapura', 'Bommanahalli', 'Yelahanka', 'RR Nagar', 'Dasarahalli']

# Base population density for each zone (persons per sq km) - 2011 baseline
BASE_POPULATION_DENSITY = {
    'East': 12000,
    'South': 10000,
    'West': 11000,
    'Mahadevapura': 15000,
    'Bommanahalli': 14000,
    'Yelahanka': 8000,
    'RR Nagar': 9000,
    'Dasarahalli': 10500
}

def generate_dataset():
    """Generate synthetic dataset for water shortage prediction"""
    
    data = []
    
    # Generate data for each zone from 2011 to 2025 (monthly)
    start_date = datetime(2011, 1, 1)
    end_date = datetime(2025, 12, 31)
    
    for zone in ZONES:
        current_date = start_date
        base_pop_density = BASE_POPULATION_DENSITY[zone]
        
        while current_date <= end_date:
            year = current_date.year
            month = current_date.month
            
            # Calculate population density (increases 2.5% annually)
            years_elapsed = year - 2011
            population_density = base_pop_density * (1.025 ** years_elapsed)
            
            # Generate features based on realistic ranges
            
            # Rainfall varies by season (monsoon: Jun-Sep has higher rainfall)
            if month in [6, 7, 8, 9]:  # Monsoon months
                rainfall_mm = np.random.uniform(150, 300)
                rainy_days = np.random.randint(12, 21)
            elif month in [10, 11]:  # Post-monsoon
                rainfall_mm = np.random.uniform(100, 200)
                rainy_days = np.random.randint(6, 13)
            else:  # Dry season
                rainfall_mm = np.random.uniform(10, 80)
                rainy_days = np.random.randint(0, 6)
            
            # Rainfall deviation from normal (-50% to +50%)
            rainfall_deviation_pct = np.random.uniform(-50, 50)
            
            # Temperature varies by season
            if month in [3, 4, 5]:  # Summer
                avg_temperature_c = np.random.uniform(28, 35)
            elif month in [12, 1, 2]:  # Winter
                avg_temperature_c = np.random.uniform(20, 26)
            else:  # Other months
                avg_temperature_c = np.random.uniform(24, 30)
            
            # Groundwater depth (deeper = worse)
            # Varies by season and zone urbanization
            base_gw_depth = np.random.uniform(15, 35)
            if month in [6, 7, 8, 9]:  # Monsoon - shallower
                groundwater_depth_m = base_gw_depth - np.random.uniform(5, 10)
            else:  # Dry season - deeper
                groundwater_depth_m = base_gw_depth + np.random.uniform(0, 15)
            
            groundwater_depth_m = max(5, min(50, groundwater_depth_m))  # Clamp to realistic range
            
            # Groundwater trend (seasonal change)
            if month in [6, 7, 8, 9]:  # Monsoon - recharging
                groundwater_trend_m = np.random.uniform(0.5, 2.0)
            else:  # Dry season - depleting
                groundwater_trend_m = np.random.uniform(-2.0, -0.2)
            
            # Built-up area percentage (increases over years, higher in urban zones)
            base_builtup = 40 if zone in ['Mahadevapura', 'Bommanahalli', 'East'] else 35
            builtup_area_pct = min(90, base_builtup + (years_elapsed * 1.5) + np.random.uniform(-5, 5))
            
            # Determine water shortage based on logical rules
            # High risk if: low rainfall, high temp, deep groundwater, high population, high urbanization
            shortage_score = 0
            
            if rainfall_mm < 80:
                shortage_score += 2
            if rainfall_deviation_pct < -20:
                shortage_score += 1
            if avg_temperature_c > 30:
                shortage_score += 1
            if rainy_days < 5:
                shortage_score += 1
            if groundwater_depth_m > 35:
                shortage_score += 2
            if groundwater_trend_m < -1.0:
                shortage_score += 1
            if population_density > 12000:
                shortage_score += 1
            if builtup_area_pct > 70:
                shortage_score += 1
            
            # Add some randomness to make it realistic
            shortage_score += np.random.uniform(-1, 1)
            
            # Binary classification: shortage if score >= 4
            water_shortage = 1 if shortage_score >= 4 else 0
            
            # Create data record
            record = {
                'Zone': zone,
                'Year': year,
                'Month': month,
                'Rainfall_mm': round(rainfall_mm, 2),
                'Rainfall_Deviation_pct': round(rainfall_deviation_pct, 2),
                'Avg_Temperature_C': round(avg_temperature_c, 2),
                'Rainy_Days': rainy_days,
                'Groundwater_Depth_m': round(groundwater_depth_m, 2),
                'Groundwater_Trend_m': round(groundwater_trend_m, 2),
                'Population_Density': int(population_density),
                'Builtup_Area_pct': round(builtup_area_pct, 2),
                'Water_Shortage': water_shortage
            }
            
            data.append(record)
            
            # Move to next month
            if month == 12:
                current_date = datetime(year + 1, 1, 1)
            else:
                current_date = datetime(year, month + 1, 1)
    
    # Create DataFrame
    df = pd.DataFrame(data)
    
    # Save to CSV
    df.to_csv('bengaluru_water_data.csv', index=False)
    
    print(f"✅ Dataset generated successfully!")
    print(f"📊 Total records: {len(df)}")
    print(f"📅 Time period: 2011-2025 (monthly)")
    print(f"🏙️ Zones: {len(ZONES)}")
    print(f"\n📈 Dataset Statistics:")
    print(df.describe())
    print(f"\n⚠️ Water Shortage Distribution:")
    print(df['Water_Shortage'].value_counts())
    print(f"\n💾 Saved as: bengaluru_water_data.csv")

if __name__ == "__main__":
    generate_dataset()
