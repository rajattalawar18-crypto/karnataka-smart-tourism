from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base, SessionLocal
from .seed_data import seed_database
from .routers import destinations, planner, trips, surveys, admin

# Create tables
Base.metadata.create_all(bind=engine)

# Seed database on boot
db = SessionLocal()
try:
    seed_database(db)
finally:
    db.close()

app = FastAPI(
    title="Karnataka Smart Tourism API",
    description="AICTE Academic Project: Karnataka Tourism Promotion – Innovative Approach. Full-stack intelligent tourism planner and destination engine.",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(destinations.router)
app.include_router(planner.router)
app.include_router(trips.router)
app.include_router(surveys.router)
app.include_router(admin.router)

@app.get("/")
def root():
    return {
        "project": "Karnataka Smart Tourism",
        "tagline": "Discover Karnataka. Plan Smarter. Travel Better.",
        "academic_context": "AICTE Project - Karnataka Tourism Promotion: Innovative Approach",
        "status": "Running",
        "docs_url": "/docs"
    }

@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "karnataka-smart-tourism-backend"}
