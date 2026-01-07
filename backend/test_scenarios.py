
import httpx
import time
import json

base_url = "http://localhost:8000/predict"

def create_profile(base_value=3, high_traits=[]):
    """Creates a profile with a base score, boosting specific traits to 9."""
    # List of all 50 features
    features = [
        'logique', 'analyse', 'sciences', 'terrain', 'calcul', 'précision', 'informatique', 'statistiques', 
        'communication', 'créativité', 'innovation', 'pédagogie', 'empathie', 'patience', 'relation_client', 
        'adaptabilité', 'travail_equipe', 'bureau', 'cryptographie', 'statut_social', 'objectif', 'niveau_etude', 
        'horizon', 'stress_resistance', 'autonomie', 'leadership', 'routine', 'mobilité', 'impact_social', 
        'esprit_critique', 'mémoire', 'abstraction', 'créativité_extra1', 'créativité_extra2', 'technologie', 
        'design', 'gestion_temps', 'maths', 'physique', 'chimie', 'biologie', 'histoire_geo', 'anglais', 
        'francais', 'français_extra1', 'informatique_extra1', 'informatique_extra2', 'innovation_extra1', 
        'innovation_extra2', 'patience_extra'
    ]
    
    data = {f: base_value for f in features}
    for trait in high_traits:
        if trait in data:
            data[trait] = 9
    return data

def test_profile(name, profile_data):
    print(f"\n--- Testing Profile: {name} ---")
    print(f"Key Traits: {[k for k,v in profile_data.items() if v==9]}")
    try:
        response = httpx.post(base_url, json=profile_data)
        if response.status_code in [200, 201]:
            print(f"Prediction: {response.json()}")
        else:
            print(f"Error: {response.status_code} - {response.text}")
    except Exception as e:
        print(f"Request failed: {e}")

if __name__ == "__main__":
    # Profile 1: Scientifique / Tech
    scientific = create_profile(base_value=2, high_traits=[
        'logique', 'maths', 'physique', 'informatique', 'sciences', 'analyse', 'technologie'
    ])
    
    # Profile 2: Artistique / Design
    artistic = create_profile(base_value=2, high_traits=[
        'créativité', 'design', 'innovation', 'abstraction', 'créativité_extra1', 'innovation_extra1'
    ])

    # Profile 3: Social / Enseignement
    social = create_profile(base_value=2, high_traits=[
        'empathie', 'communication', 'pédagogie', 'patience', 'relation_client', 'impact_social'
    ])

    # Profile 4: Gestion / Finance
    finance = create_profile(base_value=2, high_traits=[
        'calcul', 'gestion_temps', 'statistiques', 'bureau', 'analyse', 'précision'
    ])

    test_profile("Scientifique (Maths/Info)", scientific)
    test_profile("Artistique (Creativity/Design)", artistic)
    test_profile("Social (Empathy/Teaching)", social)
    test_profile("Finance (Calc/Stats)", finance)
