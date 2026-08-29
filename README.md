# 🌿 Karnataka Smart Tourism
### *"Discover Karnataka. Plan Smarter. Travel Better."*

An Academic Full-Stack Web Application based on **"Karnataka Tourism Promotion – Innovative Approach"** (AICTE Project).

---

## 🌟 Executive Summary & Academic Purpose
Karnataka is endowed with immense cultural, natural, spiritual, and adventure heritage. However, domestic and international tourists often experience significant planning friction—ranging from fragmented information and lack of realistic day-wise itineraries to difficulty in discovering lesser-known historical and eco-tourism sites.

**Karnataka Smart Tourism** is a working, full-stack digital platform engineered to promote Karnataka tourism through:
1. **Personalized Karnataka Tourism Planner**: Generates deterministic, geographically clustered day-wise schedules (Morning, Afternoon, Evening) matching user starting location, available days, budget in Indian Rupees (₹), and travel style—without generating fake places.
2. **12 Visited Field Study Destinations**: Detailed, on-ground verified destination records featuring authentic heritage notes, travel routes, budget metrics, safety guidelines, and responsible tourism directives.
3. **Smart Recommendation Engine**: Transparent, multi-criteria algorithmic scoring calculating match percentages based on category alignment, regional proximity, and budget feasibility.
4. **Touchless Digital QR Guide System**: Client-side QR code generator enabling travelers to scan and access on-site heritage notes and safety guidelines on mobile devices.
5. **Interactive Trip Cost Estimator**: Dynamic slider-based budget calculator modeling transport, homestays, meals, and adventure activity expenses in Indian Rupees (₹).
6. **Responsible Tourism & Local Economic Support Charter**: Ethical travel directives preserving plastic-free eco zones and channeling tourist spending to certified native guides, homestays, and GI-tagged crafts (Channapatna toys, Mysore silk, Bidriware).
7. **Visitor Perception Survey & Live Analytics**: 6-question research survey evaluating visitor satisfaction and digital signage requirements with real-time community charts.
8. **Admin Control Panel**: Full CRUD operations for destination records, survey response inspection, and demonstration data reset.

---

## 🏛️ The 12 On-Ground Researched Destinations

All 12 destinations are pre-populated and verified in the database:

| # | Destination | District | Categories | Highlights |
|---|---|---|---|---|
| 1 | **Shivagange Betta** | Tumakuru | Adventure, Heritage, Spiritual | 1368m peak resembling Shivalinga, Olakal Theertha holy spring, rock-cut shrines, 4-hour trek. |
| 2 | **Lalbagh Botanical Garden** | Bengaluru Urban | Nature, Eco, Botanical, Family | 240-acre garden commissioned by Hyder Ali, historic Glass House, Kempegowda Tower on 3-billion-year-old rock. |
| 3 | **Cubbon Park** | Bengaluru Urban | Nature, Parks, Heritage, Family | 300-acre green lung with 6,000+ trees, Attara Kacheri (High Court), Seshadri Iyer Memorial Hall. |
| 4 | **Nandi Hills** | Chikkaballapura | Nature, Heritage, Adventure | 1478m hill fortress, panoramic sea of clouds sunrise, Tipu Sultan's summer retreat, Tipu Drop. |
| 5 | **Bhoga Nandishwara Temple** | Chikkaballapura | Heritage, Spiritual, Architecture | 9th-century Nolamba/Chola/Hoysala temple complex at base of Nandi Hills with ornate stepped kalyani tank. |
| 6 | **Mandaragiri Hills (Basadi Betta)** | Tumakuru | Heritage, Spiritual, Nature | 435-step hillock with 12th-century Jain basadis, unique peacock feather (Pinchi) temple dome, Mydala lake. |
| 7 | **Siddaganga Mutt** | Tumakuru | Spiritual, Culture, Pilgrimage | Renowned humanitarian & educational center providing free food (Dasoha), education, and shelter to thousands. |
| 8 | **Shravanabelagola** | Hassan | Heritage, Spiritual, Monolithic | World's tallest monolithic freestanding statue of Lord Bahubali (57 ft) carved from a single granite block in 981 CE. |
| 9 | **Ramadevara Betta** | Ramanagara | Adventure, Wildlife, Cinema | India's only Vulture Sanctuary, 400-step trek, dramatic granite boulders famous for filming Bollywood classic *Sholay*. |
| 10 | **Pyramid Valley International** | Bengaluru Rural | Wellness, Spiritual, Meditation | World's largest meditational pyramid (Maitreya-Buddha Pyramid, 102 ft tall), zero-cost serene meditation center. |
| 11 | **Dandeli** | Uttara Kannada | Adventure, Nature, Wildlife, Eco | Whitewater rafting on Kali River, Dandeli Wildlife Sanctuary, hornbills, Supa Dam, dense Western Ghats canopy. |
| 12 | **Gokarna** | Uttara Kannada | Beach, Coastal, Spiritual, Heritage | Pristine Arabian Sea coastline (Om Beach, Kudle Beach, Half Moon Beach) & 4th-century Mahabaleshwara temple. |

