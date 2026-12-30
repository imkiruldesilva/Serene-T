import bcrypt from 'bcryptjs';
import fs from 'node:fs';
import path from 'node:path';
import { db } from './database.js';
import { env } from '../config/env.js';

const DEFAULT_SETTINGS = {
  company_name: 'Serene Srilanka Tours',
  tagline: 'Discover the Beauty of Sri Lanka',
  location: 'Moragalla, Sri Lanka',
  whatsapp_number: '+94 770 121 900',
  phone_display: '+94 770 121 900',
  email: 'info@serenesrilankatours.com',
  address: 'Beach Road, Moragalla, Beruwala 12070, Sri Lanka',
  company_description:
    'Based along the golden shores of Moragalla, Sri Lanka, Serene Srilanka Tours crafts private bespoke journeys, luxury beach escapes, wildlife safaris, and heritage round tours guided by warm local hospitality.',
  hero_heading: 'Discover Sri Lanka. Experience the Extraordinary.',
  hero_subheading:
    'Explore breathtaking destinations, unforgettable adventures, and authentic Sri Lankan experiences with Serene Srilanka Tours.',
  welcome_heading: 'Welcome to Serene Srilanka Tours',
  welcome_text:
    'From the sunlit lagoon sands of Moragalla and Bentota to misty highland tea trails in Ella and Nuwara Eliya, ancient royal citadels in Sigiriya and Kandy, and wild leopard country in Yala — we unveil the island through the eyes of trusted Sri Lankan travel experts.',
  cta_heading: 'Your Sri Lankan Adventure Starts Here!',
  facebook_url: 'https://facebook.com',
  instagram_url: 'https://instagram.com',
  youtube_url: 'https://youtube.com',
  tiktok_url: 'https://tiktok.com',
  tripadvisor_url: 'https://tripadvisor.com',
  seo_home_title: 'Serene Srilanka Tours | Luxury Private Tours & Holidays in Sri Lanka',
  seo_home_description:
    'Discover Sri Lanka with Serene Srilanka Tours in Moragalla. Bespoke Sri Lanka holiday packages, private driver tours, wildlife safaris, and cultural round trips.',
  seo_tours_title: 'Sri Lanka Tour Packages & Private Round Tours | Serene Srilanka Tours',
  seo_tours_description:
    'Explore curated Sri Lanka tour packages, private driver itineraries, wildlife safaris, and coastal holidays crafted in Moragalla.',
  seo_destinations_title: 'Top Sri Lanka Destinations | Sigiriya, Ella, Moragalla, Galle & More',
  seo_destinations_description:
    'Explore iconic Sri Lanka destinations from Moragalla Beach and Bentota to Sigiriya Rock Fortress, Ella, Kandy, Galle Fort, and Yala.',
  seo_about_title: 'About Us | Serene Srilanka Tours – Moragalla Travel Experts',
  seo_about_description:
    'Meet the Moragalla-based Sri Lankan travel specialists behind Serene Srilanka Tours. Local insight, private comfort, and authentic experiences.',
  seo_gallery_title: 'Sri Lanka Travel Photography Gallery | Serene Srilanka Tours',
  seo_gallery_description:
    'Browse authentic photographs of Sri Lanka beaches, wildlife safaris, misty mountains, cascading waterfalls, and luxury resorts.',
  seo_contact_title: 'Contact Us | Serene Srilanka Tours – Moragalla, Sri Lanka',
  seo_contact_description:
    'Contact Serene Srilanka Tours in Moragalla on WhatsApp +94 770 121 900 or send an inquiry for personalised Sri Lanka private tours.',
  seo_booking_title: 'Book Your Sri Lanka Tour | Inquiry Form – Serene Srilanka Tours',
  seo_booking_description:
    'Submit your bespoke Sri Lanka tour inquiry online with flexible dates and instant WhatsApp coordination from Moragalla.',
  logo_url: '/logo-white.png',
  hero_image_url: '/images/moragalla-hero.webp',
  about_image_url: '/images/bentota-resort.webp',
  google_analytics_id: '',
};

