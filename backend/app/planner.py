import json
import math
from typing import List, Dict, Any
from .models import Destination

def get_category_list(categories_str: str) -> List[str]:
    return [c.strip() for c in categories_str.split(",") if c.strip()]

def calculate_score(dest: Destination, interest: str, days: int, budget: int, starting_location: str) -> (float, List[str]):
    score = 50.0
    match_reasons = []
    dest_cats = [c.lower() for c in get_category_list(dest.categories)]
    user_interest = interest.lower() if interest else "all"

    # 1. Interest Match (up to +35 points)
    if user_interest != "all":
        if user_interest in dest_cats:
            score += 35.0
            match_reasons.append(f"Direct match for '{interest}' category")
        elif any(user_interest in c for c in dest_cats):
            score += 25.0
            match_reasons.append(f"Closely aligns with '{interest}' theme")
        else:
            # Partial crossover bonus
            if user_interest == "adventure" and any(k in dest_cats for k in ["nature", "weekend getaway"]):
                score += 15.0
                match_reasons.append("Great outdoor & trekking landscape")
            elif user_interest == "heritage" and any(k in dest_cats for k in ["spiritual", "culture"]):
                score += 15.0
                match_reasons.append("Rich historical and cultural heritage")
            elif user_interest == "nature" and any(k in dest_cats for k in ["parks & gardens", "eco tourism", "adventure"]):
                score += 15.0
                match_reasons.append("Abundant scenic greenery & biodiversity")
            elif user_interest == "family" and any(k in dest_cats for k in ["parks & gardens", "nature", "spiritual"]):
                score += 15.0
                match_reasons.append("Family-friendly amenities and relaxed pace")
    else:
        score += 20.0
        match_reasons.append("Top curated Karnataka highlight")

    # 2. Duration & Distance Fit (up to +25 points)
    dist = dest.distance_from_bengaluru_km
    if starting_location.lower() in ["hubballi", "belagavi", "goa", "dharwad"] and dest.district in ["Uttara Kannada"]:
        dist = 80 # Adjusted distance for northern hubs

    if days == 1:
        if dist <= 80:
            score += 25.0
            match_reasons.append(f"Ideal day-trip distance ({dist} km from Bengaluru)")
        elif dist <= 160:
            score += 10.0
            match_reasons.append("Feasible full-day outing")
        else:
            score -= 30.0 # Long distance for 1 day
    elif days == 2:
        if dist <= 180:
            score += 25.0
            match_reasons.append("Perfect weekend getaway range")
        elif dist <= 300:
            score += 15.0
        else:
            score -= 10.0 # Requires overnight travel
    else: # 3+ days
        if dist > 200:
            score += 25.0
            match_reasons.append(f"Excellent multi-day immersion destination ({dist} km)")
        else:
            score += 15.0
            match_reasons.append("Easily combined into multi-stop regional circuit")

    # 3. Budget Fit (up to +20 points)
    daily_budget = budget / max(days, 1)
    if dest.approx_budget_inr <= daily_budget * 1.2:
        score += 20.0
        match_reasons.append(f"Comfortably fits budget (approx ₹{dest.approx_budget_inr}/person)")
    else:
        score += 5.0
        match_reasons.append("Premium activity options available")

    # 4. Rating Bonus
    if dest.rating:
        score += (dest.rating - 4.0) * 10

    final_score = min(100.0, max(10.0, round(score, 1)))
    return final_score, match_reasons

