import json
import os
dests = []

def add_d(name, slug, district, categories, short_desc, detailed_desc, why_visit, attractions, things, best_time, duration, budget, dist_blr, travel, safety, responsible, nearby, hero, gallery, lat, lng, gmaps, rating, is_field, notes):
    dests.append({
        'name': name, 'slug': slug, 'district': district, 'categories': categories,
        'short_description': short_desc, 'detailed_description': detailed_desc, 'why_visit': why_visit,
        'major_attractions': attractions, 'things_to_do': things, 'best_time_to_visit': best_time,
        'suggested_duration': duration, 'approx_budget_inr': budget, 'distance_from_bengaluru_km': dist_blr,
        'travel_options': travel, 'safety_tips': safety, 'responsible_tourism_tips': responsible,
        'nearby_attractions': nearby, 'hero_image': hero, 'gallery_images': gallery,
        'latitude': lat, 'longitude': lng, 'google_maps_url': gmaps, 'rating': rating,
        'is_field_study': is_field, 'field_study_notes': notes
    })

# 1. Shivagange Betta
add_d(
    'Shivagange Betta', 'shivagange-betta', 'Tumakuru',
    'Adventure, Nature, Spiritual, Heritage',
    'A historic hillock shaped like a Shiva Linga with sacred rock-cut springs, steep adventurous trekking paths, and scenic panoramic views.',
    'Shivagange Betta is a sacred hill and popular trekking destination rising to an altitude of 1,368 meters near Dobbaspet. Named after its distinct Shiva Linga profile and flowing sacred springs likened to the river Ganga, the hill offers a thrilling uphill climb with rock carvings, ancient Nandi statues, and centuries-old cave shrines including Gavi Gangadhareshwara and Olakal Theertha.',
    'Combines high-energy rock climbing adventure with historical Vijayanagara-era shrines and panoramic vistas of the surrounding Deccan landscape.',
    ['Gavi Gangadhareshwara Cave Temple', 'Olakal Theertha Sacred Spring', 'Monolithic Nandi statue on hill peak', 'Shanthala Drop cliff viewpoint', 'Ancient rock carvings and fort remnants'],
    ['Early morning hill trekking and summit climb', 'Explore ancient rock-cut cave shrines', 'Photography of Deccan plateau landscape', 'Taste local tender coconut and herbal refreshments', 'Witness morning cloud cover and sunrise'],
    'October to March (Early morning hours 6:00 AM - 10:00 AM)',
    '4 to 6 Hours (Half Day)', 800, 54,
    {
        'by_road': 'Drive via NH 48 (Bengaluru-Tumakuru highway) towards Dobbaspet; well-paved 4-lane expressway.',
        'by_bus': 'KSRTC / BMTC buses from Majestic/Yeshwanthpur to Dobbaspet, then local auto/feeder bus to hill base (6 km).',
        'by_train': 'Local passenger train from Bengaluru City to Dobbaspet Railway Station, followed by a short auto ride.',
        'nearest_airport': 'Kempegowda International Airport Bengaluru (BLR) - approx 68 km.'
    },
    ['Beware of active monkeys along the trail; avoid carrying open food or plastic bags.', 'Wear sturdy trekking shoes with excellent grip as granite rocks can be slippery in morning dew.', 'Stay behind safety barricades at steep viewpoints such as Shanthala Drop.'],
    ['Strictly do not litter plastic water bottles or wrappers on the holy hill.', 'Respect the sanctity of ancient cave temples and maintain silence during worship.', 'Purchase snacks and tea from small local village vendors at the base.'],
    ['Devarayanadurga Hills & Yoga Narasimha Temple (35 km)', 'Goravanahalli Mahalakshmi Temple (45 km)', 'Mandaragiri Basadi Betta (30 km)'],
    'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
    ['https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1628009697449-6a3f4e24eb87?auto=format&fit=crop&w=800&q=80'],
    13.1706, 77.2274, 'https://maps.google.com/?q=13.1706,77.2274', 4.6, True,
    'Visited during our AICTE Karnataka Tourism Promotion study. Documented the trekking infrastructure and safety rails.'
)

