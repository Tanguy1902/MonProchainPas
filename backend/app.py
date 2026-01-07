
from litestar import Litestar
from litestar.config.cors import CORSConfig
from litestar.di import Provide
from controllers.prediction import PredictionController
from controllers.university import UniversityController
from controllers.admin import AdminController
from services.prediction import PredictionService
from database import get_db_session

# Singleton instance to ensure models are loaded once
prediction_service_instance = PredictionService()

def get_prediction_service() -> PredictionService:
    return prediction_service_instance

cors_config = CORSConfig(allow_origins=["*"])

app = Litestar(
    route_handlers=[PredictionController, UniversityController, AdminController],
    dependencies={
        "service": Provide(get_prediction_service, sync_to_thread=False),
        "db_session": Provide(get_db_session)
    },
    cors_config=cors_config,
)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)
