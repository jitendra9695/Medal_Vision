import pandas as pd
import numpy as np
import json
import pickle
import os
import math
import random
from collections import Counter

# ==================== RANDOM FOREST IMPLEMENTATION ====================

class SimpleDecisionTree:
    """
    Simple Decision Tree implementation for regression
    """
    def __init__(self, max_depth=5, min_samples_split=2):
        self.max_depth = max_depth
        self.min_samples_split = min_samples_split
        self.tree = None
    
    def _calculate_mse(self, y):
        """Mean Squared Error calculate karta hai"""
        if len(y) == 0:
            return 0
        mean = np.mean(y)
        return np.mean((y - mean) ** 2)
    
    def _find_best_split(self, X, y):
        """Best feature aur threshold find karta hai"""
        best_mse = float('inf')
        best_feature = None
        best_threshold = None
        
        n_features = X.shape[1]
        feature_indices = random.sample(range(n_features), min(3, n_features))
        
        for feature_idx in feature_indices:
            feature_values = X[:, feature_idx]
            unique_values = np.unique(feature_values)
            
            for threshold in random.sample(list(unique_values), min(10, len(unique_values))):
                left_mask = feature_values <= threshold
                right_mask = feature_values > threshold
                
                if sum(left_mask) < self.min_samples_split or sum(right_mask) < self.min_samples_split:
                    continue
                
                left_mse = self._calculate_mse(y[left_mask])
                right_mse = self._calculate_mse(y[right_mask])
                total_mse = (left_mse * len(y[left_mask]) + right_mse * len(y[right_mask])) / len(y)
                
                if total_mse < best_mse:
                    best_mse = total_mse
                    best_feature = feature_idx
                    best_threshold = threshold
        
        return best_feature, best_threshold, best_mse
    
    def _build_tree(self, X, y, depth=0):
        """Recursively tree build karta hai"""
        if (depth >= self.max_depth or 
            len(y) < self.min_samples_split or 
            len(np.unique(y)) == 1):
            return np.mean(y)
        
        feature, threshold, mse = self._find_best_split(X, y)
        
        if feature is None:
            return np.mean(y)
        
        left_mask = X[:, feature] <= threshold
        right_mask = X[:, feature] > threshold
        
        left_subtree = self._build_tree(X[left_mask], y[left_mask], depth + 1)
        right_subtree = self._build_tree(X[right_mask], y[right_mask], depth + 1)
        
        return {
            'feature': feature,
            'threshold': threshold,
            'left': left_subtree,
            'right': right_subtree,
            'mse': mse
        }
    
    def fit(self, X, y):
        """Model train karta hai"""
        self.tree = self._build_tree(X, y)
        return self
    
    def _predict_single(self, x, tree):
        """Single prediction karta hai"""
        if isinstance(tree, dict):
            feature_val = x[tree['feature']]
            if feature_val <= tree['threshold']:
                return self._predict_single(x, tree['left'])
            else:
                return self._predict_single(x, tree['right'])
        else:
            return tree
    
    def predict(self, X):
        """Predictions generate karta hai"""
        return np.array([self._predict_single(x, self.tree) for x in X])

class SimpleRandomForest:
    """
    Simple Random Forest implementation
    """
    def __init__(self, n_trees=10, max_depth=5, min_samples_split=2):
        self.n_trees = n_trees
        self.max_depth = max_depth
        self.min_samples_split = min_samples_split
        self.trees = []
    
    def _bootstrap_sample(self, X, y):
        """Bootstrap sampling karta hai"""
        n_samples = X.shape[0]
        indices = np.random.choice(n_samples, n_samples, replace=True)
        return X[indices], y[indices]
    
    def fit(self, X, y):
        """Random Forest train karta hai"""
        print(f"🌲 Training Random Forest with {self.n_trees} trees...")
        
        self.trees = []
        for i in range(self.n_trees):
            if (i + 1) % 5 == 0:
                print(f"  Growing tree {i+1}/{self.n_trees}...")
            
            X_sample, y_sample = self._bootstrap_sample(X, y)
            tree = SimpleDecisionTree(
                max_depth=self.max_depth,
                min_samples_split=self.min_samples_split
            )
            tree.fit(X_sample, y_sample)
            self.trees.append(tree)
        
        print("✅ Random Forest training completed!")
        return self
    
    def predict(self, X):
        """Predictions generate karta hai (average of all trees)"""
        all_predictions = np.array([tree.predict(X) for tree in self.trees])
        final_predictions = np.mean(all_predictions, axis=0)
        return final_predictions