const SEED_TOURS = [
  {
    slug: 'sri-lanka-island-discovery',
    title: 'Sri Lanka Island Discovery',
    days: 7,
    nights: 6,
    category: 'Island Round Tours',
    shortDescription:
      'Our flagship 7-day island circuit connecting ancient kingdoms, mist-wrapped tea highlands, leopard safaris, colonial Galle Fort, and Moragalla Beach.',
    description:
      'Journey across Sri Lanka’s most celebrated landscapes in private air-conditioned comfort. Beginning in vibrant Colombo, ascend the UNESCO Lion Rock of Sigiriya, experience sacred rituals in Kandy, ride through emerald tea estates in Nuwara Eliya and Ella, track leopards in Yala National Park, stroll historic Galle Fort, and unwind on the tranquil shores of Moragalla.',
    mainImage: '/images/sigiriya.webp',
    galleryImages: [
      '/images/sigiriya.webp',
      '/images/kandy.webp',
      '/images/nuwara-eliya.webp',
      '/images/ella.webp',
      '/images/yala-leopard.webp',
      '/images/galle.webp',
      '/images/moragalla.webp',
    ],
    highlights: [
      'Climb the 5th-century UNESCO World Heritage Sigiriya Lion Rock Fortress',
      'Evening cultural dance & Sacred Temple of the Tooth Relic in Kandy',
      'Scenic highland drive & iconic Nine Arch Bridge in Ella',
      'Dawn 4x4 safari expedition in Yala National Park',
      'Guided sunset walk along the UNESCO ramparts of Galle Fort',
      'Coastal relaxation on the calm reef-protected sands of Moragalla',
    ],
    destinations: ['Colombo', 'Sigiriya', 'Kandy', 'Nuwara Eliya', 'Ella', 'Yala', 'Galle', 'Moragalla'],
    stops: ['Colombo', 'Sigiriya', 'Kandy', 'Nuwara Eliya', 'Ella', 'Yala', 'Galle', 'Moragalla'],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Colombo & Coastal Welcome',
        description:
          'Meet your dedicated Serene Srilanka chauffeur-guide at Bandaranaike International Airport. Enjoy a brief Colombo orientation along Galle Face Green before checking into your boutique hotel.',
      },
      {
        day: 2,
        title: 'Colombo to Sigiriya Cultural Triangle',
        description:
          'Travel north into the Cultural Triangle. Settle into an eco-luxury lodge surrounded by forest and ascend Pidurangala or relax beside tranquil lotus lakes.',
      },
      {
        day: 3,
        title: 'Sigiriya Lion Rock & Royal Kandy',
        description:
          'Morning ascent of Sigiriya Rock Fortress to admire frescoes and water gardens. Continue through Matale spice gardens to Kandy for an evening Temple of the Tooth ceremony.',
      },
      {
        day: 4,
        title: 'Kandy to Nuwara Eliya Tea Highlands',
        description:
          'Ascend past cascading waterfalls into Little England. Tour a working Ceylon tea factory and stroll beside Gregory Lake amidst crisp mountain air.',
      },
      {
        day: 5,
        title: 'Scenic Highland Train to Ella',
        description:
          'Board the legendary hill-country train from Nanu Oya to Ella, winding through cloud forests and emerald valleys. Visit Nine Arch Bridge and Little Adam’s Peak.',
      },
      {
        day: 6,
        title: 'Ella to Yala National Park Safari',
        description:
          'Stop at Ravana Falls before descending toward Sri Lanka’s premier wildlife sanctuary. Embark on an afternoon 4x4 jeep safari tracking leopards, elephants, and sloth bears.',
      },
      {
        day: 7,
        title: 'Galle Fort Heritage & Moragalla Beach',
        description:
          'Explore the 17th-century Dutch ramparts and lighthouse of Galle Fort, then continue along the Indian Ocean coast to Moragalla Beach for serene coastal leisure.',
      },
    ],
    priceText: 'From USD 890 per person (Private Customisable)',
    additionalInfo:
      'Includes private air-conditioned vehicle, English-speaking chauffeur-guide, boutique/4-star accommodation with breakfast, airport transfers, and all road tolls.',
    featured: 1,
  },
  {
    slug: 'cultural-triangle-wildlife-expedition',
    title: 'Cultural Triangle & Wildlife Safari',
    days: 5,
    nights: 4,
    category: 'Cultural & Wildlife',
    shortDescription:
      'An immersive 5-day blend of UNESCO ancient capitals in Sigiriya and Polonnaruwa paired with wild elephant herds in Minneriya and Udawalawe.',
    description:
      'Designed for history lovers and wildlife photographers, this 5-day private journey dives deep into Sri Lanka’s ancient Rajarata civilization before heading south to encounter wild Asian elephants in their natural sanctuary.',
    mainImage: '/images/polonnaruwa.webp',
    galleryImages: ['/images/polonnaruwa.webp', '/images/sigiriya-pidurangala.webp', '/images/udawalawe.webp'],
    highlights: [
      'Private guided exploration of Polonnaruwa ancient stone temples',
      'Sunrise ascent of Sigiriya Rock Fortress',
      'Sacred Tooth Relic Temple & Royal Botanical Gardens in Kandy',
      'Private 4x4 jeep safari in Udawalawe National Park',
    ],
    destinations: ['Sigiriya', 'Polonnaruwa', 'Kandy', 'Udawalawe'],
    stops: ['Colombo', 'Sigiriya', 'Polonnaruwa', 'Kandy', 'Udawalawe'],
    itinerary: [
      { day: 1, title: 'Colombo to Sigiriya', description: 'Private transfer to the Cultural Triangle with evening village walk.' },
      { day: 2, title: 'Sigiriya Fortress & Polonnaruwa Ruins', description: 'Morning Lion Rock climb and afternoon cycling or vehicle tour of Polonnaruwa.' },
      { day: 3, title: 'Dambulla Caves to Kandy', description: 'Explore Dambulla Golden Cave Temple and arrive in Kandy for lakeside relaxation.' },
      { day: 4, title: 'Kandy to Udawalawe Sanctuary', description: 'Scenic cross-island drive to Udawalawe and afternoon elephant jeep safari.' },
      { day: 5, title: 'Elephant Transit Home & Departure', description: 'Witness baby elephant feeding before onward transfer to the coast or airport.' },
    ],
    priceText: 'From USD 640 per person',
    additionalInfo: 'Flexible hotel tiers from 3-star boutique to 5-star luxury eco-resorts.',
    featured: 1,
  },
  {
    slug: 'moragalla-bentota-southern-serenity',
    title: 'Moragalla, Bentota & Galle Coastal Escape',
    days: 4,
    nights: 3,
    category: 'Beach Holidays',
    shortDescription:
      'Sun-drenched southern coastal retreat headquartered in Moragalla and Bentota with Madu River mangroves, turtle conservation, and Mirissa whales.',
    description:
      'Experience the finest of Sri Lanka’s tropical southwest coast. Based along the calm turquoise reef of Moragalla and Bentota, enjoy river safaris, marine conservation encounters, whale watching in Mirissa, and colonial heritage in Galle.',
    mainImage: '/images/moragalla.webp',
    galleryImages: ['/images/moragalla.webp', '/images/bentota.webp', '/images/mirissa.webp', '/images/galle.webp'],
    highlights: [
      'Reef-protected swimming and sunsets at Moragalla Beach',
      'Private Madu River mangrove boat safari & cinnamon island tour',
      'Whale and dolphin watching excursion off Mirissa',
      'Sunset stroll along Galle Dutch Fort and Coconut Tree Hill',
    ],
    destinations: ['Moragalla Beach', 'Bentota', 'Galle Fort', 'Mirissa'],
    stops: ['Moragalla', 'Bentota', 'Kosgoda', 'Galle', 'Mirissa'],
    itinerary: [
      { day: 1, title: 'Moragalla Beach Arrival', description: 'Check into your beachfront retreat in Moragalla with barefoot sunset dining.' },
      { day: 2, title: 'Bentota Water Sports & Madu River Safari', description: 'Morning lagoon jet-skiing or kayaking followed by mangrove boat exploration.' },
      { day: 3, title: 'Mirissa Whale Watching & Galle Fort', description: 'Early morning Indian Ocean expedition and golden-hour tour of Galle Fort.' },
      { day: 4, title: 'Leisure Morning & Departure', description: 'Ayurvedic spa session in Beruwala/Moragalla prior to departure.' },
    ],
    priceText: 'From USD 420 per person',
    additionalInfo: 'Ideal extension before or after an island round tour.',
    featured: 1,
  },
  {
    slug: 'misty-highlands-waterfall-trails',
    title: 'Misty Highlands & Waterfall Trails',
    days: 6,
    nights: 5,
    category: 'Nature & Adventure',
    shortDescription:
      'Trek emerald tea estates, raft Kitulgala rainforest rapids, chase Ravana and Diyaluma waterfalls, and savour crisp mountain mornings.',
    description:
      'Escape into Sri Lanka’s lush central highlands. From white-water rafting in Kitulgala to sacred sunrise views near Adam’s Peak, colonial tea bungalows in Nuwara Eliya, and infinity pools atop Diyaluma Falls in Ella.',
    mainImage: '/images/ella.webp',
    galleryImages: ['/images/ella.webp', '/images/diyaluma-falls.webp', '/images/ravana-falls.webp', '/images/kitulgala.webp'],
    highlights: [
      'White-water rafting & rainforest canyoning in Kitulgala',
      'Tea tasting in historic Nuwara Eliya plantations',
      'Guided hike to upper Diyaluma Falls natural rock pools',
      'Sunrise trek up Ella Rock and Nine Arch Bridge viewpoint',
    ],
    destinations: ['Nuwara Eliya', 'Ella', 'Kitulgala'],
    stops: ['Colombo', 'Kitulgala', 'Nuwara Eliya', 'Ella', 'Koslanda'],
    itinerary: [
      { day: 1, title: 'Kitulgala Rainforest & Rafting', description: 'Adrenaline-filled Kelani River rafting amidst lush wet-zone jungle.' },
      { day: 2, title: 'Ascent to Nuwara Eliya', description: 'Pass Devon and St. Clair’s Falls on your climb into Ceylon tea country.' },
      { day: 3, title: 'Horton Plains & World’s End', description: 'Dawn cloud-forest trek across misty plateau plains and Baker’s Falls.' },
      { day: 4, title: 'Hill Train to Ella', description: 'Iconic blue-train panorama across tea valleys and mountain viaducts.' },
      { day: 5, title: 'Diyaluma & Ravana Waterfalls', description: 'Full-day guided waterfall circuit and natural infinity-pool swim.' },
      { day: 6, title: 'Return Coastward', description: 'Relaxed transfer back to Moragalla or Colombo International Airport.' },
    ],
    priceText: 'From USD 730 per person',
    additionalInfo: 'Includes licensed trekking guides and safety equipment for adventure activities.',
    featured: 0,
  },
  {
    slug: 'luxury-honeymoon-island-escape',
    title: 'Royal Sri Lanka Honeymoon Escape',
    days: 8,
    nights: 7,
    category: 'Honeymoon Packages',
    shortDescription:
      'Candlelit tea-estate bungalows, boutique jungle villas in Sigiriya, private wildlife drives, and cliffside ocean sunsets in Bentota and Mirissa.',
    description:
      'Crafted exclusively for couples seeking privacy, romance, and timeless Sri Lankan elegance. Enjoy private plunge-pool villas, scenic train rides, intimate beachfront dinners in Moragalla and Bentota, and bespoke concierge care throughout.',
    mainImage: '/images/bentota-resort.webp',
    galleryImages: ['/images/bentota-resort.webp', '/images/mirissa-coconut.webp', '/images/nuwara-eliya.webp'],
    highlights: [
      'Handpicked boutique luxury hotels & cliffside resorts',
      'Private candlelit beach dining in Bentota / Moragalla',
      'Scenic first-class observation train through the hills',
      'Couples’ authentic Ayurvedic wellness ritual',
    ],
    destinations: ['Sigiriya', 'Kandy', 'Nuwara Eliya', 'Ella', 'Yala National Park', 'Mirissa', 'Bentota', 'Moragalla Beach'],
    stops: ['Negombo', 'Sigiriya', 'Kandy', 'Nuwara Eliya', 'Ella', 'Yala', 'Bentota', 'Moragalla'],
    itinerary: [
      { day: 1, title: 'Boutique Coastal Arrival', description: 'VIP airport welcome with fresh orchid garlands and private luxury sedan transfer.' },
      { day: 2, title: 'Sigiriya Forest Villa', description: 'Private sunset viewpoint overlooking Lion Rock and candlelit dinner.' },
      { day: 3, title: 'Kandy Hillside Retreat', description: 'Royal botanical stroll and cultural heritage experience.' },
      { day: 4, title: 'Colonial Tea Bungalow Stay', description: 'Afternoon high tea in the misty gardens of Nuwara Eliya.' },
      { day: 5, title: 'Ella Panoramic Ridge', description: 'Boutique cliffside lodge overlooking Ella Gap.' },
      { day: 6, title: 'Private Yala Luxury Camp', description: 'Evening game drive followed by starlit bush dining.' },
      { day: 7, title: 'Bentota & Moragalla Oceanfront Spa', description: 'Unwind in cliffside suites overlooking the Indian Ocean.' },
      { day: 8, title: 'Farewell Transfers', description: 'Leisurely ocean-view breakfast before private airport drop-off.' },
    ],
    priceText: 'From USD 1,450 per person (Boutique 5-Star)',
    additionalInfo: 'Complimentary honeymoon bed decor, couples’ spa voucher, and bespoke dining.',
    featured: 1,
  },
  {
    slug: 'yala-udawalawe-leopard-safari',
    title: 'Yala & Udawalawe Wildlife Safari',
    days: 3,
    nights: 2,
    category: 'Wildlife Safaris',
    shortDescription:
      'Focused 3-day south-coast safari departing Moragalla & Bentota to witness wild elephants at Udawalawe and elusive leopards in Yala.',
    description:
      'Ideal for travellers staying in Moragalla, Bentota, or Galle who want an unforgettable wildlife immersion. Combine Sri Lanka’s two most iconic national parks with experienced naturalist trackers.',
    mainImage: '/images/yala-leopard.webp',
    galleryImages: ['/images/yala-leopard.webp', '/images/yala-elephants.webp', '/images/udawalawe.webp'],
    highlights: [
      'Private 4x4 safari jeeps with veteran wildlife trackers',
      'Full morning game drive in Yala National Park Block 1',
      'Afternoon elephant herds & birdlife safari in Udawalawe',
      'Direct pickup & drop-off from Moragalla / Bentota / Colombo',
    ],
    destinations: ['Udawalawe', 'Yala National Park'],
    stops: ['Moragalla', 'Udawalawe', 'Yala', 'Moragalla'],
    itinerary: [
      { day: 1, title: 'Udawalawe Afternoon Safari', description: 'Morning pickup from Moragalla/Bentota and afternoon jeep safari across open grasslands.' },
      { day: 2, title: 'Full Dawn Yala Leopard Drive', description: 'Enter Yala at sunrise for peak leopard, sloth bear, and crocodile sightings.' },
      { day: 3, title: 'Coastal Return via Galle', description: 'Return along scenic southern beaches with optional Galle Fort stop.' },
    ],
    priceText: 'From USD 360 per person',
    additionalInfo: 'Park entrance fees and private safari jeeps can be bundled upon inquiry.',
    featured: 0,
  },
];

