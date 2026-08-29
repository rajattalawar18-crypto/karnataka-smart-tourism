import json
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_
from ..database import get_db
from ..models import Destination
from ..schemas import DestinationOut, DestinationCreate, DestinationUpdate

router = APIRouter(prefix="/api/destinations", tags=["Destinations"])

def format_destination(dest: Destination) -> dict:
    return {
        "id": dest.id,
        "slug": dest.slug,
        "name": dest.name,
        "district": dest.district,
        "categories": dest.categories,
        "short_description": dest.short_description,
        "detailed_description": dest.detailed_description,
        "why_visit": dest.why_visit,
        "major_attractions": json.loads(dest.major_attractions) if isinstance(dest.major_attractions, str) else dest.major_attractions,
        "things_to_do": json.loads(dest.things_to_do) if isinstance(dest.things_to_do, str) else dest.things_to_do,
        "best_time_to_visit": dest.best_time_to_visit,
        "suggested_duration": dest.suggested_duration,
        "approx_budget_inr": dest.approx_budget_inr,
        "distance_from_bengaluru_km": dest.distance_from_bengaluru_km,
        "travel_options": json.loads(dest.travel_options) if isinstance(dest.travel_options, str) else dest.travel_options,
        "safety_tips": json.loads(dest.safety_tips) if isinstance(dest.safety_tips, str) else dest.safety_tips,
        "responsible_tourism_tips": json.loads(dest.responsible_tourism_tips) if isinstance(dest.responsible_tourism_tips, str) else dest.responsible_tourism_tips,
        "nearby_attractions": json.loads(dest.nearby_attractions) if isinstance(dest.nearby_attractions, str) else dest.nearby_attractions,
        "hero_image": dest.hero_image,
        "gallery_images": json.loads(dest.gallery_images) if isinstance(dest.gallery_images, str) else dest.gallery_images,
        "latitude": dest.latitude,
        "longitude": dest.longitude,
        "google_maps_url": dest.google_maps_url,
        "rating": dest.rating,
        "is_field_study": dest.is_field_study,
        "field_study_notes": dest.field_study_notes,
        "created_at": dest.created_at
    }

@router.get("", response_model=List[DestinationOut])
def get_destinations(
    q: Optional[str] = Query(None, description="Search term across name, district, description, categories, activities"),
    category: Optional[str] = Query(None, description="Filter by category"),
    district: Optional[str] = Query(None, description="Filter by district"),
    max_budget: Optional[int] = Query(None, description="Maximum budget in INR"),
    max_distance: Optional[int] = Query(None, description="Maximum distance from Bengaluru in KM"),
    sort_by: Optional[str] = Query("popular", description="popular, nearest, budget_asc, budget_desc, rating, name"),
    db: Session = Depends(get_db)
):
    query = db.query(Destination)

    if q:
        search = f"%{q.lower()}%"
        query = query.filter(
            or_(
                Destination.name.ilike(search),
                Destination.district.ilike(search),
                Destination.categories.ilike(search),
                Destination.short_description.ilike(search),
                Destination.things_to_do.ilike(search),
                Destination.major_attractions.ilike(search)
            )
        )

    if category and category.lower() != "all":
        query = query.filter(Destination.categories.ilike(f"%{category}%"))

    if district and district.lower() != "all":
        query = query.filter(Destination.district.ilike(f"%{district}%"))

    if max_budget:
        query = query.filter(Destination.approx_budget_inr <= max_budget)

    if max_distance:
        query = query.filter(Destination.distance_from_bengaluru_km <= max_distance)

    destinations = query.all()

    # In-memory sorting for flexible modes
    if sort_by == "nearest":
        destinations.sort(key=lambda d: d.distance_from_bengaluru_km)
    elif sort_by == "budget_asc":
        destinations.sort(key=lambda d: d.approx_budget_inr)
    elif sort_by == "budget_desc":
        destinations.sort(key=lambda d: d.approx_budget_inr, reverse=True)
    elif sort_by == "rating":
        destinations.sort(key=lambda d: d.rating, reverse=True)
    elif sort_by == "name":
        destinations.sort(key=lambda d: d.name)
    else: # popular / default
        destinations.sort(key=lambda d: (d.rating, -d.distance_from_bengaluru_km), reverse=True)

    return [format_destination(d) for d in destinations]