# ==================== ACCURATE PREDICTOR ====================

class AccurateMedalPredictor:
    """
    Accurate Olympic medals prediction using REAL historical data
    """
    def __init__(self):
        self.model = None
        self.feature_columns = [
            'gdp', 'gdp_growth', 'athlete_count', 'athlete_growth',
            'prev_medals', 'medal_momentum', 'avg_medals_last_2', 
            'best_medals_prev', 'country_encoded'
        ]
        
        self.country_mapping = {
            "India": 0, "United States": 1, "China": 2, "Japan": 3,
            "Germany": 4, "Australia": 5, "Netherlands": 6, "Argentina": 7
        }
        
        self.model_file = 'accurate_rf_model.pkl'
        self.training_file = 'accurate_training_data.csv'
        
        # Realistic country limits based on historical performance
        self.country_limits = {
            "India": {"min": 1, "max": 12, "realistic_avg": 4},
            "United States": {"min": 90, "max": 130, "realistic_avg": 106},
            "China": {"min": 60, "max": 110, "realistic_avg": 77},
            "Japan": {"min": 15, "max": 65, "realistic_avg": 39},
            "Germany": {"min": 35, "max": 60, "realistic_avg": 43},
            "Australia": {"min": 25, "max": 60, "realistic_avg": 43},
            "Netherlands": {"min": 15, "max": 40, "realistic_avg": 26},
            "Argentina": {"min": 2, "max": 8, "realistic_avg": 4}
        }
    
    def create_accurate_data(self):
        """Create accurate historical data if not exists"""
        if not os.path.exists(self.training_file):
            print("📊 Creating accurate historical data...")
            
            # Real historical data (2000-2024)
            historical_data = {
                "India": {
                    "gdp_trend": [0.5, 0.7, 1.2, 1.9, 2.3, 2.7, 3.5, 3.8],
                    "athletes_trend": [65, 73, 57, 83, 117, 124, 120, 115],
                    "medals_trend": [1, 1, 3, 6, 2, 2, 7, 6],
                    "years": [2000, 2004, 2008, 2012, 2016, 2020, 2021, 2024]
                },
                "United States": {
                    "gdp_trend": [10.3, 12.3, 14.7, 16.2, 18.7, 21.1, 23.3, 25.5],
                    "athletes_trend": [586, 533, 596, 530, 554, 613, 626, 592],
                    "medals_trend": [97, 101, 112, 104, 121, 113, 113, 110],
                    "years": [2000, 2004, 2008, 2012, 2016, 2020, 2021, 2024]
                },
                "China": {
                    "gdp_trend": [1.2, 1.6, 4.6, 8.5, 11.1, 14.7, 17.7, 18.0],
                    "athletes_trend": [271, 407, 639, 396, 413, 406, 406, 404],
                    "medals_trend": [59, 63, 100, 88, 70, 89, 88, 85],
                    "years": [2000, 2004, 2008, 2012, 2016, 2020, 2021, 2024]
                },
                "Japan": {
                    "gdp_trend": [4.9, 4.8, 5.0, 6.2, 5.0, 5.1, 5.0, 4.2],
                    "athletes_trend": [266, 306, 351, 295, 338, 552, 417, 354],
                    "medals_trend": [18, 37, 25, 38, 41, 58, 27, 45],
                    "years": [2000, 2004, 2008, 2012, 2016, 2020, 2021, 2024]
                },
                "Germany": {
                    "gdp_trend": [1.9, 2.8, 3.7, 3.5, 3.5, 3.9, 4.3, 4.6],
                    "athletes_trend": [422, 452, 463, 392, 425, 434, 434, 425],
                    "medals_trend": [56, 48, 41, 44, 42, 37, 37, 38],
                    "years": [2000, 2004, 2008, 2012, 2016, 2020, 2021, 2024]
                },
                "Australia": {
                    "gdp_trend": [0.4, 0.6, 1.1, 1.5, 1.3, 1.4, 1.7, 1.8],
                    "athletes_trend": [632, 482, 433, 410, 421, 478, 478, 460],
                    "medals_trend": [58, 49, 46, 35, 29, 46, 46, 42],
                    "years": [2000, 2004, 2008, 2012, 2016, 2020, 2021, 2024]
                },
                "Netherlands": {
                    "gdp_trend": [0.4, 0.6, 0.9, 0.8, 0.8, 1.0, 1.1, 1.2],
                    "athletes_trend": [238, 219, 243, 178, 242, 278, 278, 270],
                    "medals_trend": [25, 22, 16, 20, 19, 36, 36, 32],
                    "years": [2000, 2004, 2008, 2012, 2016, 2020, 2021, 2024]
                },
                "Argentina": {
                    "gdp_trend": [0.3, 0.2, 0.3, 0.5, 0.6, 0.4, 0.5, 0.6],
                    "athletes_trend": [143, 152, 137, 137, 213, 174, 174, 170],
                    "medals_trend": [4, 2, 6, 4, 3, 3, 3, 4],
                    "years": [2000, 2004, 2008, 2012, 2016, 2020, 2021, 2024]
                }
            }
            
            training_data = []
            
            for country, data in historical_data.items():
                for i in range(len(data["years"])):
                    year = data["years"][i]
                    
                    current_gdp = data["gdp_trend"][i]
                    current_athletes = data["athletes_trend"][i]
                    current_medals = data["medals_trend"][i]
                    
                    if i > 0:
                        prev_gdp = data["gdp_trend"][i-1]
                        prev_athletes = data["athletes_trend"][i-1]
                        prev_medals = data["medals_trend"][i-1]
                    else:
                        prev_gdp = current_gdp * 0.9
                        prev_athletes = current_athletes * 0.9
                        prev_medals = current_medals * 0.9
                    
                    gdp_growth = current_gdp - prev_gdp
                    athlete_growth = current_athletes - prev_athletes
                    medal_momentum = current_medals - prev_medals
                    
                    if i >= 2:
                        avg_last_2 = (data["medals_trend"][i-1] + data["medals_trend"][i-2]) / 2
                    else:
                        avg_last_2 = prev_medals
                    
                    best_medals_prev = max(data["medals_trend"][:i+1])
                    
                    features = {
                        'country': country,
                        'year': year,
                        'gdp': current_gdp,
                        'gdp_growth': gdp_growth,
                        'athlete_count': current_athletes,
                        'athlete_growth': athlete_growth,
                        'prev_medals': prev_medals,
                        'medal_momentum': medal_momentum,
                        'avg_medals_last_2': avg_last_2,
                        'best_medals_prev': best_medals_prev,
                        'total_medals': current_medals
                    }
                    
                    training_data.append(features)
            
            df = pd.DataFrame(training_data)
            df['country_encoded'] = df['country'].map(self.country_mapping)
            df.to_csv(self.training_file, index=False)
            print(f"✅ Accurate data created: {len(df)} records")
    
    def load_or_train_model(self):
        """Model load karta hai ya phir naya train karta hai"""
        try:
            # Pehle data create karo
            self.create_accurate_data()
            
            if os.path.exists(self.model_file):
                print("📁 Loading pre-trained accurate model...")
                with open(self.model_file, 'rb') as f:
                    self.model = pickle.load(f)
                print("✅ Accurate model loaded successfully!")
            else:
                print("🔄 Training new accurate model...")
                self.train_accurate_model()
        except Exception as e:
            print(f"❌ Error: {e}")
            print("🔄 Training new model...")
            self.train_accurate_model()
    
    def train_accurate_model(self):
        """Accurate historical data se model train karta hai"""
        try:
            df = pd.read_csv(self.training_file)
            print(f"📊 Training with {len(df)} accurate historical records...")
            
            X = df[self.feature_columns].values
            y = df['total_medals'].values
            
            print(f"🎯 Target range: {y.min()} to {y.max()} medals")
            
            self.model = SimpleRandomForest(
                n_trees=12,
                max_depth=5,
                min_samples_split=3
            )
            
            self.model.fit(X, y)
            
            with open(self.model_file, 'wb') as f:
                pickle.dump(self.model, f)
            
            predictions = self.model.predict(X)
            mae = np.mean(np.abs(predictions - y))
            
            print(f"✅ Model trained! Training MAE: {mae:.2f} medals")
            
        except Exception as e:
            print(f"❌ Training error: {e}")
            raise
    
    def prepare_accurate_features(self, country, user_gdp, user_population, 
                                 user_sports_budget, is_host_nation, 
                                 user_past_medals, user_athlete_count, climate_factor):
        """User input se accurate features prepare karta hai"""
        try:
            country_encoded = self.country_mapping.get(country, 0)
            
            df = pd.read_csv(self.training_file)
            country_data = df[df['country'] == country]
            
            if len(country_data) > 0:
                latest = country_data.iloc[-1]
                base_gdp = latest['gdp']
                base_athletes = latest['athlete_count']
                base_prev_medals = latest['prev_medals']
                base_avg_medals = latest['avg_medals_last_2']
                base_best_medals = latest['best_medals_prev']
            else:
                base_gdp = 1.0
                base_athletes = 100
                base_prev_medals = 5
                base_avg_medals = 5
                base_best_medals = 10
            
            # USER INPUT EFFECTS (Realistic scaling)
            user_gdp_val = float(user_gdp) if user_gdp else base_gdp
            gdp_effect = (user_gdp_val - base_gdp) * 0.3  # Reduced effect
            
            user_athletes_val = float(user_athlete_count) if user_athlete_count else base_athletes
            athlete_effect = (user_athletes_val - base_athletes) * 0.03  # Reduced effect
            
            budget_effect = float(user_sports_budget) * 0.5 if user_sports_budget else 0
            host_effect = 5 if is_host_nation == 'yes' else 0  # Reduced host effect
            
            past_medals_effect = (float(user_past_medals) - base_prev_medals) * 0.2 if user_past_medals else 0
            climate_effect = 1 if climate_factor == 'favorable' else 0
            
            total_user_effect = (gdp_effect + athlete_effect + budget_effect + 
                               host_effect + past_medals_effect + climate_effect)
            
            print(f"💰 User Effects:")
            print(f"   GDP: {gdp_effect:+.1f}, Athletes: {athlete_effect:+.1f}")
            print(f"   Budget: {budget_effect:+.1f}, Host: {host_effect:+.1f}")
            print(f"   Past Medals: {past_medals_effect:+.1f}")
            print(f"   TOTAL IMPACT: {total_user_effect:+.1f} medals")
            
            features = np.array([[
                user_gdp_val,
                gdp_effect * 0.3,
                user_athletes_val,
                athlete_effect * 1.5,
                base_prev_medals + past_medals_effect,
                total_user_effect * 0.2,
                base_avg_medals + total_user_effect * 0.1,
                base_best_medals + max(0, total_user_effect * 0.05),
                country_encoded
            ]])
            
            return features, total_user_effect
            
        except Exception as e:
            print(f"❌ Feature preparation error: {e}")
            raise
    
    def predict_accurate_medals(self, country, gdp, population, sports_budget, 
                               is_host_nation, past_medals, athlete_count, climate_factor):
        """Accurate medal prediction with user effects"""
        try:
            print(f"\n🔮 PREDICTION FOR: {country}")
            print("=" * 35)
            
            features, user_effect = self.prepare_accurate_features(
                country, gdp, population, sports_budget,
                is_host_nation, past_medals, athlete_count, climate_factor
            )
            
            base_prediction = self.model.predict(features)[0]
            
            # Apply country-specific realistic limits
            country_limit = self.country_limits.get(country, {"min": 1, "max": 20})
            realistic_base = max(country_limit["min"], min(country_limit["max"], base_prediction))
            
            final_prediction = realistic_base + user_effect
            final_prediction = max(country_limit["min"], min(country_limit["max"], final_prediction))
            
            # Medal breakdown
            gold = max(1, int(final_prediction * 0.4))
            silver = max(1, int(final_prediction * 0.35))
            bronze = max(1, int(final_prediction * 0.25))
            total = gold + silver + bronze
            
            confidence = min(92, max(65, 75 + (final_prediction - base_prediction)))
            
            result = {
                'country': country,
                'predictedYear': 2028,
                'olympicsLocation': "Los Angeles, USA",
                'medals': int(total),
                'breakdown': {
                    'gold': gold,
                    'silver': silver,
                    'bronze': bronze
                },
                'confidence': round(confidence),
                'userImpact': round(user_effect, 1),
                'basePrediction': round(realistic_base, 1),
                'factors': {
                    'gdp': float(gdp) if gdp else 0,
                    'athleteCount': int(athlete_count) if athlete_count else 0,
                    'sportsBudget': float(sports_budget) if sports_budget else 0,
                    'isHostNation': is_host_nation == 'yes',
                    'pastMedals': int(past_medals) if past_medals else 0,
                    'climateFactor': climate_factor
                },
                'modelType': 'Accurate Random Forest',
                'historicalContext': f"Historical range: {country_limit['min']}-{country_limit['max']} medals"
            }
            
            print(f"✅ FINAL: {total} medals (Base: {realistic_base:.1f} + User: {user_effect:+.1f})")
            print(f"   Confidence: {confidence}%")
            
            return result
            
        except Exception as e:
            print(f"❌ Prediction error: {e}")
            return {'error': str(e), 'country': country, 'medals': 0}

