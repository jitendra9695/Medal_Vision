from flask import Flask, request, jsonify
from ml_model import AccurateMedalPredictor

app = Flask(__name__)
predictor = None

def initialize_predictor():
    """Predictor initialize karta hai"""
    global predictor
    if predictor is None:
        print("Starting Medal Predictor...")
        predictor = AccurateMedalPredictor()
        predictor.load_or_train_model()
        print("Predictor ready for API calls!")

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "service": "ML Prediction API",
        "model_loaded": predictor is not None
    })

@app.route('/predict/ml', methods=['POST'])
def predict_medals():
    """ML-based medal prediction endpoint"""
    try:
        initialize_predictor()
        
        data = request.get_json()
        
        required_params = ['country', 'gdp', 'population', 'sports_budget', 
                          'is_host_nation', 'past_medals', 'athlete_count', 'climate_factor']
        
        for param in required_params:
            if param not in data:
                return jsonify({
                    "error": f"Missing parameter: {param}",
                    "required_parameters": required_params
                }), 400
        
        result = predictor.predict_accurate_medals(
            country=data['country'],
            gdp=data['gdp'],
            population=data['population'],
            sports_budget=data['sports_budget'],
            is_host_nation=data['is_host_nation'],
            past_medals=data['past_medals'],
            athlete_count=data['athlete_count'],
            climate_factor=data['climate_factor']
        )
        
        return jsonify(result)
        
    except Exception as e:
        return jsonify({
            "error": f"Prediction failed: {str(e)}"
        }), 500

@app.route('/predict/ml/simple', methods=['GET'])
def predict_medals_simple():
    """Simple GET endpoint for testing"""
    try:
        initialize_predictor()
        
        country = request.args.get('country', 'India')
        gdp = request.args.get('gdp', '3.8')
        population = request.args.get('population', '1420')
        sports_budget = request.args.get('sports_budget', '0.5')
        is_host_nation = request.args.get('is_host_nation', 'no')
        past_medals = request.args.get('past_medals', '7')
        athlete_count = request.args.get('athlete_count', '120')
        climate_factor = request.args.get('climate_factor', 'neutral')
        
        result = predictor.predict_accurate_medals(
            country=country,
            gdp=gdp,
            population=population,
            sports_budget=sports_budget,
            is_host_nation=is_host_nation,
            past_medals=past_medals,
            athlete_count=athlete_count,
            climate_factor=climate_factor
        )
        
        return jsonify(result)
        
    except Exception as e:
        return jsonify({
            "error": f"Prediction failed: {str(e)}"
        }), 500

if __name__ == '__main__':
    print("Starting ML Prediction API Server...")
    initialize_predictor()
    app.run(host='0.0.0.0', port=5001, debug=False)