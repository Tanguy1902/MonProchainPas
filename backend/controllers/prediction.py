
from litestar import Controller, post
from models.prediction import PredictionInput, PredictionOutput
from services.prediction import PredictionService

class PredictionController(Controller):
    path = "/predict"

    @post()
    async def predict_career(self, data: PredictionInput, service: PredictionService) -> PredictionOutput:
        return await service.predict_async(data)
