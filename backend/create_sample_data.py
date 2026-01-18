import pandas as pd
import numpy as np
import os

def create_sample_training_data():
    """
    Sample training data create karta hai jo aapke actual data jaise hi hoga
    """
    print("📝 Creating sample training data...")
    
    # Sample data for all your countries
    countries = ["India", "United States", "China", "Japan", "Germany", 
                "Australia", "Netherlands", "Argentina"]
    
    training_data = []
    
    for country_idx, country in enumerate(countries):
        print(f"📊 Creating data for {country}...")
        
        # Different base performance for each country
        if country == "United States":
            base_medals = 100
            trend = 2
        elif country == "China":
            base_medals = 80  
            trend = 3
        elif country == "Germany":
            base_medals = 60
            trend = 1
        elif country == "Japan":
            base_medals = 40
            trend = 2
        elif country == "Australia":
            base_medals = 35
            trend = 1
        elif country == "Netherlands":
            base_medals = 25
            trend = 1
        elif country == "Argentina":
            base_medals = 10
            trend = 0.5
        else:  # India
            base_medals = 15
            trend = 2
        
        # Generate data for multiple years (2000-2024)
        for year in range(2000, 2024):
            # Realistic medal counts with some randomness
            prev_medals = max(1, base_medals + (year - 2000) * trend + np.random.randint(-10, 10))
            
            # Current year medals (based on previous + trend + randomness)
            current_medals = max(1, prev_medals + trend + np.random.randint(-8, 12))
            
            # Medal breakdown
            gold = max(1, int(current_medals * 0.4 + np.random.randint(-5, 5)))
            silver = max(1, int(current_medals * 0.35 + np.random.randint(-4, 4)))
            bronze = max(1, int(current_medals * 0.25 + np.random.randint(-3, 3)))
            
            # Adjust to make sure total matches
            total = gold + silver + bronze
            
            features = {
                'country': country,
                'year': year,
                'prev_year_medals': prev_medals,
                'prev_year_gold': max(1, int(prev_medals * 0.4)),
                'prev_year_silver': max(1, int(prev_medals * 0.35)),
                'prev_year_bronze': max(1, int(prev_medals * 0.25)),
                'medal_momentum': current_medals - prev_medals,
                'avg_medals_last_3': prev_medals + np.random.randint(-5, 5),
                'best_medals_prev': prev_medals + np.random.randint(0, 20),
                'total_medals': total,
                'gold_medals': gold,
                'silver_medals': silver,
                'bronze_medals': bronze,
                'country_encoded': country_idx
            }
            
            training_data.append(features)
    
    # Create DataFrame
    df = pd.DataFrame(training_data)
    
    # Current directory mein save karo (simple path)
    df.to_csv('training_data.csv', index=False)
    
    print(f"✅ Sample training data created successfully!")
    print(f"📁 File saved as: training_data.csv")
    print(f"📊 Total records: {len(df)}")
    print(f"🌍 Countries: {countries}")
    print(f"📈 Data shape: {df.shape}")
    
    return df

if __name__ == "__main__":
    df = create_sample_training_data()
    
    print("\n📈 First 5 rows of sample data:")
    print(df.head())
    
    print(f"\n📊 Summary by country:")
    summary = df.groupby('country')['total_medals'].agg(['mean', 'max', 'min']).round(1)
    print(summary)
    
    # Check file creation
    if os.path.exists('training_data.csv'):
        print(f"\n✅ File verification: training_data.csv successfully created!")
        file_size = os.path.getsize('training_data.csv')
        print(f"📁 File size: {file_size} bytes")
    else:
        print(f"\n❌ File creation failed!")