# 2. Lalbagh Botanical Garden
add_d(
    'Lalbagh Botanical Garden', 'lalbagh-botanical-garden', 'Bengaluru Urban',
    'Nature, Parks & Gardens, Family',
    'A 240-acre botanical haven founded in 1760 featuring over 1,800 plant species, a historic Glass House, and century-old rare trees.',
    'Commissioned by Hyder Ali and expanded by Tipu Sultan, Lalbagh is an internationally renowned botanical garden in central Bengaluru. Key highlights include the London Crystal Palace-inspired Glass House, 3000-million-year-old Lalbagh Rock, a serene lake, floral clock, and century-old rare trees.',
    'An iconic green lung offering peaceful botanical walks, avian watching, horticultural heritage, and seasonal floral exhibitions.',
    ['Historic Glass House (Crystal Palace replica)', '3000-Million-Year-Old Geological Monument (Lalbagh Rock)', 'Kempegowda Watchtower perched on rock', 'Lalbagh Lake and Lotus Pond', 'Floral Clock and Bonsai Garden'],
    ['Morning botanical walking tours and birdwatching', 'Photography inside and around the Glass House', 'Visit the Karnataka Horticulture Department nursery', 'Picnics and nature sketching on grassy lawns'],
    'Year-round; mornings 6:00 AM - 9:00 AM and evenings 4:00 PM - 6:30 PM',
    '2 to 3 Hours', 300, 4,
    {
        'by_road': 'Easily accessible via Hosur Road / Lalbagh Fort Road in central Bengaluru.',
        'by_bus': 'Direct BMTC buses connect from all parts of Bengaluru (Majestic, Shivaji Nagar, Banashankari).',
        'by_train': 'Lalbagh Green Line Namma Metro Station provides direct gate access.',
        'nearest_airport': 'Kempegowda International Airport (BLR) - approx 38 km.'
    },
    ['Electric golf buggies are available for senior citizens.', 'Stay on demarcated walkways to protect heritage plant beds.', 'Check entry timings (6:00 AM to 7:00 PM).'],
    ['Plastic-free zone: strictly avoid bringing single-use plastic bottles inside.', 'Do not pluck flowers or damage plant tags.', 'Support local Karnataka HOPCOMS juice stalls.'],
    ['Bengaluru Fort & Tipu Sultans Summer Palace (2 km)', 'Bull Temple / Dodda Basavana Gudi (2.5 km)', 'Gandhi Bazaar food street (2 km)'],
    'https://images.unsplash.com/photo-1588714477688-cf28a50e94f7?auto=format&fit=crop&w=1200&q=80',
    ['https://images.unsplash.com/photo-1588714477688-cf28a50e94f7?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=800&q=80'],
    12.9507, 77.5848, 'https://maps.google.com/?q=12.9507,77.5848', 4.7, True,
    'Analyzed urban eco-tourism and digital visitor guidance at Lalbagh.'
)

# 3. Cubbon Park
add_d(
    'Cubbon Park', 'cubbon-park', 'Bengaluru Urban',
    'Nature, Parks & Gardens, Family, Weekend Getaway',
    'A historic 300-acre lush park in central Bengaluru flanked by neo-Dravidian architecture, statues, bamboo groves, and heritage libraries.',
    'Officially Sri Chamarajendra Park, created in 1870. Spans over 300 acres housing 6,000+ trees and bordered by Vidhana Soudha, High Court, and State Central Library. On weekends, car-free zones make it a vibrant cultural haven.',
    'The quintessential heritage park combining colonial architecture, shady tree avenues, open lawns, and peaceful urban serenity.',
    ['Seshadri Iyer Memorial Hall (Central State Library)', 'Attara Kacheri (Karnataka High Court)', 'Bandstand and Queen Victoria Statue', 'Jawahar Bal Bhavan & Toy Train', 'Bamboo groves and Lotus Pond'],
    ['Sunday morning car-free cycling and jogging', 'Heritage tree exploration and bird identification', 'Visit the State Central Library and Museum', 'Open-air reading and art sessions'],
    'Year-round; early morning 6:00 AM - 9:00 AM',
    '2 to 3 Hours', 200, 1,
    {
        'by_road': 'Located in central Bengaluru at Kasturba Road / Ambedkar Veedhi.',
        'by_bus': 'Extensive BMTC bus connectivity through Corporation Circle, MG Road, and Shivaji Nagar.',
        'by_train': 'Cubbon Park and Vidhana Soudha stations on Purple Line Namma Metro.',
        'nearest_airport': 'Kempegowda International Airport (BLR) - 34 km.'
    },
    ['Be mindful of designated inner roads during weekdays.', 'Keep pets on leashes in permitted dog zones.', 'Do not step into restricted conservation nursery sections.'],
    ['Carry your own reusable water bottle.', 'Maintain silence in library vicinity.', 'Use Namma Metro to travel green.'],
    ['Vidhana Soudha (0.5 km)', 'Visvesvaraya Industrial & Technological Museum (0.3 km)', 'National Gallery of Modern Art (1.5 km)'],
    'https://images.unsplash.com/photo-1569388330292-79cc1ec67270?auto=format&fit=crop&w=1200&q=80',
    ['https://images.unsplash.com/photo-1569388330292-79cc1ec67270?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=800&q=80'],
    12.9763, 77.5929, 'https://maps.google.com/?q=12.9763,77.5929', 4.6, True,
    'Examined urban accessibility, eco-friendly public transit integration with Namma Metro.'
)

