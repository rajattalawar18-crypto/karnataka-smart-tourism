from typing import List, Dict, Any
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Destination
from ..schemas import PlannerRequest, PlannerResponse, RecommendationRequest, ScoredDestination
from ..planner import calculate_score, generate_day_wise_itinerary
from .destinations import format_destination

router = APIRouter(prefix="/api/planner", tags=["Planner & Recommendations"])

@router.post("/generate", response_model=PlannerResponse)
def generate_itinerary_endpoint(req: PlannerRequest, db: Session = Depends(get_db)):
    all_dests = db.query(Destination).all()
    if not all_dests:
        raise HTTPException(status_code=404, detail="No destinations available in database")

    # Score and rank
    scored = []
    for d in all_dests:
        score, reasons = calculate_score(
            d,
            interest=req.interest,
            days=req.days,
            budget=req.budget,
            starting_location=req.starting_location
        )
        scored.append((score, d, reasons))

    scored.sort(key=lambda x: x[0], reverse=True)

    # Select top candidates (at least 2x days, capped at pool size)
    candidate_count = max(2, min(len(scored), req.days * 2))
    selected_destinations = [x[1] for x in scored[:candidate_count]]

    # Generate day plan
    plan_result = generate_day_wise_itinerary(
        selected_destinations=selected_destinations,
        days=req.days,
        budget=req.budget,
        starting_location=req.starting_location,
        travel_style=req.travel_style,
        interest=req.interest
    )

    # Attach recommended destination summaries
    plan_result["recommended_destinations"] = [
        {
            "destination": format_destination(x[1]),
            "match_score": x[0],
            "match_reasons": x[2]
        }
        for x in scored[:candidate_count]
    ]

    return plan_result

@router.post("/recommendations")
def get_recommendations_endpoint(req: RecommendationRequest, db: Session = Depends(get_db)):
    all_dests = db.query(Destination).all()
    results = []
    for d in all_dests:
        score, reasons = calculate_score(
            d,
            interest=req.interest or "All",
            days=req.days or 2,
            budget=req.budget or 5000,
            starting_location=req.starting_location or "Bengaluru"
        )
        results.append({
            "destination": format_destination(d),
            "score": score,
            "match_reasons": reasons
        })

    results.sort(key=lambda x: x["score"], reverse=True)
    return results