const SEED_DESTINATIONS = [
  {
    slug: 'sigiriya',
    name: 'Sigiriya',
    location: 'Matale District, Central Province',
    region: 'Cultural Triangle',
    mainImage: '/images/sigiriya.webp',
    additionalImages: ['/images/sigiriya-pidurangala.webp'],
    shortDescription:
      'Ancient 5th-century sky citadel rising 200 meters above lush jungle canopy, famed for royal frescoes, mirror wall, and landscaped water gardens.',
    description:
      'Often called the Eighth Wonder of the World, Sigiriya Lion Rock Fortress stands as an extraordinary feat of ancient Sri Lankan urban planning and artistry. Built by King Kashyapa I, the UNESCO World Heritage monolith rewards climbers with breathtaking 360-degree jungle panoramas.',
    attractions: ['Sigiriya Lion Rock Citadel', 'Pidurangala Rock Sunrise Viewpoint', 'Royal Water Gardens', 'Sigiriya Museum', 'Minneriya Elephant Gathering'],
    activities: ['Sunrise Fortress Ascent', 'Pidurangala Hike', 'Village Bullock Cart & Catamaran Tour', 'Hot Air Ballooning (Seasonal)'],
    bestTimeToVisit: 'January to April & July to September',
    travelInfo: 'Approximately 4 hours from Colombo Airport and 5 hours from Moragalla via Kurunegala expressway.',
    featured: 1,
  },
  {
    slug: 'ella',
    name: 'Ella',
    location: 'Badulla District, Uva Province',
    region: 'Hill Country',
    mainImage: '/images/ella.webp',
    additionalImages: ['/images/ella-train.webp', '/images/ravana-falls.webp'],
    shortDescription:
      'Bohemian mountain village nestled amidst emerald tea hills, famous for Nine Arch Bridge, Little Adam’s Peak, and dramatic valley viewpoints.',
    description:
      'Framed by cloud-kissed ridges and terraced tea estates, Ella offers cool mountain air, scenic railway bridges, and thrilling ridge hikes. Watch the iconic blue highland train glide over the colonial Nine Arch Bridge before dining with views through Ella Gap.',
    attractions: ['Nine Arch Bridge', 'Little Adam’s Peak', 'Ella Rock', 'Ravana Falls', 'Diyaluma Falls'],
    activities: ['Scenic Train Journey', 'Tea Estate Walks', 'Waterfall Swimming', 'Sri Lankan Cooking Classes'],
    bestTimeToVisit: 'January to May',
    travelInfo: 'Accessible by the world-famous Kandy–Ella train route or a 4.5-hour scenic drive from Moragalla.',
    featured: 1,
  },
  {
    slug: 'kandy',
    name: 'Kandy',
    location: 'Kandy District, Central Province',
    region: 'Hill Country',
    mainImage: '/images/kandy.webp',
    additionalImages: ['/images/polonnaruwa.webp'],
    shortDescription:
      'Sri Lanka’s sacred hill capital set around a serene lake, home to the Temple of the Sacred Tooth Relic and lush botanical gardens.',
    description:
      'Surrounded by verdant hills and cultural devotion, Kandy was the last royal capital of ancient Sri Lanka. Experience rhythmic Kandyan drummers during evening offerings at Sri Dalada Maligawa and wander among giant tropical palms in Peradeniya.',
    attractions: ['Temple of the Sacred Tooth Relic', 'Kandy Lake', 'Peradeniya Royal Botanical Gardens', 'Bahirawakanda Buddha Statue'],
    activities: ['Evening Temple Rituals', 'Traditional Kandyan Dance Show', 'Gem & Batik Workshop Visits'],
    bestTimeToVisit: 'December to April & August (Esala Perahera Festival)',
    travelInfo: 'About 3 hours from Colombo and 4 hours from Moragalla Beach.',
    featured: 1,
  },
  {
    slug: 'galle-fort',
    name: 'Galle Fort',
    location: 'Galle, Southern Province',
    region: 'Southern Coast',
    mainImage: '/images/galle.webp',
    additionalImages: ['/images/mirissa.webp'],
    shortDescription:
      'Living 17th-century UNESCO fortress blending Dutch-colonial cobblestones, boutique cafes, ocean ramparts, and the iconic white lighthouse.',
    description:
      'Walking inside Galle Fort feels like stepping into another era where tropical ocean breezes meet centuries-old Portuguese and Dutch architecture. Sunset atop Flag Rock and Pedlar Street’s artisan boutiques make Galle a highlight of every coastal itinerary.',
    attractions: ['Galle Lighthouse', 'Dutch Reformed Church', 'Flag Rock Bastion', 'Maritime Archaeology Museum', 'Pedlar Street Boutiques'],
    activities: ['Sunset Rampart Walk', 'Heritage Architecture Photography', 'Artisan Shopping & Fine Dining'],
    bestTimeToVisit: 'November to April',
    travelInfo: 'Just 55 minutes south from Moragalla Beach via the coastal road or Southern Expressway.',
    featured: 1,
  },
  {
    slug: 'yala-national-park',
    name: 'Yala National Park',
    location: 'Hambantota & Monaragala Districts',
    region: 'Wildlife & South East',
    mainImage: '/images/yala-leopard.webp',
    additionalImages: ['/images/yala-elephants.webp'],
    shortDescription:
      'Sri Lanka’s premier wildlife sanctuary renowned globally for one of the highest densities of wild Sri Lankan leopards alongside elephants and sloth bears.',
    description:
      'Spanning coastal dunes, monsoon forest, and tranquil lagoons bordering the Indian Ocean, Yala National Park delivers thrilling 4x4 safari encounters. Early morning drives bring unforgettable sightings of Sri Lankan leopards, tusker elephants, and colourful migratory birds.',
    attractions: ['Yala Block 1 Leopard Territory', 'Patanangala Beach', 'Sithulpawwa Rock Temple', 'Coastal Lagoons'],
    activities: ['Sunrise & Sunset 4x4 Jeep Safaris', 'Wildlife Photography Expeditions', 'Luxury Tented Glamping'],
    bestTimeToVisit: 'February to July (Dry Season Peak Sightings)',
    travelInfo: 'Approximately 3.5 hours from Moragalla via the Southern Expressway.',
    featured: 1,
  },
  {
    slug: 'mirissa',
    name: 'Mirissa',
    location: 'Matara District, Southern Province',
    region: 'Southern Coast',
    mainImage: '/images/mirissa.webp',
    additionalImages: ['/images/mirissa-coconut.webp'],
    shortDescription:
      'Crescent-shaped tropical bay prized for blue whale watching expeditions, Coconut Tree Hill palm cliffs, and vibrant golden sunsets.',
    description:
      'Mirissa pairs laid-back surf culture with extraordinary marine biodiversity. Between November and April, deep ocean trenches just offshore attract blue whales, sperm whales, and acrobatic spinner dolphins.',
    attractions: ['Coconut Tree Hill', 'Mirissa Crescent Beach', 'Parrot Rock Island', 'Secret Beach'],
    activities: ['Blue Whale & Dolphin Watching', 'Beginner Surfing', 'Snorkelling with Sea Turtles'],
    bestTimeToVisit: 'November to April',
    travelInfo: 'Around 1.5 hours from Moragalla along the picturesque Southern Expressway.',
    featured: 1,
  },
  {
    slug: 'bentota',
    name: 'Bentota',
    location: 'Galle District, Southern Province',
    region: 'West & South Coast',
    mainImage: '/images/bentota.webp',
    additionalImages: ['/images/bentota-resort.webp', '/images/moragalla.webp'],
    shortDescription:
      'Sri Lanka’s celebrated luxury resort coast offering pristine golden beaches, Madu River mangrove lagoons, and serene water sports.',
    description:
      'Located moments from our home base in Moragalla, Bentota combines palm-lined golden sands with tranquil river adventures and Geoffrey Bawa architectural masterpieces like Lunuganga Estate.',
    attractions: ['Bentota Golden Beach', 'Brief Garden & Lunuganga Estate', 'Bentota River & Mangroves', 'Kosgoda Turtle Hatchery'],
    activities: ['River Boat Safaris', 'Jet Skiing & Paddleboarding', 'Ayurvedic Spa Retreats'],
    bestTimeToVisit: 'November to April (Calm Seas)',
    travelInfo: 'Just 5 minutes across the Bentota Bridge from Moragalla.',
    featured: 1,
  },
  {
    slug: 'moragalla',
    name: 'Moragalla Beach',
    location: 'Beruwala, Kalutara District',
    region: 'West & South Coast',
    mainImage: '/images/moragalla.webp',
    additionalImages: ['/images/bentota-harbour.webp', '/images/moragalla-hero.webp'],
    shortDescription:
      'The tranquil coastal home of Serene Srilanka Tours — sheltered by an offshore coral reef for calm emerald swimming, snorkeling, and golden sunsets.',
    description:
      'Tucked gently between Beruwala and Bentota, Moragalla Beach is a hidden coastal sanctuary protected by a natural coral reef. Calm crystal-clear waters make it ideal year-round for safe swimming, snorkelling, windsurfing, and serene oceanfront sunsets away from crowded resorts.',
    attractions: ['Moragalla Coral Reef Lagoon', 'Barberyn Island Lighthouse', 'Beruwala Fishery Harbour', 'Kande Viharaya Temple'],
    activities: ['Reef Snorkelling & Calm Swimming', 'Sunset Beach Walks', 'Kite & Windsurfing', 'Ayurvedic Wellness'],
    bestTimeToVisit: 'November to May (Prime Calm Water), accessible year-round',
    travelInfo: 'Home of Serene Srilanka Tours — 1 hour 30 minutes south of Colombo Airport via Southern Expressway.',
    featured: 1,
  },
  {
    slug: 'nuwara-eliya',
    name: 'Nuwara Eliya',
    location: 'Nuwara Eliya District, Central Province',
    region: 'Hill Country',
    mainImage: '/images/nuwara-eliya.webp',
    additionalImages: ['/images/diyaluma-falls.webp'],
    shortDescription:
      'Ceylon tea capital perched at 1,868 meters elevation, celebrated for emerald rolling tea estates, misty mornings, and colonial heritage.',
    description:
      'Known affectionately as Little England, Nuwara Eliya surrounds visitors with cool crisp air, strawberry farms, colonial post offices, and some of the world’s finest high-grown Ceylon tea estates.',
    attractions: ['Labukele & Pedro Tea Estates', 'Gregory Lake', 'Horton Plains National Park', 'Hakgala Botanical Gardens'],
    activities: ['Ceylon Tea Tasting Tours', 'Boating on Gregory Lake', 'Highland Cloud Forest Trekking'],
    bestTimeToVisit: 'February to May & August to September',
    travelInfo: 'Approximately 5 hours from Moragalla or 2.5 hours from Kandy.',
    featured: 1,
  },
  {
    slug: 'udawalawe',
    name: 'Udawalawe',
    location: 'Sabaragamuwa & Uva Border',
    region: 'Wildlife & South East',
    mainImage: '/images/udawalawe.webp',
    additionalImages: ['/images/yala-elephants.webp'],
    shortDescription:
      'Open-savanna sanctuary and Sri Lanka’s top destination for guaranteed close-up sightings of wild Asian elephant herds year-round.',
    description:
      'Built around the expansive Udawalawe Reservoir, the park’s open plains make spotting herds of wild elephants, water buffalo, sambar deer, and eagles effortless. Combine your safari with a visit to the ethical Udawalawe Elephant Transit Home.',
    attractions: ['Udawalawe National Park', 'Udawalawe Elephant Transit Home', 'Udawalawe Reservoir'],
    activities: ['Half-Day Private Jeep Safari', 'Elephant Orphan Feeding Observation', 'Birdwatching'],
    bestTimeToVisit: 'Year-round (Peak clarity May to September)',
    travelInfo: 'Approximately 2 hours 45 minutes from Moragalla Beach via the Southern Expressway.',
    featured: 1,
  },
];