# 4. Nandi Hills
add_d(
    'Nandi Hills', 'nandi-hills', 'Chikkaballapura',
    'Nature, Adventure, Weekend Getaway',
    'An ancient hill fortress at 1,478m altitude, celebrated for mist-draped sunrises, Tipu Sultans summer residence, and heritage temples.',
    'Nandi Hills (Nandidurga) is Bengalurus favorite hilltop getaway at 1,478 meters altitude. Famed for its sea of morning clouds, sunrise vistas, Tipu Sultans fortified walls, Tipu Drop, Yoga Nandeeshwara Temple, and fresh mountain air.',
    'Breathtaking mist-filled morning sunrises, historic hill fort ramparts, cool temperate climate, and exhilarating cycling routes.',
    ['Tipus Drop (Historical cliff overlook)', 'Yoga Nandeeshwara Temple atop summit', 'Tipu Sultans Summer Residence (Tashk-e-Jannat)', 'Amrita Sarovar (Lake of Nectar stepwell)', 'Nehru Nilaya guest house and botanical garden'],
    ['Witness the sea of clouds and sunrise from viewing deck', 'Road cycling and motorbiking up the 40 hairpin curves', 'Heritage walk along Tipus fortified stone walls', 'Birdwatching in forest canopy'],
    'September to February (Early morning 5:30 AM - 8:30 AM for sunrise)',
    '4 to 5 Hours', 700, 61,
    {
        'by_road': 'Drive via NH 44 (Bengaluru-Hyderabad airport expressway) to Devanahalli and turn towards Nandi Hills.',
        'by_bus': 'Direct KSRTC buses depart from Bengaluru Majestic early morning at 5:30 AM.',
        'by_train': 'Local train to Chikkaballapur or Devanahalli station, then auto/taxi.',
        'nearest_airport': 'Kempegowda International Airport (BLR) - 38 km.'
    },
    ['Pre-book weekend vehicle parking passes online when required.', 'Drive cautiously on winding ghat roads in heavy fog.', 'Beware of monkeys near viewpoint railings.'],
    ['Nandi Hills is a designated plastic-free eco zone.', 'Avoid loud music to preserve peaceful bird sanctuary environment.', 'Support local grape and mulberry farmers selling at hill base.'],
    ['Bhoga Nandishwara Temple (15 km)', 'Grover Zampa Vineyards (20 km)', 'Sir M. Visvesvaraya Memorial at Muddenahalli (22 km)'],
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    ['https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80'],
    13.3702, 77.6835, 'https://maps.google.com/?q=13.3702,77.6835', 4.8, True,
    'Studied crowd management solutions and early morning traffic flow.'
)

# 5. Bhoga Nandishwara Temple
add_d(
    'Bhoga Nandishwara Temple', 'bhoga-nandishwara-temple', 'Chikkaballapura',
    'Spiritual, Heritage',
    'A grand 9th-century temple complex at the base of Nandi Hills showcasing masterworks of Nolamba, Ganga, Chola, Hoysala, and Vijayanagara architecture.',
    'Situated in Nandi village at the base of Nandi Hills, dating back to 806 AD. Houses three twin sanctums (Arunachaleshwara, Bhoga Nandishwara, Uma Maheshwara) and a magnificent stepped temple tank (Shringi Theertha Pushkarni).',
    'Incredible stone pillar craftsmanship, ornate Kalyana Mandapa carvings, serene stepped water tank, and tranquil heritage atmosphere.',
    ['Intricately carved soapstone Kalyana Mandapa', 'Shringi Theertha / Pushkarni (stepped water tank)', 'Arunachaleshwara & Bhoga Nandishwara twin sanctums', 'Pillared Mukha Mandapa with pierced stone screens', 'Monolithic Nandi sculptures'],
    ['Study the architectural evolution across 5 dynasties', 'Photograph symmetrical stepped Pushkarni reflections', 'Meditation and quiet prayer in temple courtyards', 'Explore ancient inscriptions carved in stone'],
    'October to March; morning 7:00 AM - 12:00 PM and evening 4:00 PM - 7:00 PM',
    '1.5 to 2.5 Hours', 300, 58,
    {
        'by_road': 'Drive via NH 44 past Devanahalli, exit towards Nandi Grama at the base of Nandi Hills.',
        'by_bus': 'Buses available to Chikkaballapura or Nandi Cross; auto-rickshaws to temple gate.',
        'by_train': 'Nandi Halt Railway Station is just 1.5 km away (DMU/MEMU trains).',
        'nearest_airport': 'Kempegowda International Airport (BLR) - 32 km.'
    },
    ['Footwear must be deposited outside entrance.', 'Do not climb or lean on ancient stone pillars or stepwell rims.', 'Exercise caution near deep stepwell water.'],
    ['Photography of sanctum sanctorum deities is prohibited; courtyards permitted.', 'Support local floral and prasada artisans at the gateway.', 'Maintain peace of sacred spaces.'],
    ['Nandi Hills hilltop (15 km)', 'Sir M. Visvesvaraya Memorial at Muddenahalli (10 km)', 'Devanahalli Fort (20 km)'],
    'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1200&q=80',
    ['https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80'],
    13.3853, 77.7011, 'https://maps.google.com/?q=13.3853,77.7011', 4.8, True,
    'Documented the rich archaeological significance under ASI protection.'
)

