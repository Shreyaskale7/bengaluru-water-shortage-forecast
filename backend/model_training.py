"""
Machine Learning Model Training Script
Trains a Random Forest classifier to predict water shortage risk
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
import joblib

def train_model():
    """
    Train Random Forest model for water shortage prediction
    This is a simple, explainable model suitable for academic demonstration
    """
    
    print("🔄 Loading dataset...")
    # Load the dataset
    df = pd.read_csv('../dataset/bengaluru_water_data.csv')
    
    print(f"✅ Dataset loaded: {len(df)} records")
    print(f"📊 Features: {df.shape[1]} columns")
    
    # Separate features (X) and target (y)
    # We use only the numerical features for prediction
    feature_columns = [
        'Rainfall_mm',
        'Rainfall_Deviation_pct',
        'Avg_Temperature_C',
        'Rainy_Days',
        'Groundwater_Depth_m',
        'Groundwater_Trend_m',
        'Population_Density',
        'Builtup_Area_pct'
    ]
    
    X = df[feature_columns]
    y = df['Water_Shortage']
    
    print(f"\n📈 Target distribution:")
    print(f"No Shortage (0): {sum(y == 0)} records ({sum(y == 0)/len(y)*100:.1f}%)")
    print(f"Shortage (1): {sum(y == 1)} records ({sum(y == 1)/len(y)*100:.1f}%)")
    
    # Split data into training and testing sets (80-20 split)
    print(f"\n🔀 Splitting data into train (80%) and test (20%) sets...")
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, 
        test_size=0.2,      # 20% for testing
        random_state=42,    # For reproducibility
        stratify=y          # Maintain class distribution
    )
    
    print(f"Training set: {len(X_train)} records")
    print(f"Testing set: {len(X_test)} records")
    
    # Create and train Random Forest classifier
    print(f"\n🌲 Training Random Forest model...")
    print("Model parameters:")
    print("  - n_estimators: 100 (number of decision trees)")
    print("  - random_state: 42 (for reproducibility)")
    print("  - max_depth: None (trees grow until pure)")
    
    # Random Forest is chosen because:
    # 1. Easy to explain (ensemble of decision trees)
    # 2. Handles non-linear relationships well
    # 3. Provides feature importance
    # 4. Robust to overfitting
    model = RandomForestClassifier(
        n_estimators=100,
        random_state=42,
        max_depth=None
    )
    
    model.fit(X_train, y_train)
    
    print("✅ Model training complete!")
    
    # Evaluate model on test set
    print(f"\n📊 Evaluating model on test set...")
    y_pred = model.predict(X_test)
    
    # Calculate accuracy
    accuracy = accuracy_score(y_test, y_pred)
    print(f"\n🎯 Model Accuracy: {accuracy*100:.2f}%")
    
    # Print detailed classification report
    print(f"\n📋 Classification Report:")
    print(classification_report(y_test, y_pred, 
                                target_names=['No Shortage', 'Shortage']))
    
    # Print confusion matrix
    print(f"\n🔢 Confusion Matrix:")
    cm = confusion_matrix(y_test, y_pred)
    print(f"                Predicted")
    print(f"                No    Yes")
    print(f"Actual No    {cm[0][0]:5d} {cm[0][1]:5d}")
    print(f"Actual Yes   {cm[1][0]:5d} {cm[1][1]:5d}")
    
    # Feature importance (useful for viva explanation)
    print(f"\n🔍 Feature Importance (most influential factors):")
    feature_importance = pd.DataFrame({
        'Feature': feature_columns,
        'Importance': model.feature_importances_
    }).sort_values('Importance', ascending=False)
    
    for idx, row in feature_importance.iterrows():
        print(f"  {row['Feature']:30s}: {row['Importance']:.4f}")
    
    # Save the trained model
    print(f"\n💾 Saving model...")
    joblib.dump(model, 'model.pkl')
    print(f"✅ Model saved as: model.pkl")
    
    # Save feature columns for later use
    joblib.dump(feature_columns, 'feature_columns.pkl')
    print(f"✅ Feature columns saved as: feature_columns.pkl")
    
    print(f"\n" + "="*60)
    print(f"🎓 VIVA EXPLANATION NOTES:")
    print(f"="*60)
    print(f"1. Model Type: Random Forest (ensemble of 100 decision trees)")
    print(f"2. Why Random Forest?")
    print(f"   - Easy to explain and interpret")
    print(f"   - Handles complex relationships between features")
    print(f"   - Resistant to overfitting")
    print(f"3. Training Data: {len(X_train)} samples (80% of dataset)")
    print(f"4. Testing Data: {len(X_test)} samples (20% of dataset)")
    print(f"5. Accuracy: {accuracy*100:.2f}%")
    print(f"6. Most Important Features:")
    for i, row in feature_importance.head(3).iterrows():
        print(f"   - {row['Feature']}")
    print(f"="*60)
    
    return model, accuracy

if __name__ == "__main__":
    print("="*60)
    print("ML-Based Water Shortage Prediction - Model Training")
    print("="*60)
    train_model()
    print(f"\n✅ Training complete! Model ready for deployment.")