def generate_day_wise_itinerary(
    selected_destinations: List[Destination],
    days: int,
    budget: int,
    starting_location: str,
    travel_style: str,
    interest: str
) -> Dict[str, Any]:
    
    style_multipliers = {"Budget": 0.8, "Standard": 1.0, "Comfort": 1.4}
    multiplier = style_multipliers.get(travel_style, 1.0)

    # Distribute destinations across days
    itinerary_days = []
    total_est_cost = 0
    dest_pool = list(selected_destinations)

    # Geographic Clusters to make smooth routes
    cluster_order = [
        # Chikkaballapura
        ["nandi-hills", "bhoga-nandishwara-temple"],
        # Tumakuru
        ["shivagange-betta", "mandaragiri-hills", "siddaganga-mutt"],
        # Ramanagara / South BLR
        ["ramadevara-betta", "pyramid-valley"],
        # Central Bengaluru
        ["lalbagh-botanical-garden", "cubbon-park"],
        # Hassan
        ["shravanabelagola"],
        # Coastal / Uttara Kannada
        ["dandeli", "gokarna"]
    ]

    # Organize selected into structured pairs/triplets
    assigned_destinations = []
    for cluster in cluster_order:
        matching_in_cluster = [d for d in dest_pool if d.slug in cluster]
        if matching_in_cluster:
            assigned_destinations.extend(matching_in_cluster)
            for m in matching_in_cluster:
                dest_pool.remove(m)
    # add remaining
    assigned_destinations.extend(dest_pool)

    # Assign to days
    for d_num in range(1, days + 1):
        if not assigned_destinations:
            # Recycle or explore secondary facets
            assigned_destinations = list(selected_destinations)

        primary_dest = assigned_destinations.pop(0) if assigned_destinations else selected_destinations[0]
        secondary_dest = assigned_destinations.pop(0) if assigned_destinations else None

        # Parse JSON fields safely
        p_attractions = json.loads(primary_dest.major_attractions) if isinstance(primary_dest.major_attractions, str) else primary_dest.major_attractions
        p_things = json.loads(primary_dest.things_to_do) if isinstance(primary_dest.things_to_do, str) else primary_dest.things_to_do
        p_safety = json.loads(primary_dest.safety_tips) if isinstance(primary_dest.safety_tips, str) else primary_dest.safety_tips

        if secondary_dest:
            s_attractions = json.loads(secondary_dest.major_attractions) if isinstance(secondary_dest.major_attractions, str) else secondary_dest.major_attractions
            s_things = json.loads(secondary_dest.things_to_do) if isinstance(secondary_dest.things_to_do, str) else secondary_dest.things_to_do
            s_safety = json.loads(secondary_dest.safety_tips) if isinstance(secondary_dest.safety_tips, str) else secondary_dest.safety_tips
        else:
            s_attractions, s_things, s_safety = p_attractions, p_things, p_safety

        day_cost = int(primary_dest.approx_budget_inr * multiplier + (secondary_dest.approx_budget_inr * 0.6 * multiplier if secondary_dest else 300))
        total_est_cost += day_cost

        # Morning Slot
        morning_item = {
            "time_slot": "Morning (06:30 AM - 11:30 AM)",
            "destination_name": primary_dest.name,
            "destination_slug": primary_dest.slug,
            "district": primary_dest.district,
            "activity": f"Travel from {starting_location if d_num == 1 else 'Stay'} to {primary_dest.name}. {p_things[0] if p_things else 'Explore key viewpoints'}",
            "suggested_duration": "3 - 4 Hours",
            "estimated_expense_inr": int(day_cost * 0.35),
            "travel_time": f"{max(1, round(primary_dest.distance_from_bengaluru_km / 45))} - {max(2, round(primary_dest.distance_from_bengaluru_km / 35))} hrs",
            "distance_km": primary_dest.distance_from_bengaluru_km if d_num == 1 else 25,
            "tips": p_safety[0] if p_safety else "Start early to beat the sun and highway rush."
        }

        # Afternoon Slot
        target_afternoon = secondary_dest if secondary_dest else primary_dest
        afternoon_item = {
            "time_slot": "Afternoon (12:00 PM - 04:30 PM)",
            "destination_name": target_afternoon.name,
            "destination_slug": target_afternoon.slug,
            "district": target_afternoon.district,
            "activity": f"Authentic regional lunch, followed by exploring {s_attractions[0] if s_attractions else 'attractions'}. {s_things[1] if len(s_things) > 1 else 'Photography and cultural walks'}",
            "suggested_duration": "2.5 - 3.5 Hours",
            "estimated_expense_inr": int(day_cost * 0.40),
            "travel_time": "30 - 45 mins between spots",
            "distance_km": 15 if secondary_dest else 0,
            "tips": "Try local Karnataka delicacies (Ragi Mudde, Bisi Bele Bath, Neer Dosa)."
        }

        # Evening Slot
        evening_item = {
            "time_slot": "Evening (05:00 PM - 08:30 PM)",
            "destination_name": f"{primary_dest.name} Surroundings",
            "destination_slug": primary_dest.slug,
            "district": primary_dest.district,
            "activity": f"Sunset viewpoints, local handicraft exploration, and { 'return journey to ' + starting_location if d_num == days else 'checking into accommodation' }.",
            "suggested_duration": "2 - 3 Hours",
            "estimated_expense_inr": int(day_cost * 0.25),
            "travel_time": "1 - 2 hrs",
            "distance_km": primary_dest.distance_from_bengaluru_km if d_num == days else 10,
            "tips": "Support local artisans and maintain clean surroundings."
        }

        stay_types = {
            "Budget": "Recommended: Certified eco-homestay, clean KSTDC Mayura hotel, or youth hostel.",
            "Standard": "Recommended: Comfortable 3-star boutique resort or nature stay with local dining.",
            "Comfort": "Recommended: Premium heritage resort, luxury plantation stay, or beachside villa."
        }

        day_title = f"Day {d_num}: {primary_dest.name}" + (f" & {secondary_dest.name}" if secondary_dest and secondary_dest.name != primary_dest.name else " Immersion")

        itinerary_days.append({
            "day_number": d_num,
            "title": day_title,
            "theme": f"{primary_dest.district} Circuit ({primary_dest.categories.split(',')[0]})",
            "route_summary": f"{starting_location if d_num == 1 else 'Local Stay'} ➔ {primary_dest.name}" + (f" ➔ {secondary_dest.name}" if secondary_dest and secondary_dest.name != primary_dest.name else ""),
            "morning": morning_item,
            "afternoon": afternoon_item,
            "evening": evening_item,
            "day_estimated_expense_inr": day_cost,
            "stay_recommendation": stay_types.get(travel_style, stay_types["Standard"])
        })

    # Budget Breakdown percentages
    breakdown = {
        "transport": int(total_est_cost * 0.35),
        "accommodation": int(total_est_cost * 0.30) if days > 1 else 0,
        "food_beverages": int(total_est_cost * 0.22),
        "activities_entry": int(total_est_cost * 0.13)
    }

    sustainability_tips = [
        "Carry a reusable metal water bottle to avoid single-use plastics along trails.",
        "Hire local certified Karnataka tourism guides to directly support indigenous families.",
        "Respect heritage temple dress codes and stay on demarcated nature paths.",
        "Buy authentic GI-tagged Channapatna toys, Mysore silk, or local organic honey directly from artisans."
    ]

    return {
        "title": f"{days}-Day {interest} Odyssey from {starting_location}",
        "summary": f"A carefully orchestrated {days}-day Karnataka itinerary emphasizing {interest.lower()} exploration, scenic routes, cultural landmarks, and local gastronomic heritage.",
        "starting_location": starting_location,
        "total_days": days,
        "total_estimated_budget_inr": total_est_cost,
        "allocated_budget_inr": budget,
        "interest": interest,
        "travel_style": travel_style,
        "itinerary": itinerary_days,
        "budget_breakdown": breakdown,
        "sustainability_tip": sustainability_tips[(days + len(interest)) % len(sustainability_tips)]
    }