# 6. Mandaragiri Hills
add_d(
    'Mandaragiri Hills', 'mandaragiri-hills', 'Tumakuru',
    'Nature, Adventure, Spiritual',
    'Also known as Basadi Betta, famous for its striking 81-foot peacock-feather-shaped Guru Mandir, monolithic Jain statue, hill temples, and scenic Mydala lake.',
    'Mandaragiri in Tumakuru is celebrated for its iconic 81-foot Peacock feather (Pinchi) shaped Guru Mandir dome at the base, a gentle climb of 435 stone steps, four 12th-century Jain basadis on the summit, and pristine Mydala Lake behind the hill.',
    'Unique fusion of modern symbolic architecture (Peacock Mandir), ancient hill basadis, tranquil 435-step climb, and the stunning scenery of Mydala Lake.',
    ['81-foot Peacock Feather shaped Guru Mandir (Pinchi structure)', 'Monolithic Digambara Jain statue and 12th-century Basadis', 'Mydala Lake behind the hill', 'Mukha Mandapa with countryside views', 'Circular granite boulder formations'],
    ['Climb the 435 easy-graded stone steps to the summit', 'Photography of the vibrant Peacock Dome architecture', 'Relax along the tranquil banks of Mydala Lake', 'Sunset viewing from western rock edge'],
    'October to February (Morning 6:30 AM - 10:30 AM or Sunset 4:30 PM - 6:30 PM)',
    '3 to 4 Hours', 500, 65,
    {
        'by_road': 'Drive along NH 48 (Bengaluru-Tumakuru expressway) towards Kyathsandra / Pandithanahalli.',
        'by_bus': 'Board any KSRTC bus towards Tumakuru; alight at Pandithanahalli cross on highway, 1.5 km to base.',
        'by_train': 'Local train to Kyatsandra Railway Station (approx 6 km from hill base).',
        'nearest_airport': 'Kempegowda International Airport (BLR) - 75 km.'
    },
    ['The steps lack shade during peak midday hours; visit in morning/evening.', 'Swimming in Mydala Lake is prohibited due to sudden depths.', 'Wear slip-resistant footwear.'],
    ['Maintain silence around Jain religious monuments.', 'Carry back all plastic and water bottles.', 'Do not consume non-vegetarian food or alcohol in the sacred vicinity.'],
    ['Siddaganga Mutt (10 km)', 'Devarayanadurga Forest (22 km)', 'Shivagange Betta (28 km)'],
    'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    ['https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80'],
    13.3134, 77.1648, 'https://maps.google.com/?q=13.3134,77.1648', 4.7, True,
    'Field survey documented tourism awareness and educational potential of the 12th-century Basadis.'
)

