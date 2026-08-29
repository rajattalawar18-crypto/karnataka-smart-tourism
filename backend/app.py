# Karnataka Smart Tourism Backend
import os
import json
import sqlite3
from datetime import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, 'tourism.db')
SEED_PATH = os.path.join(BASE_DIR, 'app', 'seed_data.json')

def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn
def init_db():
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute('''
    CREATE TABLE IF NOT EXISTS destinations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        district TEXT NOT NULL,
        categories TEXT NOT NULL,
        short_description TEXT NOT NULL,
        detailed_description TEXT NOT NULL,
        why_visit TEXT NOT NULL,
        major_attractions TEXT NOT NULL,
        things_to_do TEXT NOT NULL,
        best_time_to_visit TEXT NOT NULL,
        suggested_duration TEXT NOT NULL,
        approx_budget_inr INTEGER DEFAULT 1000,
        distance_from_bengaluru_km INTEGER DEFAULT 50,
        travel_options TEXT NOT NULL,
        safety_tips TEXT NOT NULL,
        responsible_tourism_tips TEXT NOT NULL,
        nearby_attractions TEXT NOT NULL,
        hero_image TEXT NOT NULL,
        gallery_images TEXT NOT NULL,
        latitude REAL NOT NULL,
        longitude REAL NOT NULL,
        google_maps_url TEXT NOT NULL,
        rating REAL DEFAULT 4.7,
        is_field_study INTEGER DEFAULT 1,
        field_study_notes TEXT,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
    ''')

    cursor.execute('''
    CREATE TABLE IF NOT EXISTS trips (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        traveler_name TEXT DEFAULT 'Karnataka Explorer',
        starting_location TEXT DEFAULT 'Bengaluru',
        total_days INTEGER DEFAULT 2,
        approx_budget INTEGER DEFAULT 3000,
        interest TEXT DEFAULT 'General',
        travel_style TEXT DEFAULT 'Standard',
        destinations_list TEXT DEFAULT '[]',
        itinerary_data TEXT NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
    ''')

    cursor.execute('''
    CREATE TABLE IF NOT EXISTS survey_responses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        destination_visited TEXT NOT NULL,
        source_channel TEXT NOT NULL,
        visit_reason TEXT NOT NULL,
        liked_most TEXT NOT NULL,
        is_promoted_enough TEXT NOT NULL,
        improvement_suggestions TEXT NOT NULL,
        digital_info_helpful TEXT NOT NULL,
        visitor_type TEXT DEFAULT 'Tourist',
        rating INTEGER DEFAULT 5,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
    ''')
    conn.commit()

    cursor.execute('SELECT COUNT(*) FROM destinations')
    dest_count = cursor.fetchone()[0]
    if dest_count == 0 and os.path.exists(SEED_PATH):
        with open(SEED_PATH, 'r', encoding='utf-8') as f_seed:
            seed = json.load(f_seed)
        for d in seed.get('destinations', []):
            cursor.execute('''
            INSERT INTO destinations (
                slug, name, district, categories, short_description, detailed_description,
                why_visit, major_attractions, things_to_do, best_time_to_visit,
                suggested_duration, approx_budget_inr, distance_from_bengaluru_km,
                travel_options, safety_tips, responsible_tourism_tips, nearby_attractions,
                hero_image, gallery_images, latitude, longitude, google_maps_url,
                rating, is_field_study, field_study_notes
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (
                d['slug'], d['name'], d['district'], d['categories'],
                d['short_description'], d['detailed_description'], d['why_visit'],
                json.dumps(d['major_attractions']), json.dumps(d['things_to_do']),
                d['best_time_to_visit'], d['suggested_duration'], d['approx_budget_inr'],
                d['distance_from_bengaluru_km'], json.dumps(d['travel_options']),
                json.dumps(d['safety_tips']), json.dumps(d['responsible_tourism_tips']),
                json.dumps(d['nearby_attractions']), d['hero_image'],
                json.dumps(d['gallery_images']), d['latitude'], d['longitude'],
                d['google_maps_url'], d.get('rating', 4.7), 1 if d.get('is_field_study', True) else 0,
                d.get('field_study_notes', '')
            ))
        for s in seed.get('surveys', []):
            cursor.execute('''
            INSERT INTO survey_responses (
                destination_visited, source_channel, visit_reason, liked_most,
                is_promoted_enough, improvement_suggestions, digital_info_helpful,
                visitor_type, rating
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (
                s['destination_visited'], s['source_channel'], s['visit_reason'],
                s['liked_most'], s['is_promoted_enough'], s['improvement_suggestions'],
                s['digital_info_helpful'], s.get('visitor_type', 'Tourist'), s.get('rating', 5)
            ))
        conn.commit()
        print('Pre-seeded 12 Karnataka destinations and sample surveys.')
    conn.close()

def dict_from_row(row):
    d = dict(row)
    for field in ['major_attractions', 'things_to_do', 'travel_options', 'safety_tips', 'responsible_tourism_tips', 'nearby_attractions', 'gallery_images']:
        if field in d and isinstance(d[field], str):
            try:
                d[field] = json.loads(d[field])
            except Exception:
                pass
    if 'is_field_study' in d:
        d['is_field_study'] = bool(d['is_field_study'])
    return d
@app.route('/api/destinations', methods=['GET'])
def get_destinations():
    conn = get_db()
    cursor = conn.cursor()
    
    q = request.args.get('q', '').strip().lower()
    category = request.args.get('category', '').strip()
    district = request.args.get('district', '').strip()
    max_budget = request.args.get('max_budget', type=int)
    max_distance = request.args.get('max_distance', type=int)
    sort_by = request.args.get('sort_by', 'popular')

    query = 'SELECT * FROM destinations WHERE 1=1'
    params = []

    if q:
        search = f'%{q}%'
        query += ' AND (LOWER(name) LIKE ? OR LOWER(district) LIKE ? OR LOWER(categories) LIKE ? OR LOWER(short_description) LIKE ? OR LOWER(things_to_do) LIKE ? OR LOWER(major_attractions) LIKE ?)'
        params.extend([search, search, search, search, search, search])

    if category and category.lower() != 'all':
        query += ' AND LOWER(categories) LIKE ?'
        params.append(f'%{category.lower()}%')

    if district and district.lower() != 'all':
        query += ' AND LOWER(district) LIKE ?'
        params.append(f'%{district.lower()}%')

    if max_budget:
        query += ' AND approx_budget_inr <= ?'
        params.append(max_budget)

    if max_distance:
        query += ' AND distance_from_bengaluru_km <= ?'
        params.append(max_distance)

    cursor.execute(query, params)
    rows = cursor.fetchall()
    destinations = [dict_from_row(r) for r in rows]
    conn.close()

    if sort_by == 'nearest':
        destinations.sort(key=lambda x: x['distance_from_bengaluru_km'])
    elif sort_by == 'budget_asc':
        destinations.sort(key=lambda x: x['approx_budget_inr'])
    elif sort_by == 'budget_desc':
        destinations.sort(key=lambda x: x['approx_budget_inr'], reverse=True)
    elif sort_by == 'rating':
        destinations.sort(key=lambda x: x['rating'], reverse=True)
    elif sort_by == 'name':
        destinations.sort(key=lambda x: x['name'])
    else:
        destinations.sort(key=lambda x: (x['rating'], -x['distance_from_bengaluru_km']), reverse=True)

    return jsonify(destinations)

@app.route('/api/destinations/categories', methods=['GET'])
def get_categories():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('SELECT categories FROM destinations')
    rows = cursor.fetchall()
    conn.close()

    cats = set()
    for r in rows:
        for c in r['categories'].split(','):
            cleaned = c.strip()
            if cleaned:
                cats.add(cleaned)
    return jsonify(sorted(list(cats)))

@app.route('/api/destinations/districts', methods=['GET'])
def get_districts():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('SELECT DISTINCT district FROM destinations ORDER BY district ASC')
    rows = cursor.fetchall()
    conn.close()
    return jsonify([r['district'] for r in rows if r['district']])

@app.route('/api/destinations/<slug_or_id>', methods=['GET'])
def get_destination_detail(slug_or_id):
    conn = get_db()
    cursor = conn.cursor()
    if slug_or_id.isdigit():
        cursor.execute('SELECT * FROM destinations WHERE id = ?', (int(slug_or_id),))
    else:
        cursor.execute('SELECT * FROM destinations WHERE slug = ?', (slug_or_id,))
    row = cursor.fetchone()
    conn.close()

    if not row:
        return jsonify({'error': 'Destination not found'}), 404
    return jsonify(dict_from_row(row))

@app.route('/api/destinations', methods=['POST'])
def create_destination():
    data = request.get_json() or {}
    slug = data.get('slug')
    if not slug:
        slug = data.get('name', 'destination').lower().replace(' ', '-').replace("'", '')
    
    conn = get_db()
    cursor = conn.cursor()
    try:
        cursor.execute('''
        INSERT INTO destinations (
            slug, name, district, categories, short_description, detailed_description,
            why_visit, major_attractions, things_to_do, best_time_to_visit,
            suggested_duration, approx_budget_inr, distance_from_bengaluru_km,
            travel_options, safety_tips, responsible_tourism_tips, nearby_attractions,
            hero_image, gallery_images, latitude, longitude, google_maps_url,
            rating, is_field_study, field_study_notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            slug, data.get('name', ''), data.get('district', 'Bengaluru'),
            data.get('categories', 'Nature'), data.get('short_description', ''),
            data.get('detailed_description', ''), data.get('why_visit', ''),
            json.dumps(data.get('major_attractions', [])), json.dumps(data.get('things_to_do', [])),
            data.get('best_time_to_visit', 'October to March'), data.get('suggested_duration', 'Half Day'),
            data.get('approx_budget_inr', 1000), data.get('distance_from_bengaluru_km', 50),
            json.dumps(data.get('travel_options', {})), json.dumps(data.get('safety_tips', [])),
            json.dumps(data.get('responsible_tourism_tips', [])), json.dumps(data.get('nearby_attractions', [])),
            data.get('hero_image', 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80'),
            json.dumps(data.get('gallery_images', [])), data.get('latitude', 12.9716),
            data.get('longitude', 77.5946), data.get('google_maps_url', 'https://maps.google.com'),
            data.get('rating', 4.5), 1 if data.get('is_field_study', False) else 0,
            data.get('field_study_notes', '')
        ))
        conn.commit()
        new_id = cursor.lastrowid
        cursor.execute('SELECT * FROM destinations WHERE id = ?', (new_id,))
        new_row = cursor.fetchone()
        conn.close()
        return jsonify(dict_from_row(new_row)), 201
    except sqlite3.IntegrityError:
        conn.close()
        return jsonify({'error': 'Destination with this slug already exists'}), 400

@app.route('/api/destinations/<int:dest_id>', methods=['PUT'])
def update_destination(dest_id):
    data = request.get_json() or {}
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM destinations WHERE id = ?', (dest_id,))
    existing = cursor.fetchone()
    if not existing:
        conn.close()
        return jsonify({'error': 'Destination not found'}), 404

    d = dict(existing)
    for k, v in data.items():
        if k in ['major_attractions', 'things_to_do', 'safety_tips', 'responsible_tourism_tips', 'nearby_attractions', 'gallery_images', 'travel_options']:
            d[k] = json.dumps(v)
        elif k == 'is_field_study':
            d[k] = 1 if v else 0
        else:
            d[k] = v

    cursor.execute('''
    UPDATE destinations SET
        name = ?, district = ?, categories = ?, short_description = ?,
        detailed_description = ?, why_visit = ?, major_attractions = ?,
        things_to_do = ?, best_time_to_visit = ?, suggested_duration = ?,
        approx_budget_inr = ?, distance_from_bengaluru_km = ?, travel_options = ?,
        safety_tips = ?, responsible_tourism_tips = ?, nearby_attractions = ?,
        hero_image = ?, gallery_images = ?, latitude = ?, longitude = ?,
        google_maps_url = ?, rating = ?, is_field_study = ?, field_study_notes = ?
    WHERE id = ?
    ''', (
        d['name'], d['district'], d['categories'], d['short_description'],
        d['detailed_description'], d['why_visit'], d['major_attractions'],
        d['things_to_do'], d['best_time_to_visit'], d['suggested_duration'],
        d['approx_budget_inr'], d['distance_from_bengaluru_km'], d['travel_options'],
        d['safety_tips'], d['responsible_tourism_tips'], d['nearby_attractions'],
        d['hero_image'], d['gallery_images'], d['latitude'], d['longitude'],
        d['google_maps_url'], d['rating'], d['is_field_study'], d['field_study_notes'],
        dest_id
    ))
    conn.commit()
    cursor.execute('SELECT * FROM destinations WHERE id = ?', (dest_id,))
    updated_row = cursor.fetchone()
    conn.close()
    return jsonify(dict_from_row(updated_row))

@app.route('/api/destinations/<int:dest_id>', methods=['DELETE'])
def delete_destination(dest_id):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('SELECT name FROM destinations WHERE id = ?', (dest_id,))
    row = cursor.fetchone()
    if not row:
        conn.close()
        return jsonify({'error': 'Destination not found'}), 404
    name = row['name']
    cursor.execute('DELETE FROM destinations WHERE id = ?', (dest_id,))
    conn.commit()
    conn.close()
    return jsonify({'message': f"Destination '{name}' deleted successfully", 'id': dest_id})
def score_destination(dest, interest, days, budget, starting_location):
    score = 50.0
    match_reasons = []
    dest_cats = [c.strip().lower() for c in dest['categories'].split(',')]
    user_interest = interest.lower() if interest else 'all'

    if user_interest != 'all':
        if user_interest in dest_cats:
            score += 35.0
            match_reasons.append(f"Direct match for '{interest}' category")
        elif any(user_interest in c for c in dest_cats):
            score += 25.0
            match_reasons.append(f"Closely matches '{interest}' theme")
        else:
            if user_interest == 'adventure' and any(k in dest_cats for k in ['nature', 'weekend getaway']):
                score += 15.0
                match_reasons.append('Great outdoor & trekking landscape')
            elif user_interest == 'heritage' and any(k in dest_cats for k in ['spiritual', 'culture']):
                score += 15.0
                match_reasons.append('Rich historical and cultural heritage')
            elif user_interest == 'nature' and any(k in dest_cats for k in ['parks & gardens', 'eco tourism', 'adventure']):
                score += 15.0
                match_reasons.append('Abundant scenic greenery & biodiversity')
            elif user_interest == 'family' and any(k in dest_cats for k in ['parks & gardens', 'nature', 'spiritual']):
                score += 15.0
                match_reasons.append('Family-friendly amenities and gentle pace')
    else:
        score += 20.0
        match_reasons.append('Top curated Karnataka highlight')

    dist = dest['distance_from_bengaluru_km']
    if starting_location.lower() in ['hubballi', 'belagavi', 'goa', 'dharwad'] and dest['district'] == 'Uttara Kannada':
        dist = 80

    if days == 1:
        if dist <= 80:
            score += 25.0
            match_reasons.append(f'Ideal day-trip distance ({dist} km from Bengaluru)')
        elif dist <= 160:
            score += 10.0
            match_reasons.append('Feasible full-day outing')
        else:
            score -= 30.0
    elif days == 2:
        if dist <= 180:
            score += 25.0
            match_reasons.append('Perfect weekend getaway range')
        elif dist <= 300:
            score += 15.0
        else:
            score -= 10.0
    else:
        if dist > 200:
            score += 25.0
            match_reasons.append(f'Excellent multi-day immersion destination ({dist} km)')
        else:
            score += 15.0
            match_reasons.append('Easily combined into multi-stop regional circuit')

    daily_budget = budget / max(days, 1)
    if dest['approx_budget_inr'] <= daily_budget * 1.2:
        score += 20.0
        match_reasons.append(f"Fits budget well (approx ₹{dest['approx_budget_inr']}/person)")
    else:
        score += 5.0

    if dest.get('rating'):
        score += (dest['rating'] - 4.0) * 10

    final_score = min(100.0, max(10.0, round(score, 1)))
    return final_score, match_reasons

@app.route('/api/planner/recommendations', methods=['POST'])
def get_recommendations():
    data = request.get_json() or {}
    interest = data.get('interest', 'All')
    days = data.get('days', 2)
    budget = data.get('budget', 5000)
    starting_location = data.get('starting_location', 'Bengaluru')

    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM destinations')
    rows = cursor.fetchall()
    conn.close()

    destinations = [dict_from_row(r) for r in rows]
    scored = []
    for d in destinations:
        score, reasons = score_destination(d, interest, days, budget, starting_location)
        scored.append({
            'destination': d,
            'score': score,
            'match_reasons': reasons
        })
    scored.sort(key=lambda x: x['score'], reverse=True)
    return jsonify(scored)

@app.route('/api/planner/generate', methods=['POST'])
def generate_itinerary():
    data = request.get_json() or {}
    starting_location = data.get('starting_location', 'Bengaluru')
    days = max(1, min(14, int(data.get('days', 2))))
    budget = max(500, int(data.get('budget', 3000)))
    interest = data.get('interest', 'Adventure')
    travel_style = data.get('travel_style', 'Standard')

    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM destinations')
    rows = cursor.fetchall()
    conn.close()

    destinations = [dict_from_row(r) for r in rows]
    scored = []
    for d in destinations:
        score, reasons = score_destination(d, interest, days, budget, starting_location)
        scored.append((score, d, reasons))
    scored.sort(key=lambda x: x[0], reverse=True)

    candidate_count = max(2, min(len(scored), days * 2))
    selected_destinations = [x[1] for x in scored[:candidate_count]]

    style_multipliers = {'Budget': 0.8, 'Standard': 1.0, 'Comfort': 1.4}
    multiplier = style_multipliers.get(travel_style, 1.0)

    cluster_order = [
        ['nandi-hills', 'bhoga-nandishwara-temple'],
        ['shivagange-betta', 'mandaragiri-hills', 'siddaganga-mutt'],
        ['ramadevara-betta', 'pyramid-valley'],
        ['lalbagh-botanical-garden', 'cubbon-park'],
        ['shravanabelagola'],
        ['dandeli', 'gokarna']
    ]

    dest_pool = list(selected_destinations)
    assigned_destinations = []
    for cluster in cluster_order:
        matching = [d for d in dest_pool if d['slug'] in cluster]
        if matching:
            assigned_destinations.extend(matching)
            for m in matching:
                dest_pool.remove(m)
    assigned_destinations.extend(dest_pool)

    itinerary_days = []
    total_est_cost = 0

    for d_num in range(1, days + 1):
        if not assigned_destinations:
            assigned_destinations = list(selected_destinations)

        primary = assigned_destinations.pop(0) if assigned_destinations else selected_destinations[0]
        secondary = assigned_destinations.pop(0) if assigned_destinations else None

        p_attractions = primary.get('major_attractions', [])
        p_things = primary.get('things_to_do', [])
        p_safety = primary.get('safety_tips', [])

        s_attractions = secondary.get('major_attractions', []) if secondary else p_attractions
        s_things = secondary.get('things_to_do', []) if secondary else p_things

        day_cost = int(primary.get('approx_budget_inr', 800) * multiplier + (secondary.get('approx_budget_inr', 400) * 0.6 * multiplier if secondary else 300))
        total_est_cost += day_cost

        morning_item = {
            'time_slot': 'Morning (06:30 AM - 11:30 AM)',
            'destination_name': primary['name'],
            'destination_slug': primary['slug'],
            'district': primary['district'],
            'activity': f"Travel from {starting_location if d_num == 1 else 'Local Stay'} to {primary['name']}. {p_things[0] if p_things else 'Scenic morning exploration'}",
            'suggested_duration': '3 - 4 Hours',
            'estimated_expense_inr': int(day_cost * 0.35),
            'travel_time': f"{max(1, round(primary['distance_from_bengaluru_km'] / 45))} - {max(2, round(primary['distance_from_bengaluru_km'] / 35))} hrs",
            'distance_km': primary['distance_from_bengaluru_km'] if d_num == 1 else 25,
            'tips': p_safety[0] if p_safety else 'Start early to avoid peak afternoon sun.'
        }

        target_afternoon = secondary if secondary else primary
        afternoon_item = {
            'time_slot': 'Afternoon (12:00 PM - 04:30 PM)',
            'destination_name': target_afternoon['name'],
            'destination_slug': target_afternoon['slug'],
            'district': target_afternoon['district'],
            'activity': f"Authentic regional lunch, followed by exploring {s_attractions[0] if s_attractions else 'attractions'}. {s_things[1] if len(s_things) > 1 else 'Photography and cultural walks'}",
            'suggested_duration': '2.5 - 3.5 Hours',
            'estimated_expense_inr': int(day_cost * 0.40),
            'travel_time': '30 - 45 mins between spots',
            'distance_km': 15 if secondary else 0,
            'tips': 'Try local Karnataka delicacies (Ragi Mudde, Bisi Bele Bath, Neer Dosa).'
        }

        evening_item = {
            'time_slot': 'Evening (05:00 PM - 08:30 PM)',
            'destination_name': f"{primary['name']} Surroundings",
            'destination_slug': primary['slug'],
            'district': primary['district'],
            'activity': f"Sunset viewpoints, local handicraft exploration, and {'return journey to ' + starting_location if d_num == days else 'checking into accommodation'}.",
            'suggested_duration': '2 - 3 Hours',
            'estimated_expense_inr': int(day_cost * 0.25),
            'travel_time': '1 - 2 hrs',
            'distance_km': primary['distance_from_bengaluru_km'] if d_num == days else 10,
            'tips': 'Support local artisans and maintain clean surroundings.'
        }

        stay_types = {
            'Budget': 'Recommended: Certified eco-homestay, clean KSTDC Mayura hotel, or youth hostel.',
            'Standard': 'Recommended: Comfortable 3-star boutique resort or nature stay with local dining.',
            'Comfort': 'Recommended: Premium heritage resort, luxury plantation stay, or beachside villa.'
        }

        day_title = f"Day {d_num}: {primary['name']}" + (f" & {secondary['name']}" if secondary and secondary['name'] != primary['name'] else " Immersion")

        itinerary_days.append({
            'day_number': d_num,
            'title': day_title,
            'theme': f"{primary['district']} Circuit ({primary['categories'].split(',')[0]})",
            'route_summary': f"{starting_location if d_num == 1 else 'Local Stay'} ➔ {primary['name']}" + (f" ➔ {secondary['name']}" if secondary and secondary['name'] != primary['name'] else ""),
            'morning': morning_item,
            'afternoon': afternoon_item,
            'evening': evening_item,
            'day_estimated_expense_inr': day_cost,
            'stay_recommendation': stay_types.get(travel_style, stay_types['Standard'])
        })

    breakdown = {
        'transport': int(total_est_cost * 0.35),
        'accommodation': int(total_est_cost * 0.30) if days > 1 else 0,
        'food_beverages': int(total_est_cost * 0.22),
        'activities_entry': int(total_est_cost * 0.13)
    }

    sustainability_tips = [
        'Carry a reusable metal water bottle to eliminate single-use plastics on holy trails.',
        'Hire local certified Karnataka tourism guides to directly support native village economies.',
        'Respect heritage monument sanctity and stay on designated paths.',
        'Purchase genuine GI-tagged Channapatna toys, Mysore silk, or organic honey directly from artisans.'
    ]

    return jsonify({
        'title': f'{days}-Day {interest} Expedition from {starting_location}',
        'summary': f'A personalized {days}-day Karnataka itinerary emphasizing {interest.lower()} exploration, scenic routes, cultural landmarks, and local gastronomic heritage.',
        'starting_location': starting_location,
        'total_days': days,
        'total_estimated_budget_inr': total_est_cost,
        'allocated_budget_inr': budget,
        'interest': interest,
        'travel_style': travel_style,
        'recommended_destinations': [
            {
                'destination': x[1],
                'match_score': x[0],
                'match_reasons': x[2]
            }
            for x in scored[:candidate_count]
        ],
        'itinerary': itinerary_days,
        'budget_breakdown': breakdown,
        'sustainability_tip': sustainability_tips[(days + len(interest)) % len(sustainability_tips)]
    })
@app.route('/api/trips', methods=['GET'])
def list_trips():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM trips ORDER BY created_at DESC')
    rows = cursor.fetchall()
    conn.close()

    trips = []
    for r in rows:
        t = dict(r)
        try:
            t['destinations_list'] = json.loads(t['destinations_list'])
            t['itinerary_data'] = json.loads(t['itinerary_data'])
        except Exception:
            pass
        trips.append(t)
    return jsonify(trips)

@app.route('/api/trips', methods=['POST'])
def create_trip():
    data = request.get_json() or {}
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('''
    INSERT INTO trips (
        title, traveler_name, starting_location, total_days,
        approx_budget, interest, travel_style, destinations_list, itinerary_data
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', (
        data.get('title', 'My Karnataka Trip'),
        data.get('traveler_name', 'Karnataka Explorer'),
        data.get('starting_location', 'Bengaluru'),
        data.get('total_days', 2),
        data.get('approx_budget', 3000),
        data.get('interest', 'Adventure'),
        data.get('travel_style', 'Standard'),
        json.dumps(data.get('destinations_list', [])),
        json.dumps(data.get('itinerary_data', []))
    ))
    conn.commit()
    new_id = cursor.lastrowid
    cursor.execute('SELECT * FROM trips WHERE id = ?', (new_id,))
    row = cursor.fetchone()
    conn.close()

    t = dict(row)
    t['destinations_list'] = json.loads(t['destinations_list'])
    t['itinerary_data'] = json.loads(t['itinerary_data'])
    return jsonify(t), 201

@app.route('/api/trips/<int:trip_id>', methods=['DELETE'])
def delete_trip(trip_id):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('DELETE FROM trips WHERE id = ?', (trip_id,))
    conn.commit()
    conn.close()
    return jsonify({'message': 'Trip deleted successfully', 'id': trip_id})

@app.route('/api/surveys', methods=['GET'])
def get_surveys():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM survey_responses ORDER BY created_at DESC')
    rows = cursor.fetchall()
    conn.close()
    return jsonify([dict(r) for r in rows])

@app.route('/api/surveys', methods=['POST'])
def submit_survey():
    data = request.get_json() or {}
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('''
    INSERT INTO survey_responses (
        destination_visited, source_channel, visit_reason, liked_most,
        is_promoted_enough, improvement_suggestions, digital_info_helpful,
        visitor_type, rating
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', (
        data.get('destination_visited', 'Nandi Hills'),
        data.get('source_channel', 'Social Media'),
        data.get('visit_reason', 'Trekking and Nature'),
        data.get('liked_most', 'Scenic viewpoints and fresh air'),
        data.get('is_promoted_enough', 'Needs Better Promotion'),
        data.get('improvement_suggestions', 'Digital visitor guide and QR codes'),
        data.get('digital_info_helpful', 'Very Helpful'),
        data.get('visitor_type', 'Student'),
        data.get('rating', 5)
    ))
    conn.commit()
    new_id = cursor.lastrowid
    cursor.execute('SELECT * FROM survey_responses WHERE id = ?', (new_id,))
    row = cursor.fetchone()
    conn.close()
    return jsonify(dict(row)), 201

@app.route('/api/surveys/statistics', methods=['GET'])
def get_survey_statistics():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('SELECT COUNT(*) FROM survey_responses')
    total = cursor.fetchone()[0]
    if total == 0:
        conn.close()
        return jsonify({'total_responses': 0, 'avg_rating': 5.0, 'promotion_perception': [], 'digital_helpfulness': [], 'visitor_types': [], 'top_visited': []})

    cursor.execute('SELECT is_promoted_enough, COUNT(*) FROM survey_responses GROUP BY is_promoted_enough')
    promo_stats = [{'name': r[0], 'value': r[1]} for r in cursor.fetchall()]

    cursor.execute('SELECT digital_info_helpful, COUNT(*) FROM survey_responses GROUP BY digital_info_helpful')
    digital_stats = [{'name': r[0], 'value': r[1]} for r in cursor.fetchall()]

    cursor.execute('SELECT visitor_type, COUNT(*) FROM survey_responses GROUP BY visitor_type')
    visitor_stats = [{'name': r[0], 'value': r[1]} for r in cursor.fetchall()]

    cursor.execute('SELECT destination_visited, COUNT(*) as count FROM survey_responses GROUP BY destination_visited ORDER BY count DESC LIMIT 6')
    visited_stats = [{'name': r[0], 'count': r[1]} for r in cursor.fetchall()]

    cursor.execute('SELECT AVG(rating) FROM survey_responses')
    avg_rating = round(cursor.fetchone()[0] or 4.8, 1)

    conn.close()
    return jsonify({
        'total_responses': total,
        'avg_rating': avg_rating,
        'promotion_perception': promo_stats,
        'digital_helpfulness': digital_stats,
        'visitor_types': visitor_stats,
        'top_visited': visited_stats
    })

@app.route('/api/admin/stats', methods=['GET'])
def get_admin_stats():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('SELECT COUNT(*) FROM destinations')
    total_dests = cursor.fetchone()[0]

    cursor.execute('SELECT COUNT(*) FROM destinations WHERE is_field_study = 1')
    field_count = cursor.fetchone()[0]

    cursor.execute('SELECT COUNT(DISTINCT district) FROM destinations')
    districts_count = cursor.fetchone()[0]

    cursor.execute('SELECT COUNT(*) FROM trips')
    total_trips = cursor.fetchone()[0]

    cursor.execute('SELECT COUNT(*) FROM survey_responses')
    total_surveys = cursor.fetchone()[0]

    cursor.execute('SELECT AVG(approx_budget_inr) FROM destinations')
    avg_budget = round(cursor.fetchone()[0] or 0)
    conn.close()

    return jsonify({
        'total_destinations': total_dests,
        'field_study_count': field_count,
        'districts_covered': districts_count,
        'total_saved_trips': total_trips,
        'total_surveys': total_surveys,
        'average_destination_budget_inr': avg_budget,
        'status': 'System Healthy & Online'
    })

@app.route('/api/admin/reset-demo-data', methods=['POST'])
def reset_demo_data():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('DROP TABLE IF EXISTS destinations')
    cursor.execute('DROP TABLE IF EXISTS trips')
    cursor.execute('DROP TABLE IF EXISTS survey_responses')
    conn.commit()
    conn.close()
    init_db()
    return jsonify({'message': 'Database reset to initial 12 field study destinations and baseline surveys!'})

@app.route('/', methods=['GET'])
def index():
    return jsonify({
        'project': 'Karnataka Smart Tourism',
        'tagline': 'Discover Karnataka. Plan Smarter. Travel Better.',
        'academic_context': 'AICTE Project - Karnataka Tourism Promotion: Innovative Approach',
        'status': 'Running',
        'api_endpoints': [
            '/api/destinations',
            '/api/destinations/categories',
            '/api/destinations/districts',
            '/api/planner/generate',
            '/api/planner/recommendations',
            '/api/trips',
            '/api/surveys',
            '/api/surveys/statistics',
            '/api/admin/stats'
        ]
    })

init_db()

if __name__ == '__main__':
    print('Starting Karnataka Smart Tourism Backend on http://127.0.0.1:8000 ...')
    app.run(host='127.0.0.1', port=8000, debug=True)
