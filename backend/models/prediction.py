
import msgspec

class PredictionInput(msgspec.Struct):
    logique: int
    analyse: int
    sciences: int
    terrain: int
    calcul: int
    précision: int
    informatique: int
    statistiques: int
    communication: int
    créativité: int
    innovation: int
    pédagogie: int
    empathie: int
    patience: int
    relation_client: int
    adaptabilité: int
    travail_equipe: int
    bureau: int
    cryptographie: int
    statut_social: int
    objectif: int
    niveau_etude: int
    horizon: int
    stress_resistance: int
    autonomie: int
    leadership: int
    routine: int
    mobilité: int
    impact_social: int
    esprit_critique: int
    mémoire: int
    abstraction: int
    créativité_extra1: int
    créativité_extra2: int
    technologie: int
    design: int
    gestion_temps: int
    maths: int
    physique: int
    chimie: int
    biologie: int
    histoire_geo: int
    anglais: int
    francais: int
    français_extra1: int
    informatique_extra1: int
    informatique_extra2: int
    innovation_extra1: int
    innovation_extra2: int
    patience_extra: int

class UniversityRecommendation(msgspec.Struct):
    university_id: int
    university_name: str
    program_name: str
    location: str | None
    website: str | None

class PredictionOutput(msgspec.Struct):
    predicted_field: str
    confidence: float | None = None
    recommended_universities: list[UniversityRecommendation] = []