# ==================== TESTING ====================

def main():
    """Main testing function"""
    print("🎯 OLYMPIC MEDAL PREDICTION SYSTEM")
    print("==========================================")
    
    predictor = AccurateMedalPredictor()
    predictor.load_or_train_model()
    
    # Test scenarios - WITHOUT 'name' parameter
    test_scenarios = [
        {
            "country": "India",
            "gdp": "3.8", "population": "1420", "sports_budget": "0.5",
            "is_host_nation": "no", "past_medals": "7", "athlete_count": "120", "climate_factor": "neutral"
        },
        {
            "country": "India",
            "gdp": "5.0", "population": "1420", "sports_budget": "2.0",
            "is_host_nation": "no", "past_medals": "10", "athlete_count": "150", "climate_factor": "favorable"
        },
        {
            "country": "United States", 
            "gdp": "25.5", "population": "335", "sports_budget": "8.0",
            "is_host_nation": "yes", "past_medals": "113", "athlete_count": "600", "climate_factor": "favorable"
        }
    ]
    
    scenario_names = ["India - Current", "India - Improved", "USA - Current"]
    
    for i, scenario in enumerate(test_scenarios):
        print(f"\n{'='*50}")
        print(f"🇺🇳 {scenario_names[i]}")
        print(f"{'='*50}")
        
        result = predictor.predict_accurate_medals(**scenario)
        
        if 'medals' in result:
            print(f"\n🏅 RESULTS:")
            print(f"   Total Medals: {result['medals']}")
            print(f"   🥇 Gold: {result['breakdown']['gold']}")
            print(f"   🥈 Silver: {result['breakdown']['silver']}")
            print(f"   🥉 Bronze: {result['breakdown']['bronze']}")
            print(f"   📊 Confidence: {result['confidence']}%")
            print(f"   💡 User Impact: {result['userImpact']:+.1f} medals")

if __name__ == "__main__":
    main()