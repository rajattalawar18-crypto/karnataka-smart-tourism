import json
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Trip
from ..schemas import TripCreate, TripOut

router = APIRouter(prefix="/api/trips", tags=["Saved Trips"])

def format_trip(t: Trip) -> dict:
    return {
        "id": t.id,
        "title": t.title,
        "traveler_name": t.traveler_name,
        "starting_location": t.starting_location,
        "total_days": t.total_days,
        "approx_budget": t.approx_budget,
        "interest": t.interest,
        "travel_style": t.travel_style,
        "destinations_list": json.loads(t.destinations_list) if isinstance(t.destinations_list, str) else t.destinations_list,
        "itinerary_data": json.loads(t.itinerary_data) if isinstance(t.itinerary_data, str) else t.itinerary_data,
        "created_at": t.created_at
    }

@router.get("", response_model=List[TripOut])
def list_trips(db: Session = Depends(get_db)):
    trips = db.query(Trip).order_by(Trip.created_at.desc()).all()
    return [format_trip(t) for t in trips]

@router.get("/{id}", response_model=TripOut)
def get_trip(id: int, db: Session = Depends(get_db)):
    trip = db.query(Trip).filter(Trip.id == id).first()
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")
    return format_trip(trip)

@router.post("", response_model=TripOut)
def create_trip(payload: TripCreate, db: Session = Depends(get_db)):
    new_trip = Trip(
        title=payload.title,
        traveler_name=payload.traveler_name,
        starting_location=payload.starting_location,
        total_days=payload.total_days,
        approx_budget=payload.approx_budget,
        interest=payload.interest,
        travel_style=payload.travel_style,
        destinations_list=json.dumps(payload.destinations_list),
        itinerary_data=json.dumps(payload.itinerary_data)
    )
    db.add(new_trip)
    db.commit()
    db.refresh(new_trip)
    return format_trip(new_trip)

@router.delete("/{id}")
def delete_trip(id: int, db: Session = Depends(get_db)):
    trip = db.query(Trip).filter(Trip.id == id).first()
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")
    db.delete(trip)
    db.commit()
    return {"message": "Trip deleted successfully", "id": id}
