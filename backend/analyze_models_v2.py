
import pickle
import os
import sys
import traceback

# Try importing joblib
try:
    import joblib
    print("Joblib imported successfully.")
except ImportError:
    print("Joblib not found. Please install it.")
    joblib = None

base_path = '/media/fanilo/Disque Local/Projet Fanilo/MonProchainPas/backend/model'
files = [
    'features_order_100k.pkl',
    'label_encoder_100k.pkl',
    'orientation_model_100k.pkl'
]

def analyze_features(filename):
    path = os.path.join(base_path, filename)
    print(f"\n--- Extracting Features from {filename} ---")
    try:
        with open(path, 'rb') as f:
            data = pickle.load(f)
        if isinstance(data, list):
            print(f"Total Features: {len(data)}")
            print("Feature List:")
            print(data)
            return data
    except Exception as e:
        print(f"Error loading {filename}: {e}")
        traceback.print_exc()

def analyze_model_joblib(filename):
    path = os.path.join(base_path, filename)
    print(f"\n--- Loading {filename} with Joblib ---")
    if joblib is None:
        print("Skipping joblib load (not installed).")
        return

    try:
        data = joblib.load(path)
        print(f"Loaded successfully with type: {type(data)}")
        
        if hasattr(data, 'classes_'):
            print(f"Classes (Labels): {len(data.classes_)}")
            print(f"First 10 Classes: {data.classes_[:10]}")
        
        if hasattr(data, 'n_features_in_'):
            print(f"Number of input features expected: {data.n_features_in_}")

    except Exception as e:
        print(f"Error loading {filename} with joblib: {e}")
        traceback.print_exc()

if __name__ == "__main__":
    # 1. Get features
    analyze_features('features_order_100k.pkl')
    
    # 2. Try joblib for others
    analyze_model_joblib('label_encoder_100k.pkl')
    analyze_model_joblib('orientation_model_100k.pkl')
