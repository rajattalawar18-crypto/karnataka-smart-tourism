from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from ..database import get_db, Base, engine
from ..models import Destination, Trip, SurveyResponse
from ..seed_data import seed_database

router = APIRouter(prefix="/api/admin", tags=["Admin & System"])

@router.get("/stats")
def get_admin_dashboard_stats(db: Session = Depends(get_db)):
    total_destinations = db.query(Destination).count()
    field_study_count = db.query(Destination).filter(Destination.is_field_study == True).count()
    total_trips = db.query(Trip).count()
    total_surveys = db.query(SurveyResponse).count()
    districts_count = db.query(Destination.district).distinct().count()

    avg_budget = db.query(func.avg(Destination.approx_budget_inr)).scalar() or 0

    return {
        "total_destinations": total_destinations,
        "field_study_count": field_study_count,
        "districts_covered": districts_count,
        "total_saved_trips": total_trips,
        "total_surveys": total_surveys,
        "average_destination_budget_inr": round(float(avg_budget)),
        "status": "System Healthy & Online"
    }

@router.post("/reset-demo-data")
def reset_demo_data(db: Session = Depends(get_db)):
    # Drop all and recreate
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    seed_database(db)
    return {"message": "Database reset to initial 12 field study destinations and baseline surveys!"}