@router.get("/categories")
def get_categories(db: Session = Depends(get_db)):
    all_dests = db.query(Destination).all()
    cat_set = set()
    for d in all_dests:
        for c in d.categories.split(","):
            cleaned = c.strip()
            if cleaned:
                cat_set.add(cleaned)
    return sorted(list(cat_set))

@router.get("/districts")
def get_districts(db: Session = Depends(get_db)):
    districts = db.query(Destination.district).distinct().all()
    return sorted([d[0] for d in districts if d[0]])

@router.get("/{slug_or_id}", response_model=DestinationOut)
def get_destination_detail(slug_or_id: str, db: Session = Depends(get_db)):
    if slug_or_id.isdigit():
        dest = db.query(Destination).filter(Destination.id == int(slug_or_id)).first()
    else:
        dest = db.query(Destination).filter(Destination.slug == slug_or_id).first()

    if not dest:
        raise HTTPException(status_code=404, detail="Destination not found")
    return format_destination(dest)

@router.post("", response_model=DestinationOut)
def create_destination(payload: DestinationCreate, db: Session = Depends(get_db)):
    existing = db.query(Destination).filter(Destination.slug == payload.slug).first()
    if existing:
        raise HTTPException(status_code=400, detail="Slug already exists")

    new_dest = Destination(
        name=payload.name,
        slug=payload.slug,
        district=payload.district,
        categories=payload.categories,
        short_description=payload.short_description,
        detailed_description=payload.detailed_description,
        why_visit=payload.why_visit,
        major_attractions=json.dumps(payload.major_attractions),
        things_to_do=json.dumps(payload.things_to_do),
        best_time_to_visit=payload.best_time_to_visit,
        suggested_duration=payload.suggested_duration,
        approx_budget_inr=payload.approx_budget_inr,
        distance_from_bengaluru_km=payload.distance_from_bengaluru_km,
        travel_options=json.dumps(payload.travel_options),
        safety_tips=json.dumps(payload.safety_tips),
        responsible_tourism_tips=json.dumps(payload.responsible_tourism_tips),
        nearby_attractions=json.dumps(payload.nearby_attractions),
        hero_image=payload.hero_image,
        gallery_images=json.dumps(payload.gallery_images),
        latitude=payload.latitude,
        longitude=payload.longitude,
        google_maps_url=payload.google_maps_url,
        rating=payload.rating,
        is_field_study=payload.is_field_study,
        field_study_notes=payload.field_study_notes
    )
    db.add(new_dest)
    db.commit()
    db.refresh(new_dest)
    return format_destination(new_dest)

@router.put("/{id}", response_model=DestinationOut)
def update_destination(id: int, payload: DestinationUpdate, db: Session = Depends(get_db)):
    dest = db.query(Destination).filter(Destination.id == id).first()
    if not dest:
        raise HTTPException(status_code=404, detail="Destination not found")

    data = payload.dict(exclude_unset=True)
    for key, value in data.items():
        if key in ["major_attractions", "things_to_do", "safety_tips", "responsible_tourism_tips", "nearby_attractions", "gallery_images", "travel_options"]:
            setattr(dest, key, json.dumps(value))
        else:
            setattr(dest, key, value)

    db.commit()
    db.refresh(dest)
    return format_destination(dest)

@router.delete("/{id}")
def delete_destination(id: int, db: Session = Depends(get_db)):
    dest = db.query(Destination).filter(Destination.id == id).first()
    if not dest:
        raise HTTPException(status_code=404, detail="Destination not found")
    db.delete(dest)
    db.commit()
    return {"message": f"Destination '{dest.name}' deleted successfully", "id": id}
