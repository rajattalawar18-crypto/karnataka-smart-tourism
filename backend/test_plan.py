import urllib.request
import json

req_data = json.dumps({
    'starting_location': 'Bengaluru',
    'days': 3,
    'budget': 5000,
    'interest': 'Adventure',
    'travel_style': 'Standard'
}).encode('utf-8')

req = urllib.request.Request(
    'http://127.0.0.1:8000/api/planner/generate',
    data=req_data,
    headers={'Content-Type': 'application/json'}
)

res = urllib.request.urlopen(req)
result = json.loads(res.read())
print('Planner Title:', result['title'])
print('Total Estimated Budget: ₹', result['total_estimated_budget_inr'])
print('Days count:', len(result['itinerary']))
for day in result['itinerary']:
    print(f"Day {day['day_number']}: {day['title']}")
    print(f"  Morning: {day['morning']['destination_name']}")
