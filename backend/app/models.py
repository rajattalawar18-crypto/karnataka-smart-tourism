from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, Float, Boolean, DateTime
from .database import Base

class Destination(Base):
    __tablename__ = "destinations"

    id = Column(Integer, primary_key=True, index=True)
    slug = Column(String(100), unique=True, index=True, nullable=False)
    name = Column(String(200), nullable=False, index=True)
    district = Column(String(100), nullable=False, index=True)
    categories = Column(String(300), nullable=False)  # Comma-separated categories
    short_description = Column(Text, nullable=False)
    detailed_description = Column(Text, nullable=False)
    why_visit = Column(Text, nullable=False)
    major_attractions = Column(Text, nullable=False)  # JSON list string
    things_to_do = Column(Text, nullable=False)       # JSON list string
    best_time_to_visit = Column(String(100), nullable=False)
    suggested_duration = Column(String(100), nullable=False)
    approx_budget_inr = Column(Integer, default=1000)
    distance_from_bengaluru_km = Column(Integer, default=50)
    travel_options = Column(Text, nullable=False)     # JSON object string
    safety_tips = Column(Text, nullable=False)        # JSON list string
    responsible_tourism_tips = Column(Text, nullable=False) # JSON list string
    nearby_attractions = Column(Text, nullable=False) # JSON list string
    hero_image = Column(String(500), nullable=False)
    gallery_images = Column(Text, nullable=False)     # JSON list string
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    google_maps_url = Column(String(500), nullable=False)
    rating = Column(Float, default=4.5)
    is_field_study = Column(Boolean, default=True)
    field_study_notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class Trip(Base):
    __tablename__ = "trips"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    traveler_name = Column(String(100), default="Karnataka Explorer")
    starting_location = Column(String(100), default="Bengaluru")
    total_days = Column(Integer, default=2)
    approx_budget = Column(Integer, default=3000)
    interest = Column(String(100), default="General")
    travel_style = Column(String(50), default="Standard")
    destinations_list = Column(Text, default="[]")    # JSON list of destination IDs/slugs
    itinerary_data = Column(Text, nullable=False)      # JSON list of Day objects
    created_at = Column(DateTime, default=datetime.utcnow)

class SurveyResponse(Base):
    __tablename__ = "survey_responses"

    id = Column(Integer, primary_key=True, index=True)
    destination_visited = Column(String(200), nullable=False)
    source_channel = Column(String(100), nullable=False)
    visit_reason = Column(String(200), nullable=False)
    liked_most = Column(Text, nullable=False)
    is_promoted_enough = Column(String(50), nullable=False)
    improvement_suggestions = Column(Text, nullable=False)
    digital_info_helpful = Column(String(50), nullable=False)
    visitor_type = Column(String(50), default="Tourist")
    rating = Column(Integer, default=5)
    created_at = Column(DateTime, default=datetime.utcnow)