const SEED_GALLERY = [
  {
    title: 'Moragalla Reef Sanctuary',
    description: 'Golden palms and calm reef-sheltered shoreline in Moragalla, home of Serene Srilanka Tours.',
    category: 'Beaches',
    imageUrl: '/images/moragalla.webp',
    source: 'Wikimedia Commons (File:Moragalla.jpg)',
    license: 'Creative Commons Attribution-Share Alike',
    photographer: 'Wikimedia Commons Contributor',
  },
  {
    title: 'Bentota Tropical Coastline',
    description: 'Sunlit golden beach stretch beside the Bentota lagoon and Indian Ocean.',
    category: 'Beaches',
    imageUrl: '/images/moragalla-hero.webp',
    source: 'Wikimedia Commons (File:Sri_Lanka,_Bentota,_beach_(2).JPG)',
    license: 'Creative Commons Attribution-Share Alike',
    photographer: 'Wikimedia Commons Contributor',
  },
  {
    title: 'Mirissa Crescent Bay',
    description: 'Turquoise waves rolling across golden sands in southern Sri Lanka.',
    category: 'Beaches',
    imageUrl: '/images/mirissa.webp',
    source: 'Wikimedia Commons (File:Mirissa_Beach_Sri_Lanka.jpg)',
    license: 'Creative Commons Attribution-Share Alike',
    photographer: 'Wikimedia Commons Contributor',
  },
  {
    title: 'Coconut Tree Hill, Mirissa',
    description: 'Iconic red-earth headland crowned with tall coconut palms overlooking the ocean.',
    category: 'Beaches',
    imageUrl: '/images/mirissa-coconut.webp',
    source: 'Wikimedia Commons (File:Coconut_Tree_Hill,_Sri_Lanka.jpg)',
    license: 'Creative Commons Attribution-Share Alike',
    photographer: 'Wikimedia Commons Contributor',
  },
  {
    title: 'Sri Lankan Leopard in Yala',
    description: 'Wild Panthera pardus kotiya resting along a forest track inside Yala National Park.',
    category: 'Wildlife',
    imageUrl: '/images/yala-leopard.webp',
    source: 'Wikimedia Commons (File:Sri_Lankan_Leopard_-_Yala_National_Park.jpg)',
    license: 'Creative Commons Attribution-Share Alike',
    photographer: 'Wikimedia Commons Contributor',
  },
  {
    title: 'Elephants at Udawalawe',
    description: 'Wild Asian elephants bathing along the scenic waterhole edge in Udawalawe.',
    category: 'Wildlife',
    imageUrl: '/images/udawalawe.webp',
    source: 'Wikimedia Commons (File:Bathing_elephants._Udawalawe_National_Park._Sri_Lanka.jpg)',
    license: 'Creative Commons Attribution-Share Alike',
    photographer: 'Wikimedia Commons Contributor',
  },
  {
    title: 'Yala Wild Elephant Herd',
    description: 'Elephants roaming across golden grasslands in southeastern Sri Lanka.',
    category: 'Wildlife',
    imageUrl: '/images/yala-elephants.webp',
    source: 'Wikimedia Commons (File:Elephants_playing_in_the_Yala_National_Park.jpg)',
    license: 'Creative Commons Attribution-Share Alike',
    photographer: 'Wikimedia Commons Contributor',
  },
  {
    title: 'Labukele Tea Highlands, Nuwara Eliya',
    description: 'Velvet green rows of Ceylon tea rising across Sri Lanka’s misty central plateau.',
    category: 'Mountains',
    imageUrl: '/images/nuwara-eliya.webp',
    source: 'Wikimedia Commons (File:SL_NuwaraEDistrict_asv2020-01_img01_Labukele_tea_field.jpg)',
    license: 'Creative Commons Attribution-Share Alike 4.0',
    photographer: 'A.Savin',
  },
  {
    title: 'Nine Arch Bridge & Highland Train, Ella',
    description: 'The iconic stone viaduct hidden deep within misty highland greenery.',
    category: 'Mountains',
    imageUrl: '/images/ella.webp',
    source: 'Wikimedia Commons (File:Ella_Nine_Arch_Bridge_Sri_Lanka.jpg)',
    license: 'Creative Commons Attribution-Share Alike',
    photographer: 'Wikimedia Commons Contributor',
  },
  {
    title: 'Sacred Peak of Sri Pada (Adam’s Peak)',
    description: 'Morning mist drifting around the sacred conical summit in the central highlands.',
    category: 'Mountains',
    imageUrl: '/images/adams-peak.webp',
    source: "Wikimedia Commons (File:Sri_Pada_(Adam's_peak)_view._Sri_Lanka.jpg)",
    license: 'Creative Commons Attribution-Share Alike',
    photographer: 'Wikimedia Commons Contributor',
  },
  {
    title: 'Ravana Falls Cascade, Ella',
    description: 'Multi-tiered mountain waterfall plunging through emerald rock faces near Ella.',
    category: 'Waterfalls',
    imageUrl: '/images/ravana-falls.webp',
    source: 'Wikimedia Commons (File:SL_Ella_asv2020-01_img01_Ravana_Falls.jpg)',
    license: 'Creative Commons Attribution-Share Alike 4.0',
    photographer: 'A.Savin',
  },
  {
    title: 'Diyaluma Falls, Koslanda',
    description: 'Sri Lanka’s second-highest waterfall tumbling dramatically over highland cliffs.',
    category: 'Waterfalls',
    imageUrl: '/images/diyaluma-falls.webp',
    source: 'Wikimedia Commons (File:Diyaluma_Falls_1.jpg)',
    license: 'Creative Commons Attribution-Share Alike',
    photographer: 'Wikimedia Commons Contributor',
  },
  {
    title: 'Sigiriya Lion Rock Fortress',
    description: '5th-century royal palace rising above ancient symmetrical water gardens.',
    category: 'Culture',
    imageUrl: '/images/sigiriya.webp',
    source: 'Wikimedia Commons (File:Sigiriya,_Rock_Fortress.jpg)',
    license: 'Creative Commons Attribution-Share Alike',
    photographer: 'Wikimedia Commons Contributor',
  },
  {
    title: 'Temple of the Sacred Tooth Relic, Kandy',
    description: 'Golden-roofed sanctuary reflecting across calm waters in Sri Lanka’s cultural capital.',
    category: 'Culture',
    imageUrl: '/images/kandy.webp',
    source: 'Wikimedia Commons (File:Temple_of_the_Tooth,_Kandy.jpg)',
    license: 'Creative Commons Attribution-Share Alike',
    photographer: 'Wikimedia Commons Contributor',
  },
  {
    title: 'Galle Dutch Fort Lighthouse',
    description: 'Historic coastal beacon standing proud atop UNESCO colonial stone ramparts.',
    category: 'Culture',
    imageUrl: '/images/galle.webp',
    source: 'Wikimedia Commons (File:Lighthouse_Galle_Sri_Lanka.JPG)',
    license: 'Creative Commons Attribution-Share Alike',
    photographer: 'Wikimedia Commons Contributor',
  },
  {
    title: 'Sigiriya View from Pidurangala',
    description: 'Adventurous boulder climb rewarding hikers with panoramic sunrise views across Sigiriya.',
    category: 'Adventure',
    imageUrl: '/images/sigiriya-pidurangala.webp',
    source: 'Wikimedia Commons (File:Sigiriya_Rock_Fortress_View_from_Pidurangala_Rock.jpg)',
    license: 'Creative Commons Attribution-Share Alike',
    photographer: 'Wikimedia Commons Contributor',
  },
  {
    title: 'Kelani River Rapids, Kitulgala',
    description: 'Emerald rainforest river celebrated for white-water rafting and canyon trekking.',
    category: 'Adventure',
    imageUrl: '/images/kitulgala.webp',
    source: 'Wikimedia Commons (File:SL01kitulgala.jpg)',
    license: 'Creative Commons Attribution-Share Alike',
    photographer: 'Wikimedia Commons Contributor',
  },
  {
    title: 'Saman Villas Boutique Resort, Bentota',
    description: 'Cliffside luxury oceanfront suites minutes from Moragalla Beach.',
    category: 'Hotels and Resorts',
    imageUrl: '/images/bentota-resort.webp',
    source: 'Wikimedia Commons (File:Saman_Villas_Bentota.JPG)',
    license: 'Creative Commons Attribution-Share Alike',
    photographer: 'Wikimedia Commons Contributor',
  },
  {
    title: 'Colombo Oceanfront Skyline',
    description: 'Modern luxury hospitality overlooking Galle Face Green along the Indian Ocean.',
    category: 'Hotels and Resorts',
    imageUrl: '/images/colombo.webp',
    source: 'Wikimedia Commons (File:One_Galle_Face,_Colombo.jpg)',
    license: 'Creative Commons Attribution-Share Alike',
    photographer: 'Wikimedia Commons Contributor',
  },
];

