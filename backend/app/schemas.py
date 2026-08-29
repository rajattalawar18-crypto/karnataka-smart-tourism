from datetime import datetime
from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field

class DestinationBase(BaseModel):
    name: str
    slug: str
    district: str
    categories: str
    short_description: str
    detailed_description: str
    why_visit: str
    major_attractions: List[str]
    things_to_do: List[str]
    best_time_to_visit: str
    suggested_duration: str
    approx_budget_inr: int
    distance_from_bengaluru_km: int
    travel_options: Dict[str, str]
    safety_tips: List[str]
    responsible_tourism_tips: List[str]
    nearby_attractions: List[str]
    hero_image: str
    gallery_images: List[str]
    latitude: float
    longitude: float
    google_maps_url: str
    rating: float = 4.5
    is_field_study: bool = True
    field_study_notes: Optional[str] = None

class DestinationCreate(DestinationBase):
    pass

class DestinationUpdate(BaseModel):
    name: Optional[str] = None
    district: Optional[str] = None
    categories: Optional[str] = None
    short_description: Optional[str] = None
    detailed_description: Optional[str] = None
    why_visit: Optional[str] = None
    major_attractions: Optional[List[str]] = None
    things_to_do: Optional[List[str]] = None
    best_time_to_visit: Optional[str] = None
    suggested_duration: Optional[str] = None
    approx_budget_inr: Optional[int] = None
    distance_from_bengaluru_km: Optional[int] = None
    travel_options: Optional[Dict[str, str]] = None
    safety_tips: Optional[List[str]] = None
    responsible_tourism_tips: Optional[List[str]] = None
    nearby_attractions: Optional[List[str]] = None
    hero_image: Optional[str] = None
    gallery_images: Optional[List[str]] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    google_maps_url: Optional[str] = None
    rating: Optional[float] = None
    field_study_notes: Optional[str] = None

class DestinationOut(DestinationBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

# Planner Schemas
class PlannerRequest(BaseModel):
    starting_location: str = "Bengaluru"
    days: int = Field(default=2, ge=1, le=14)
    budget: int = Field(default=3000, ge=500)
    interest: str = "Adventure"
    travel_style: str = "Standard" # Budget, Standard, Comfort

class DayItineraryItem(BaseModel):
    time_slot: str # Morning, Afternoon, Evening
    destination_name: str
    destination_slug: str
    district: str
    activity: str
    suggested_duration: str
    estimated_expense_inr: int
    travel_time: str
    distance_km: int
    tips: str

class DayPlan(BaseModel):
    day_number: int
    title: str
    theme: str
    route_summary: str
    morning: DayItineraryItem
    afternoon: DayItineraryItem
    evening: DayItineraryItem
    day_estimated_expense_inr: int
    stay_recommendation: str

class PlannerResponse(BaseModel):
    title: str
    summary: str
    starting_location: str
    total_days: int
    total_estimated_budget_inr: int
    allocated_budget_inr: int
    interest: str
    travel_style: str
    recommended_destinations: List[Dict[str, Any]]
    itinerary: List[DayPlan]
    budget_breakdown: Dict[str, int]
    sustainability_tip: str

# Trip Schemas
class TripCreate(BaseModel):
    title: str
    traveler_name: str = "Karnataka Explorer"
    starting_location: str = "Bengaluru"
    total_days: int
    approx_budget: int
    interest: str
    travel_style: str
    destinations_list: List[str]
    itinerary_data: List[Dict[str, Any]]

class TripOut(BaseModel):
    id: int
    title: str
    traveler_name: str
    starting_location: str
    total_days: int
    approx_budget: int
    interest: str
    travel_style: str
    destinations_list: List[str]
    itinerary_data: List[Dict[str, Any]]
    created_at: datetime

    class Config:
        from_attributes = True

# Survey Schemas
class SurveyCreate(BaseModel):
    destination_visited: str
    source_channel: str
    visit_reason: str
    liked_most: str
    is_promoted_enough: str
    improvement_suggestions: str
    digital_info_helpful: str
    visitor_type: str = "Tourist"
    rating: int = 5

class SurveyOut(SurveyCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

# Recommendation Schemas
class RecommendationRequest(BaseModel):
    interest: Optional[str] = "All"
    days: Optional[int] = 2
    budget: Optional[int] = 5000
    starting_location: Optional[str] = "Bengaluru"

class ScoredDestination(BaseModel):
    destination: DestinationOut
    score: float
    match_reasons: List[str]