# 7. Siddaganga Mutt
add_d(
    'Siddaganga Mutt', 'siddaganga-mutt', 'Tumakuru',
    'Spiritual, Heritage',
    'A revered Veerashaiva pilgrim center and educational institution famed for the noble tradition of Dasoha (free food and shelter for over 10,000 students).',
    'Sri Siddaganga Mutt is a world-renowned spiritual and humanitarian center founded in the 15th century. Elevated to global prominence by the centenary saint Dr. Sri Sri Shivakumara Swamiji, it practices Trividha Dasoha (free education, food, shelter) for 10,000+ underprivileged children.',
    'Experience uplifting spiritual devotion, witness the worlds largest selfless community kitchen (Dasoha), and pay homage at the Gadduge of Dr. Sri Sri Shivakumara Swamiji.',
    ['Gadduge of Dr. Sri Sri Shivakumara Swamiji', 'Siddaganga Hillock and Siddhalingeshwara Temple', 'Massive Dasoha Kitchen & Dining Hall', 'Mutt Museum showcasing humanitarian artifacts', 'Natural rock springs (Chikka & Dodda Ganga)'],
    ['Partake in the blessed Prasadam served at Dasoha hall', 'Offer respects at the samadhi of the revered Swamiji', 'Walk up the hill path to the ancient hilltop shrine', 'Observe disciplined student lifestyle and evening prayers'],
    'Year-round; mornings 6:00 AM - 1:30 PM and evenings 4:00 PM - 8:30 PM',
    '2 to 3 Hours', 250, 70,
    {
        'by_road': 'Well-connected via NH 48 / Tumakuru City bypass (1.5 hours drive from Bengaluru).',
        'by_bus': 'Direct KSRTC buses from Bengaluru to Tumakuru stop directly at Siddaganga Mutt gate.',
        'by_train': 'Kyatsandra and Tumakuru Railway Stations are 3 km and 6 km away respectively.',
        'nearest_airport': 'Kempegowda International Airport (BLR) - 80 km.'
    },
    ['Dress modestly adhering to temple traditions.', 'Queue systematically in the Dasoha hall and during darshan.', 'Footwear placed at designated counters.'],
    ['Do not waste food in Dasoha hall; take only what you consume.', 'Respect privacy of student academic hostels.', 'Support local jaggery and handicraft markets in Tumakuru.'],
    ['Mandaragiri Hills (10 km)', 'Devarayanadurga Temples (18 km)', 'Namada Chilume spring (14 km)'],
    'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    ['https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80'],
    13.3197, 77.1438, 'https://maps.google.com/?q=13.3197,77.1438', 4.9, True,
    'Studied the institutional model of spiritual philanthropy and pilgrimage management.'
)

# 8. Shravanabelagola
add_d(
    'Shravanabelagola', 'shravanabelagola', 'Hassan',
    'Heritage, Spiritual, Culture',
    'Home to the colossal 57-foot monolithic statue of Lord Bahubali (Gommateshwara), carved in 981 AD atop Vindhyagiri Hill.',
    'Shravanabelagola is one of the worlds most monumental Jain landmarks. Commissioned in 981 AD by Chavundaraya of the Western Ganga dynasty, the monolithic statue of Gommateshwara stands 57 feet tall atop Vindhyagiri Hill. Across the central Belagola tank rises Chandragiri Hill, with historic basadis and ancient rock inscriptions.',
    'Marvel at the worlds largest monolithic free-standing ancient stone statue, climb historic stepped granite hills, and decipher thousand-year-old epigraphs.',
    ['57-foot Gommateshwara (Bahubali) Monolith atop Vindhyagiri', 'Chandragiri Hill & Chandragupta Basadi', 'Kalyani / Belagola (white lotus tank)', 'Chavundaraya Basadi & Odegal Basadi', 'Bhandari Basadi with exquisite Tirthankara icons'],
    ['Ascend the 650 stone steps of Vindhyagiri Hill (Doli palanquin available for elders)', 'Explore centuries-old Kannada, Sanskrit, and Tamil rock inscriptions', 'Visit Chandragiri Hill for panoramic views', 'Admire traditional Jain Matha wall murals'],
    'October to March (Early morning climb 6:30 AM - 10:00 AM)',
    '4 to 6 Hours (Half to Full Day)', 1200, 144,
    {
        'by_road': 'Drive via NH 75 (Bengaluru-Mangaluru expressway), take exit near Hirisave (18 km to town).',
        'by_bus': 'Direct KSRTC buses from Bengaluru Majestic to Shravanabelagola or Hassan.',
        'by_train': 'Direct railway connectivity with Shravanabelagola Railway Station (SBGA).',
        'nearest_airport': 'Kempegowda International Airport (BLR) - 160 km.'
    },
    ['Climbing is barefoot only (socks permitted and recommended against hot stones).', 'Socks with grip can be purchased at base counters.', 'Stay well-hydrated during 650-step ascent.'],
    ['Preserve ancient rock inscriptions; avoid touching or stepping on carved epigraphs.', 'Maintain silence in temple sanctums.', 'Support local tender coconut vendors and vegetarian eateries.'],
    ['Belur Chennakeshava Temple (85 km)', 'Halebidu Hoysaleshwara Temple (78 km)', 'Shettihalli Rosary Church Ruins (80 km)'],
    'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1200&q=80',
    ['https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80'],
    12.8584, 76.4849, 'https://maps.google.com/?q=12.8584,76.4849', 4.9, True,
    'Analyzed international heritage tourism potential and multilingual interpretation needs.'
)