const SEED_REVIEWS = [
  {
    customerName: 'Charlotte & James Thornton',
    country: 'United Kingdom',
    rating: 5,
    description:
      'Serene Srilanka Tours turned our 7-day Island Discovery trip into the holiday of a lifetime. Starting with warm hospitality in Moragalla and ending with leopards in Yala, every hotel and hidden tea-country viewpoint exceeded expectations.',
    status: 'approved',
  },
  {
    customerName: 'Lukas Schneider',
    country: 'Germany',
    rating: 5,
    description:
      'Immaculate private vehicle, punctual chauffeur-guide, and truly authentic Sri Lankan moments we would never have found alone. The sunset on Moragalla Beach and the Ella train ride were unforgettable.',
    status: 'approved',
  },
  {
    customerName: 'Amélie Laurent',
    country: 'France',
    rating: 5,
    description:
      'We booked our honeymoon tour from Paris and communication over WhatsApp was effortless. Everything was customised to our pace — Sigiriya at dawn, private Madu River boat ride, and luxury stays near Bentota.',
    status: 'approved',
  },
  {
    customerName: 'Daniel & Priya Patel',
    country: 'Australia',
    rating: 5,
    description:
      'Travelling with two young kids across Sri Lanka felt completely stress-free thanks to the Moragalla team. Udawalawe elephants and Galle Fort at sunset remain our family’s favourite travel memories.',
    status: 'approved',
  },
];

