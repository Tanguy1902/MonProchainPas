
import subprocess
import time
import httpx
import json
import os
import signal
import sys

# Define sample input (all 5s for neutrality)
sample_input = {
    "logique": 5, "analyse": 5, "sciences": 5, "terrain": 5, "calcul": 5,
    "précision": 5, "informatique": 5, "statistiques": 5, "communication": 5,
    "créativité": 5, "innovation": 5, "pédagogie": 5, "empathie": 5,
    "patience": 5, "relation_client": 5, "adaptabilité": 5, "travail_equipe": 5,
    "bureau": 5, "cryptographie": 5, "statut_social": 5, "objectif": 5,
    "niveau_etude": 5, "horizon": 5, "stress_resistance": 5, "autonomie": 5,
    "leadership": 5, "routine": 5, "mobilité": 5, "impact_social": 5,
    "esprit_critique": 5, "mémoire": 5, "abstraction": 5, "créativité_extra1": 5,
    "créativité_extra2": 5, "technologie": 5, "design": 5, "gestion_temps": 5,
    "maths": 5, "physique": 5, "chimie": 5, "biologie": 5, "histoire_geo": 5,
    "anglais": 5, "francais": 5, "français_extra1": 5, "informatique_extra1": 5,
    "informatique_extra2": 5, "innovation_extra1": 5, "innovation_extra2": 5,
    "patience_extra": 5
}

def run_test():
    print("Starting server...")
    # specific path to venv python
    python_executable = "./venv/bin/python" 
    process = subprocess.Popen([python_executable, "app.py"], stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    
    try:
        # Wait for server to start
        print("Waiting for server to initialize...")
        time.sleep(10) 
        
        url = "http://localhost:8000/predict"
        print(f"Sending POST request to {url}...")
        
        try:
            response = httpx.post(url, json=sample_input)
            print(f"Status Code: {response.status_code}")
            print(f"Response Body: {response.json()}")
            
            if response.status_code == 201 or response.status_code == 200:
                print("✅ Test PASSED")
            else:
                print("❌ Test FAILED")
                
        except httpx.ConnectError:
            print("❌ Connection refused. Server might not be running.")
            # Print stderr to see what happened
            # Read non-blocking if possible or just whatever is there. 
            # Simplified: just print what we can get
            stdout, stderr = process.communicate(timeout=5)
            if stderr:
                print(f"Server STDERR: {stderr.decode()}")
            if stdout:
                 print(f"Server STDOUT: {stdout.decode()}")

    except Exception as e:
        print(f"An error occurred: {e}")

    finally:
        print("Stopping server...")
        if process:
             # Send SIGTERM
            process.terminate()
            try:
                process.wait(timeout=5)
            except subprocess.TimeoutExpired:
                process.kill()

if __name__ == "__main__":
    run_test()