---

## 🛠️ Technology Stack & Architecture

- **Frontend**:
  - React 18 with Vite
  - Tailwind CSS (Karnataka palette: `kar-yellow`, `kar-red`, `kar-forest`, `kar-slate`)
  - Lucide React (feather icons)
  - React Router DOM v6
  - Leaflet & React-Leaflet (OpenStreetMap zero-paid API maps)
  - QRCode React (`qrcode.react`)
  - Recharts (Community survey analytics charts)
  - Canvas Confetti
- **Backend**:
  - Python 3.10+ / Flask
  - Flask-CORS (Cross-Origin Resource Sharing middleware)
  - SQLite3 (Relational persistence with `destinations`, `trips`, `surveys` tables)
- **Zero Paid API Footprint**:
  - No Google Maps API key required (uses Leaflet + OpenStreetMap)
  - No OpenAI API billing required (uses fast deterministic clustering & scoring algorithm)
  - Client-side touchless QR generation

---

## 🚀 Getting Started

### Prerequisites
- Python 3.10 or higher
- Node.js 18 or higher (Node 20+ recommended)
- Git (optional)

### 1. Backend Setup & Run
```bash
# Navigate to backend
cd backend

# Install dependencies
pip install -r requirements.txt

# Run Flask server (starts on http://127.0.0.1:8000)
python app.py
```

### 2. Frontend Setup & Run
```bash
# Navigate to frontend in a new terminal
cd frontend

# Install dependencies
npm install

# Start Vite dev server (starts on http://127.0.0.1:5173)
npm run dev
```

Open your browser at **`http://127.0.0.1:5173`** to access the live application!

---

## 📡 REST API Documentation

### Destinations API
- `GET /api/destinations`: List destinations with query filters (`q`, `category`, `district`, `max_budget`, `max_distance`, `sort_by`).
- `GET /api/destinations/<slug_or_id>`: Detailed profile for a single destination.
- `GET /api/destinations/categories`: List unique tourism categories.
- `GET /api/destinations/districts`: List covered Karnataka districts.
- `POST /api/destinations`: Create a new destination (Admin).
- `PUT /api/destinations/<id>`: Update an existing destination.
- `DELETE /api/destinations/<id>`: Delete a destination.

### Smart Trip Planner API
- `POST /api/planner/generate`: Generates personalized morning/afternoon/evening day-wise itinerary matching budget and location.
- `POST /api/planner/recommendations`: Multi-factor ranked destination recommendations with match score breakdown.

### Saved Trips API
- `GET /api/trips`: Retrieve all saved tourist itineraries.
- `POST /api/trips`: Save an itinerary to database & LocalStorage.
- `DELETE /api/trips/<id>`: Delete a saved trip.

### Feedback Surveys API
- `GET /api/surveys`: List visitor perception responses.
- `POST /api/surveys`: Submit a 6-question feedback survey.
- `GET /api/surveys/statistics`: Aggregated statistical metrics for Recharts visualization.

### Admin Panel API
- `GET /api/admin/stats`: High-level system overview.
- `POST /api/admin/reset-demo-data`: Re-seeds the database with initial 12 field study destinations.

---

## 🎓 Academic AICTE Project Details
- **Project Title**: Karnataka Tourism Promotion – Innovative Approach
- **Platform Name**: Karnataka Smart Tourism
- **Tagline**: *"Discover Karnataka. Plan Smarter. Travel Better."*
- **Focus**: Promoting sustainable travel, reducing tourist planning friction, showcasing lesser-known heritage and eco sites, and fostering local community economic growth.
