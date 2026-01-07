
import pickle
import os
import sys

base_path = '/media/fanilo/Disque Local/Projet Fanilo/MonProchainPas/backend/model'
files = [
    'features_order_100k.pkl',
    'label_encoder_100k.pkl',
    'orientation_model_100k.pkl'
]

def load_pkl(filename):
    path = os.path.join(base_path, filename)
    try:
        with open(path, 'rb') as f:
            data = pickle.load(f)
        return data
    except Exception as e:
        print(f"Error loading {filename} with pickle: {e}")
        return None

def analyze_data(name, data):
    print(f"--- Analyzing {name} ---")
    print(f"Type: {type(data)}")
    
    if hasattr(data, 'shape'):
        print(f"Shape: {data.shape}")
    
    if isinstance(data, list):
        print(f"List length: {len(data)}")
        print(f"First 5 items: {data[:5]}")
    elif hasattr(data, 'classes_'): # LabelEncoder
        print(f"Classes found (first 10): {data.classes_[:10]}")
        print(f"Total classes: {len(data.classes_)}")
    elif hasattr(data, 'feature_names_in_'): # Sklearn model
        print(f"Feature names in model: {data.feature_names_in_}")
    
    # Generic dir to see attributes if it's a model
    if 'model' in name:
        print(f"Model attributes: {dir(data)[:20]}") 

    print("\n")

if __name__ == "__main__":
    for f in files:
        data = load_pkl(f)
        if data is not None:
            analyze_data(f, data)