# 9. Ramadevara Betta
add_d(
    'Ramadevara Betta', 'ramadevara-betta', 'Ramanagara',
    'Adventure, Nature, Spiritual',
    'Famous as Indias only Vulture Sanctuary and the legendary filming site of Sholay, offering rugged trekking trails, rock climbing, and pristine nature.',
    'Ramadevara Betta in Ramanagara is a dramatic granitic hillock rising above the Silk City. It hosts the countrys only dedicated vulture sanctuary protecting endangered Long-billed and Egyptian vultures. Renowned as the filming site of Sholay (Ramgarh), the hill features a 400-step climb to Pattabhirama Temple at the summit.',
    'Iconic cinematic history, rare vulture wildlife birdwatching, thrilling rock-climbing terrain, and refreshing countryside views.',
    ['Ramadevara Betta Vulture Sanctuary', 'Ancient Pattabhirama Temple atop the hill', 'Sholay Movie shooting viewpoints (Gabbars Den)', 'Sita Kola (natural rock water pond)', 'Granite boulder climbing faces and trails'],
    ['Trek the 400 steps to the hill peak', 'Spot critically endangered vultures through binoculars from eco-deck', 'Photography of Ramanagara silk landscape and granite formations', 'Explore Sita Kola rock pond', 'Visit Ramanagara Silk Cocoon Market'],
    'October to March (Morning 6:00 AM - 10:00 AM)',
    '3 to 4 Hours', 600, 48,
    {
        'by_road': 'Drive via Bengaluru-Mysuru Expressway (NH 275), take Ramanagara exit (1 hour drive).',
        'by_bus': 'KSRTC / BMTC buses to Ramanagara Bus Stand, then auto-rickshaw to base (3 km).',
        'by_train': 'Local train to Ramanagaram Railway Station on Bengaluru-Mysuru line.',
        'nearest_airport': 'Kempegowda International Airport (BLR) - 85 km.'
    },
    ['Drones and loud music strictly banned to avoid disturbing nesting vultures.', 'Avoid venturing off marked paths into scrub jungle.', 'Wear sturdy shoes and carry sun protection.'],
    ['Do not discard plastic bags or bottles; preserve bird sanctuary.', 'Follow Karnataka Forest Department guidelines.', 'Support local silk weavers and handicraft artisans in Ramanagara.'],
    ['Janapada Loka Folk Art Museum (8 km)', 'Channapatna Wooden Toy Village (14 km)', 'Kanva Reservoir (16 km)'],
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    ['https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80'],
    12.7351, 77.2818, 'https://maps.google.com/?q=12.7351,77.2818', 4.6, True,
    'Studied eco-tourism conservation balance at the Vulture Sanctuary.'
)

# 10. Pyramid Valley
add_d(
    'Pyramid Valley', 'pyramid-valley', 'Bengaluru Rural',
    'Wellness, Spiritual, Nature',
    'Home to the worlds largest meditational pyramid (Maitreya Buddha Pyramid), set amidst 28 acres of serene bamboo groves, lakes, and zen gardens.',
    'Pyramid Valley International is an international meditation and wellness retreat on Kanakapura Road near Harohalli. Spans 28 tranquil acres with the centerpiece 102-foot Maitreya Buddha Pyramid holding 5,000 meditators. Built on sacred geometry principles for silent meditation and inner peace.',
    'Experience deep silent meditation in the worlds largest pyramid, stroll through peaceful bamboo forests and zen ponds, and rejuvenate your mind and spirit.',
    ['102-foot Maitreya Buddha Meditation Pyramid', 'Kings Chamber elevated meditation platform', 'Buddha statue and surrounding lotus water bodies', 'Zen meditation gardens and bamboo walkways', 'Pyramid bookshop and organic holistic store'],
    ['Practice silent meditation inside pyramid core', 'Walk mindfully through bamboo groves and lakeside trails', 'Participate in guided meditation and wellness sessions', 'Enjoy wholesome vegetarian satvik lunch in dining hall'],
    'Year-round; open daily 6:00 AM to 8:00 PM (Entry free)',
    '3 to 4 Hours', 350, 38,
    {
        'by_road': 'Drive along Kanakapura Road (NH 948) past Art of Living; turn at Kebbedoddi village near Harohalli.',
        'by_bus': 'BMTC/KSRTC buses towards Kanakapura / Harohalli; alight at Kebbedoddi Gate.',
        'by_train': 'Silk Institute Metro Station on Green Line (20 km away), then auto/cab.',
        'nearest_airport': 'Kempegowda International Airport (BLR) - 75 km.'
    },
    ['Maintain complete silence inside pyramid meditation hall.', 'Switch mobile phones to silent/airplane mode.', 'Remove footwear at entrance foyer.'],
    ['Pyramid Valley is strictly vegetarian, alcohol-free, and tobacco-free.', 'Dispose waste in segregated bins.', 'Respect practitioners in silent contemplation.'],
    ['Art of Living International Center (18 km)', 'Thottikallu (TK) Falls (20 km)', 'Chunchi Falls & Sangama (45 km)'],
    'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=80',
    ['https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=80'],
    12.6789, 77.4812, 'https://maps.google.com/?q=12.6789,77.4812', 4.7, True,
    'Assessed wellness and mindful spiritual tourism infrastructure.'
)

