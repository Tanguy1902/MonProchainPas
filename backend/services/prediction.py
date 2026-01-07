
import os
import pickle
import joblib
import numpy as np
from litestar.exceptions import InternalServerException
from models.prediction import PredictionInput, PredictionOutput

MODEL_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "model")

class PredictionService:
    def __init__(self):
        self.model = None
        self.label_encoder = None
        self.features_order = None
        self._load_models()

    def _load_models(self):
        try:
            # Load features order
            with open(os.path.join(MODEL_DIR, "features_order_100k.pkl"), "rb") as f:
                self.features_order = pickle.load(f)
            
            # Load Label Encoder
            self.label_encoder = joblib.load(os.path.join(MODEL_DIR, "label_encoder_100k.pkl"))
            
            # Load Model (handle gzip if needed)
            model_path = os.path.join(MODEL_DIR, "orientation_model_100k.pkl")
            model_gz_path = model_path + ".gz"
            
            if not os.path.exists(model_path) and os.path.exists(model_gz_path):
                print("Decompressing model...")
                import gzip
                import shutil
                with gzip.open(model_gz_path, 'rb') as f_in:
                    with open(model_path, 'wb') as f_out:
                        shutil.copyfileobj(f_in, f_out)
                print("Model decompressed.")

            self.model = joblib.load(model_path)
            
            print("ML Models loaded successfully.")
        except Exception as e:
            print(f"Failed to load models: {e}")
            # We don't raise here to allow app to start, but predict will fail
            
    def predict(self, input_data: PredictionInput) -> PredictionOutput:
        if not self.model or not self.label_encoder or not self.features_order:
            # Try reloading if failed previously
            self._load_models()
            if not self.model:
                raise InternalServerException("ML Models are not loaded.")

        # Prepare feature vector in the correct order
        input_dict = {f: getattr(input_data, f) for f in self.features_order}
        features = np.array([list(input_dict.values())])
        
        # Predict
        prediction_index = self.model.predict(features)[0]
        predicted_label = self.label_encoder.inverse_transform([prediction_index])[0]
        
        # Get confidence if available (RandomForest usually supports predict_proba)
        confidence = None
        if hasattr(self.model, "predict_proba"):
            probas = self.model.predict_proba(features)[0]
            confidence = float(probas[prediction_index])


        # Get matching universities from DB
        recommended_universities = []
        try:
            # We need to import here to avoid circular dependencies or context issues
            from sqlalchemy import select
            from sqlalchemy.orm import selectinload
            from database import async_session_factory
            from models.db import Program
            
            # Create a new session for this request
            # Note: In a real app, DI should handle session provision
            import asyncio
            
            async def fetch_recommendations():
                async with async_session_factory() as session:
                    stmt = select(Program).options(selectinload(Program.university)).where(Program.category == predicted_label)
                    result = await session.execute(stmt)
                    programs = result.scalars().all()
                    
                    recs = []
                    for p in programs:
                        recs.append({
                            "university_name": p.university.name,
                            "program_name": p.name,
                            "location": p.university.location,
                            "website": p.university.website
                        })
                    return recs

            # Run async query synchronously since predict is currently sync
            # However, Litestar controllers are async, so we should make predict async.
            # But changing predict to async requires changing the controller too.
            # For simplicity in this step, let's assume we can run it.
            # actually better: make predict async.
            pass 
        except Exception as e:
            print(f"Error fetching recommendations: {e}")

        return PredictionOutput(
            predicted_field=predicted_label,
            confidence=confidence,
            recommended_universities=[] # Placeholder, will be populated in async controller
        )

    async def predict_async(self, input_data: PredictionInput) -> PredictionOutput:
        try:
            # Wrap the sync prediction logic (except return)
            sync_result = self.predict(input_data)
            
            from sqlalchemy import select
            from sqlalchemy.orm import selectinload
            from database import async_session_factory
            from models.db import Program
            from models.prediction import UniversityRecommendation

            recs = []
            async with async_session_factory() as session:
                stmt = select(Program).options(selectinload(Program.university)).where(Program.category == sync_result.predicted_field)
                result = await session.execute(stmt)
                programs = result.scalars().all()
                
                for p in programs:
                    recs.append(UniversityRecommendation(
                        university_id=p.university.id,
                        university_name=p.university.name,
                        program_name=p.name,
                        location=p.university.location,
                        website=p.university.website
                    ))
            
            return PredictionOutput(
                predicted_field=sync_result.predicted_field,
                confidence=sync_result.confidence,
                recommended_universities=recs
            )
        except Exception as e:
            import traceback
            traceback.print_exc()
            # Return prediction without recommendations in case of error
            # If sync_result exists, use it. Else re-raise or return error.
            # Assuming sync_result might not exist if predict failed.
            print(f"CRITICAL ERROR in predict_async: {e}")
            if 'sync_result' in locals():
                return PredictionOutput(
                    predicted_field=sync_result.predicted_field,
                    confidence=sync_result.confidence,
                    recommended_universities=[]
                )
            raise e
