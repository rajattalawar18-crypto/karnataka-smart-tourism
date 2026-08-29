import json
import os
from .models import Destination, SurveyResponse

def seed_database(db):
    try:
        dest_count = db.query(Destination).count()
        if dest_count == 0:
            json_path = os.path.join(os.path.dirname(__file__), 'seed_data.json')
            if os.path.exists(json_path):
                with open(json_path, 'r', encoding='utf-8') as f:
                    data = json.load(f)

                for item in data.get('destinations', []):
                    dest = Destination(
                        name=item['name'],
                        slug=item['slug'],
                        district=item['district'],
                        categories=item['categories'],
                        short_description=item['short_description'],
                        detailed_description=item['detailed_description'],
                        why_visit=item['why_visit'],
                        major_attractions=json.dumps(item['major_attractions']),
                        things_to_do=json.dumps(item['things_to_do']),
                        best_time_to_visit=item['best_time_to_visit'],
                        suggested_duration=item['suggested_duration'],
                        approx_budget_inr=item['approx_budget_inr'],
                        distance_from_bengaluru_km=item['distance_from_bengaluru_km'],
                        travel_options=json.dumps(item['travel_options']),
                        safety_tips=json.dumps(item['safety_tips']),
                        responsible_tourism_tips=json.dumps(item['responsible_tourism_tips']),
                        nearby_attractions=json.dumps(item['nearby_attractions']),
                        hero_image=item['hero_image'],
                        gallery_images=json.dumps(item['gallery_images']),
                        latitude=item['latitude'],
                        longitude=item['longitude'],
                        google_maps_url=item['google_maps_url'],
                        rating=item.get('rating', 4.7),
                        is_field_study=item.get('is_field_study', True),
                        field_study_notes=item.get('field_study_notes', '')
                    )
                    db.add(dest)
                db.commit()
                print('Seeded 12 verified Karnataka field study destinations!')

        survey_count = db.query(SurveyResponse).count()
        if survey_count == 0:
            json_path = os.path.join(os.path.dirname(__file__), 'seed_data.json')
            if os.path.exists(json_path):
                with open(json_path, 'r', encoding='utf-8') as f:
                    data = json.load(f)
                for s in data.get('surveys', []):
                    survey = SurveyResponse(
                        destination_visited=s['destination_visited'],
                        source_channel=s['source_channel'],
                        visit_reason=s['visit_reason'],
                        liked_most=s['liked_most'],
                        is_promoted_enough=s['is_promoted_enough'],
                        improvement_suggestions=s['improvement_suggestions'],
                        digital_info_helpful=s['digital_info_helpful'],
                        visitor_type=s.get('visitor_type', 'Tourist'),
                        rating=s.get('rating', 5)
                    )
                    db.add(survey)
                db.commit()
                print('Seeded sample survey feedback responses!')
    except Exception as e:
        print(f'Error seeding database: {e}')
