from typing import List, Dict, Any
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from ..database import get_db
from ..models import SurveyResponse
from ..schemas import SurveyCreate, SurveyOut

router = APIRouter(prefix="/api/surveys", tags=["Tourism Feedback & Surveys"])

@router.get("", response_model=List[SurveyOut])
def get_all_surveys(db: Session = Depends(get_db)):
    return db.query(SurveyResponse).order_by(SurveyResponse.created_at.desc()).all()

@router.post("", response_model=SurveyOut)
def submit_survey(payload: SurveyCreate, db: Session = Depends(get_db)):
    survey = SurveyResponse(
        destination_visited=payload.destination_visited,
        source_channel=payload.source_channel,
        visit_reason=payload.visit_reason,
        liked_most=payload.liked_most,
        is_promoted_enough=payload.is_promoted_enough,
        improvement_suggestions=payload.improvement_suggestions,
        digital_info_helpful=payload.digital_info_helpful,
        visitor_type=payload.visitor_type,
        rating=payload.rating
    )
    db.add(survey)
    db.commit()
    db.refresh(survey)
    return survey

@router.get("/statistics")
def get_survey_statistics(db: Session = Depends(get_db)):
    total_surveys = db.query(SurveyResponse).count()
    if total_surveys == 0:
        return {
            "total_responses": 0,
            "promotion_perception": {},
            "digital_helpfulness": {},
            "visitor_types": {},
            "avg_rating": 5.0,
            "top_visited": []
        }

    # Promotion perception breakdown
    promo_stats = db.query(
        SurveyResponse.is_promoted_enough,
        func.count(SurveyResponse.id)
    ).group_by(SurveyResponse.is_promoted_enough).all()

    # Digital help breakdown
    digital_stats = db.query(
        SurveyResponse.digital_info_helpful,
        func.count(SurveyResponse.id)
    ).group_by(SurveyResponse.digital_info_helpful).all()

    # Visitor type breakdown
    visitor_stats = db.query(
        SurveyResponse.visitor_type,
        func.count(SurveyResponse.id)
    ).group_by(SurveyResponse.visitor_type).all()

    # Top visited
    visited_stats = db.query(
        SurveyResponse.destination_visited,
        func.count(SurveyResponse.id)
    ).group_by(SurveyResponse.destination_visited).order_by(func.count(SurveyResponse.id).desc()).limit(5).all()

    avg_rating = db.query(func.avg(SurveyResponse.rating)).scalar() or 4.8

    return {
        "total_responses": total_surveys,
        "avg_rating": round(float(avg_rating), 1),
        "promotion_perception": [{"name": p[0], "value": p[1]} for p in promo_stats],
        "digital_helpfulness": [{"name": d[0], "value": d[1]} for d in digital_stats],
        "visitor_types": [{"name": v[0], "value": v[1]} for v in visitor_stats],
        "top_visited": [{"name": tv[0], "count": tv[1]} for tv in visited_stats]
    }