# 11. Dandeli
add_d(
    'Dandeli', 'dandeli', 'Uttara Kannada',
    'Adventure, Eco Tourism, Nature',
    'The ultimate adventure and eco-tourism capital of Karnataka, nestled in the Western Ghats along the roaring Kali River, rich in wildlife, rafting, and dense rainforests.',
    'Dandeli is Karnatakas premier adventure hub situated on Kali River in Western Ghats. Blessed with dense deciduous forests and Dandeli Wildlife Sanctuary, it offers world-class white water rafting, kayaking, jungle safari expeditions, and canopy walks, home to black panthers, tigers, and Hornbills.',
    'Thrilling Grade 2 to 3 white-water rafting, lush Western Ghats jungle safaris, birdwatching expeditions, and eco-homestay experiences.',
    ['White Water Rafting on the Kali River', 'Syntheri Rocks (300-ft monolithic granite canyon)', 'Dandeli Wildlife Sanctuary and Anshi Tiger Reserve', 'Supa Dam backwaters and sunset point', 'Kavala Caves (ancient limestone formations)'],
    ['White water rafting and river kayaking expeditions', 'Early morning open-jeep wildlife jungle safari', 'Hornbill watching and nature photography trails', 'Night camping under the stars in eco-resorts', 'Trek to Kavala Caves stalagmites'],
    'October to May for water sports and safaris; June to September for lush monsoons',
    '2 to 3 Days', 4500, 460,
    {
        'by_road': 'Drive via NH 48 past Hubballi and Dharwad to Dandeli (approx 8-9 hours drive).',
        'by_bus': 'Direct overnight sleeper KSRTC and private buses from Bengaluru (Majestic/KBS) to Dandeli.',
        'by_train': 'Train to Alnavar Junction (32 km) or Hubballi Junction (75 km), then taxi/bus.',
        'nearest_airport': 'Hubballi Airport (HBX) - 65 km; Dabolim Airport Goa (GOI) - 130 km.'
    },
    ['Always wear life jackets and follow certified river guide instructions during water sports.', 'Do not venture alone into reserve forests during night hours.', 'Carry insect repellent, leeches socks during monsoons, and waterproof dry bags.'],
    ['Opt for eco-certified homestays and support local forest tribe guides (Gowli community).', 'Strictly zero-littering in Kali river and reserve forest zones.', 'Avoid loud music in jungle camps.'],
    ['Gokarna Beach town (135 km)', 'Magod Falls (75 km)', 'Ulavi Channabasaveshwara Temple (40 km)'],
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80',
    ['https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80'],
    15.2415, 74.6231, 'https://maps.google.com/?q=15.2415,74.6231', 4.8, True,
    'Field expedition documented adventure tourism safety standards and indigenous guide empowerment.'
)

# 12. Gokarna
add_d(
    'Gokarna', 'gokarna', 'Uttara Kannada',
    'Beach & Coastal, Spiritual, Adventure',
    'A coastal paradise combining sacred temples, the legendary Mahabaleshwara Atmalinga, and breathtaking cliffside crescent beaches (Om, Kudle, Half Moon, Paradise).',
    'Gokarna is an enchanting temple town and beach haven on the Arabian Sea coast of Uttara Kannada. Famed for 4th-century Mahabaleshwara Temple housing the Atmalinga of Lord Shiva, and celebrated for pristine palm-fringed coastlines. Dramatic cliffside trails connect Kudle Beach, Om Beach, Half Moon Beach, and Paradise Beach.',
    'Unique cliff-to-beach trekking trail, sacred Mahabaleshwara Atmalinga temple, serene Om Beach views, vibrant sunset beach shacks, and water activities.',
    ['Mahabaleshwara Temple (Atmalinga shrine)', 'Om Beach (naturally shaped like sacred Om symbol)', 'Kudle Beach and sunset shacks', 'Half Moon Beach & Paradise Beach', 'Mirjan Fort (16th-century coastal fort 22 km away)'],
    ['The famous Gokarna 5-Beach Cliff Trek', 'Seek blessings at Mahabaleshwara and Maha Ganapati Temples', 'Water sports including banana boat rides and jet skiing at Om Beach', 'Sunset yoga on Kudle Beach', 'Explore historic Mirjan Fort and Kotitirtha pond'],
    'October to March (Pleasant coastal breezes and calm seas)',
    '2 to 4 Days', 4000, 485,
    {
        'by_road': 'Drive via NH 48 to Haveri/Sirsi, then towards Kumta and Gokarna (approx 9 hours).',
        'by_bus': 'Direct overnight KSRTC Airavat and sleeper buses from Bengaluru Majestic directly to Gokarna.',
        'by_train': 'Gokarna Road Railway Station (GOK) or Kumta Railway Station (KT) on Konkan Railway.',
        'nearest_airport': 'Goa Dabolim Airport (GOI) - 140 km; Hubballi Airport (HBX) - 145 km.'
    },
    ['Respect sea safety warnings; avoid swimming during high tides or strong currents.', 'Wear sturdy shoes for cliff trails between beaches; paths can be rocky and steep.', 'Stay hydrated during daytime beach treks.'],
    ['Keep beaches clean; avoid littering bottles or plastic containers on sand.', 'Respect traditional dress codes inside Mahabaleshwara temple precinct.', 'Support local coastal fishermen and dine at family-run cafes.'],
    ['Mirjan Fort (22 km)', 'Yana Rocks (50 km)', 'Murudeshwara Shiva Statue & Beach (78 km)'],
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1519046904884-53103b34b201?auto=format&fit=crop&w=800&q=80'],
    14.5479, 74.3188, 'https://maps.google.com/?q=14.5479,74.3188', 4.9, True,
    'Field research evaluated coastal ecology and heritage tourism coexistence.'
)