export async function seedDatabase() {
  // Seed initial admin user strictly from environment variables (never hardcoded secrets)
  const adminCount = db.prepare('SELECT COUNT(*) AS count FROM admins').get().count;
  if (adminCount === 0) {
    if (env.adminUsername && env.adminPassword) {
      const hash = await bcrypt.hash(env.adminPassword, 12);
      db.prepare('INSERT INTO admins (username, password_hash) VALUES (?, ?)').run(
        env.adminUsername,
        hash
      );
      console.log(`[Seed] Initialized admin account "${env.adminUsername}" from environment.`);
    } else {
      console.warn(
        '[Seed] ADMIN_USERNAME / ADMIN_PASSWORD not set in .env; no admin account created.'
      );
    }
  }

  // Seed default site settings
  const insertSetting = db.prepare(
    'INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)'
  );
  for (const [k, v] of Object.entries(DEFAULT_SETTINGS)) {
    insertSetting.run(k, v);
  }
  // Migrate legacy SVG placeholder logo to official brand logo if unchanged
  db.prepare("UPDATE site_settings SET value = '/logo-white.png' WHERE key = 'logo_url' AND value = '/logo.svg'").run();

  // Seed tours if empty
  const tourCount = db.prepare('SELECT COUNT(*) AS count FROM tours').get().count;
  if (tourCount === 0) {
    const insertTour = db.prepare(
      `INSERT INTO tours (
        slug, title, days, nights, short_description, description, category,
        main_image, gallery_images, highlights, destinations, stops, itinerary,
        price_text, additional_info, featured, published
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`
    );
    for (const t of SEED_TOURS) {
      insertTour.run(
        t.slug,
        t.title,
        t.days,
        t.nights,
        t.shortDescription,
        t.description,
        t.category,
        t.mainImage,
        JSON.stringify(t.galleryImages),
        JSON.stringify(t.highlights),
        JSON.stringify(t.destinations),
        JSON.stringify(t.stops),
        JSON.stringify(t.itinerary),
        t.priceText,
        t.additionalInfo,
        t.featured
      );
    }
  }

  // Seed destinations if empty
  const destCount = db.prepare('SELECT COUNT(*) AS count FROM destinations').get().count;
  if (destCount === 0) {
    const insertDest = db.prepare(
      `INSERT INTO destinations (
        slug, name, location, region, main_image, additional_images, short_description,
        description, attractions, activities, best_time_to_visit, travel_info, featured
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const d of SEED_DESTINATIONS) {
      insertDest.run(
        d.slug,
        d.name,
        d.location,
        d.region,
        d.mainImage,
        JSON.stringify(d.additionalImages),
        d.shortDescription,
        d.description,
        JSON.stringify(d.attractions),
        JSON.stringify(d.activities),
        d.bestTimeToVisit,
        d.travelInfo,
        d.featured
      );
    }
  }

  // Seed gallery if empty
  const galleryCount = db.prepare('SELECT COUNT(*) AS count FROM gallery_images').get().count;
  if (galleryCount === 0) {
    let attributions = {};
    try {
      const attrFile = path.join(env.publicImagesDir, 'attributions.json');
      if (fs.existsSync(attrFile)) {
        attributions = JSON.parse(fs.readFileSync(attrFile, 'utf8'));
      }
    } catch {
      attributions = {};
    }

    const insertGallery = db.prepare(
      `INSERT INTO gallery_images (title, description, category, image_url, source, license, photographer)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    );
    for (const g of SEED_GALLERY) {
      const basename = path.basename(g.imageUrl);
      const attr = attributions[basename];
      insertGallery.run(
        g.title,
        g.description,
        g.category,
        g.imageUrl,
        attr?.commonsPage ? `Wikimedia Commons (${attr.file})` : g.source,
        attr?.license || g.license,
        attr?.artist || g.photographer
      );
    }
  }

  // Seed reviews if empty
  const reviewCount = db.prepare('SELECT COUNT(*) AS count FROM reviews').get().count;
  if (reviewCount === 0) {
    const insertReview = db.prepare(
      `INSERT INTO reviews (customer_name, country, rating, description, status)
       VALUES (?, ?, ?, ?, ?)`
    );
    for (const r of SEED_REVIEWS) {
      insertReview.run(r.customerName, r.country, r.rating, r.description, r.status);
    }
  }
}