surveys = [
    {
        'destination_visited': 'Ramadevara Betta',
        'source_channel': 'College Tourism Project / Social Media',
        'visit_reason': 'Vulture sanctuary trekking and Sholay filming heritage',
        'liked_most': 'Peaceful trek, vulture viewpoints and natural rock ponds',
        'is_promoted_enough': 'Needs Better Promotion',
        'improvement_suggestions': 'Add digital QR signboards explaining vulture species and movie trivia.',
        'digital_info_helpful': 'Very Helpful',
        'visitor_type': 'Student',
        'rating': 5
    },
    {
        'destination_visited': 'Bhoga Nandishwara Temple',
        'source_channel': 'Travel Blog / Recommendations',
        'visit_reason': 'Ancient architecture and photography',
        'liked_most': 'The stunning stepped tank (Kalyani) and intricate stone pillars',
        'is_promoted_enough': 'Needs Better Promotion',
        'improvement_suggestions': 'Better signage and audio guide app for historical dynasties.',
        'digital_info_helpful': 'Very Helpful',
        'visitor_type': 'Solo Traveler',
        'rating': 5
    },
    {
        'destination_visited': 'Mandaragiri Hills',
        'source_channel': 'Instagram / YouTube',
        'visit_reason': 'Peacock Temple architecture and Mydala lake sunset',
        'liked_most': 'Unique Pinchi shaped Guru Mandir and calm lake',
        'is_promoted_enough': 'Needs Better Promotion',
        'improvement_suggestions': 'Clean drinking water facilities and shaded rest stops on steps.',
        'digital_info_helpful': 'Very Helpful',
        'visitor_type': 'Family',
        'rating': 4
    },
    {
        'destination_visited': 'Dandeli',
        'source_channel': 'Word of Mouth',
        'visit_reason': 'White water river rafting and Western Ghats wildlife',
        'liked_most': 'Exhilarating rafting on Kali River and jungle stay',
        'is_promoted_enough': 'Yes',
        'improvement_suggestions': 'Streamline seasonal rafting booking through a unified portal.',
        'digital_info_helpful': 'Very Helpful',
        'visitor_type': 'Group',
        'rating': 5
    },
    {
        'destination_visited': 'Shivagange Betta',
        'source_channel': 'College Field Trip',
        'visit_reason': 'Adventure trek and historical cave temples',
        'liked_most': 'Challenging hill climb and fresh morning air',
        'is_promoted_enough': 'Needs Better Promotion',
        'improvement_suggestions': 'Stricter waste bins to curb monkey plastic littering on trails.',
        'digital_info_helpful': 'Very Helpful',
        'visitor_type': 'Student',
        'rating': 4
    },
    {
        'destination_visited': 'Gokarna',
        'source_channel': 'Travel Blogs',
        'visit_reason': 'Cliff trek and serene Om beach sunset',
        'liked_most': 'Trekking between beaches and peaceful temple vibe',
        'is_promoted_enough': 'Yes',
        'improvement_suggestions': 'More eco-friendly beach cleanliness drives and trail markers.',
        'digital_info_helpful': 'Very Helpful',
        'visitor_type': 'Group',
        'rating': 5
    }
]

os.makedirs('app', exist_ok=True)
with open('app/seed_data.json', 'w', encoding='utf-8') as f:
    json.dump({'destinations': dests, 'surveys': surveys}, f, indent=2)

print(f'Successfully generated app/seed_data.json with {len(dests)} destinations and {len(surveys)} surveys!')
