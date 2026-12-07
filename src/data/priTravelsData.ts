import heroCoastImg from '../assets/images/hero_sri_lanka_coast_1796652633206.jpg';
import welcomeCoastImg from '../assets/images/welcome_ambalangoda_coast_1796649985496.jpg';
import galleFortImg from '../assets/images/dest_galle_fort_1796652634181.jpg';
import ellaBridgeImg from '../assets/images/dest_ella_bridge_1796652633570.jpg';
import sigiriyaRockImg from '../assets/images/dest_sigiriya_rock_1796652634221.jpg';
import kandyTempleImg from '../assets/images/dest_kandy_temple_1796652634725.jpg';
import yalaLeopardImg from '../assets/images/dest_yala_leopard_1796652636308.jpg';
import maduRiverImg from '../assets/images/madu_river_balapitiya_1796650731136.jpg';
import homestayFamilyImg from '../assets/images/homestay_sri_lanka_family_1796650723206.jpg';
import homestayFoodImg from '../assets/images/homestay_sri_lanka_food_1796650722931.jpg';
import homestayHillCountryImg from '../assets/images/homestay_hill_country_1796650723849.jpg';
import homestayCoastalImg from '../assets/images/homestay_coastal_veranda_1796650723479.jpg';

export type PageRoute =
  | 'home'
  | 'about'
  | 'destinations'
  | 'packages'
  | 'homestays'
  | 'tour-details'
  | 'gallery'
  | 'contact';

export interface SearchFilterState {
  destination: string;
  travelDate: string;
  travellers: string;
}

export interface DestinationItem {
  id: string;
  name: string;
  region: 'South Coast' | 'Hill Country' | 'Cultural Triangle' | 'Wildlife';
  tagline: string;
  description: string;
  bestTime: string;
  highlights: string[];
  image: string;
  alt: string;
}

export interface TourDay {
  day: number;
  title: string;
  summary: string;
  overnight: string;
}

export interface TourPackage {
  id: string;
  slug: string;
  title: string;
  durationDays: number;
  durationLabel: string;
  category: 'Highlights' | 'Beach' | 'Culture' | 'Hill Country' | 'Wildlife';
  regions: string[];
  shortDescription: string;
  overview: string;
  image: string;
  alt: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: TourDay[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  recommendedDestinations: string[];
  image: string;
  alt: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  location: string;
  category: 'Coastline & Beaches' | 'Hill Country' | 'Heritage & Temples' | 'Wildlife & Safari' | 'Culinary & Moments';
  image: string;
  alt: string;
}

export interface HomestayLocationExample {
  id: string;
  location: string;
  regionLabel: string;
  description: string;
  culturalMoments: string[];
  image: string;
  alt: string;
}

export const IMAGES = {
  hero: heroCoastImg,
  welcome: welcomeCoastImg,
  galle: galleFortImg,
  ella: ellaBridgeImg,
  sigiriya: sigiriyaRockImg,
  mirissa: heroCoastImg,
  kandy: kandyTempleImg,
  yala: yalaLeopardImg,
  food: homestayFoodImg,
  train: ellaBridgeImg,
  sunset: welcomeCoastImg,
  maduRiver: maduRiverImg,
  homestayFamily: homestayFamilyImg,
  homestayFood: homestayFoodImg,
  homestayHillCountry: homestayHillCountryImg,
  homestayCoastal: homestayCoastalImg,
} as const;

export const CONTACT_INFO = {
  brand: 'PRI Travels',
  location: 'Ambalangoda, Galle, Sri Lanka',
  phoneDisplay: '0743802818',
  whatsappDisplay: '+94 74 380 2818',
  whatsappNumber: '94743802818',
  telHref: 'tel:+94743802818',
  email: 'piyal.batuwangala210@gmail.com',
  hours: 'Daily 07:00 AM – 09:30 PM (Sri Lanka Time)',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildEmailUrl(subject: string, body: string): string {
  return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'galle',
    name: 'Galle',
    region: 'South Coast',
    tagline: 'Historic Dutch Fort and coastal charm.',
    description:
      'Stroll along 17th-century coral-stone ramparts at golden hour, browse boutique spice and craft shops, and unwind along the southern palm beaches just minutes from our Ambalangoda home base.',
    bestTime: 'December – April',
    highlights: ['Galle Dutch Fort Ramparts', 'Galle Lighthouse Sunset', 'Ambalangoda Mask Workshop', 'Unawatuna & Thalpe Reefs'],
    image: IMAGES.galle,
    alt: 'Galle Dutch Fort and lighthouse overlooking the ocean',
  },
  {
    id: 'ella',
    name: 'Ella',
    region: 'Hill Country',
    tagline: 'Scenic mountains, waterfalls and Nine Arch Bridge.',
    description:
      'Breathe crisp mountain air above emerald tea plantations. Watch the iconic blue train cross the Nine Arch Bridge, hike Little Adam’s Peak at sunrise, and cool off beside Ravana Falls.',
    bestTime: 'January – May',
    highlights: ['Nine Arch Bridge', 'Little Adam’s Peak Sunrise', 'Kandy-to-Ella Scenic Rail', 'Ravana Falls & Tea Trails'],
    image: IMAGES.ella,
    alt: 'Nine Arch Bridge surrounded by lush tea hills in Ella',
  },
  {
    id: 'sigiriya',
    name: 'Sigiriya',
    region: 'Cultural Triangle',
    tagline: 'Ancient rock fortress and cultural heritage.',
    description:
      'Ascend King Kashyapa’s 5th-century sky citadel rising dramatically out of the jungle canopy, admiring water gardens, ancient frescoes, and panoramic views from Pidurangala.',
    bestTime: 'January – September',
    highlights: ['Sigiriya Lion Rock Fortress', 'Pidurangala Sunrise Climb', 'Dambulla Cave Temple', 'Minneriya Elephant Gathering'],
  image: IMAGES.sigiriya,
    alt: 'Ancient Sigiriya Rock Fortress rising above tropical forest',
  },
  {
    id: 'mirissa',
    name: 'Mirissa',
    region: 'South Coast',
    tagline: 'Beautiful beaches and whale watching.',
    description:
      'Wake early for ethical blue whale and spinner dolphin excursions off the southern shelf, photograph Coconut Tree Hill at dawn, and dine on freshly grilled seafood by lantern light.',
    bestTime: 'November – April',
    highlights: ['Blue Whale Watching', 'Coconut Tree Hill', 'Secret Beach Cove', 'Sunset Surfing at Weligama'],
    image: IMAGES.mirissa,
    alt: 'Mirissa crescent beach with coconut palms and turquoise sea',
  },
  {
    id: 'kandy',
    name: 'Kandy',
    region: 'Cultural Triangle',
    tagline: 'Temple of the Tooth and cultural experiences.',
    description:
      'Sri Lanka’s last royal capital sits beside a tranquil mist-wrapped lake. Experience evening drumming rituals at the Temple of the Sacred Tooth Relic and walk beneath giant tropical palms at Peradeniya.',
    bestTime: 'December – April',
    highlights: ['Temple of the Sacred Tooth Relic', 'Peradeniya Royal Botanical Gardens', 'Kandy Lake Promenade', 'Traditional Kandyan Dance'],
    image: IMAGES.kandy,
    alt: 'Temple of the Sacred Tooth Relic beside Kandy Lake',
  },
  {
    id: 'yala',
    name: 'Yala',
    region: 'Wildlife',
    tagline: 'Wildlife safaris and nature experiences.',
    description:
      'Explore Sri Lanka’s premier coastal wilderness in private 4x4 safari jeeps with expert trackers, searching for elusive Sri Lankan leopards, sloth bears, wild elephants, and painted storks.',
    bestTime: 'February – July',
    highlights: ['Dawn & Dusk 4x4 Jeep Safaris', 'Sri Lankan Leopard Territory', 'Coastal Lagoons & Birdlife', 'Udawalawe Elephant Transit'],
    image: IMAGES.yala,
    alt: 'Sri Lankan leopard on a rock in Yala National Park',
  },
  {
    id: 'madu-river',
    name: 'Madu River (Maduganga), Balapitiya',
    region: 'South Coast',
    tagline: 'Boat safaris through mangrove forests, scenic islands & wetland wildlife.',
    description:
      'Discover the natural beauty of Madu River in Balapitiya, Sri Lanka. Enjoy a memorable boat safari through beautiful mangrove forests, explore scenic islands, observe local wildlife, and experience the peaceful beauty of Sri Lanka\'s southern wetlands.',
    bestTime: 'Year-round (Calmest Dec – Apr)',
    highlights: ['Mangrove Forest Boat Safari', 'Scenic Lagoon Islands', 'Wetland Wildlife & Birdwatching', 'Peaceful Southern Waterways'],
    image: IMAGES.maduRiver,
    alt: 'Wooden safari boat gliding through lush mangrove forests on Madu River in Balapitiya, Sri Lanka',
  },
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'pkg-highlights',
    slug: 'sri-lanka-highlights',
    title: 'Sri Lanka Highlights',
    durationDays: 7,
    durationLabel: '7 Days',
    category: 'Highlights',
    regions: ['sigiriya', 'kandy', 'ella', 'galle', 'mirissa'],
    shortDescription:
      "Sigiriya Rock Fortress, Kandy's Temple of the Tooth, Ella's misty tea hills, and historic Galle Fort.",
    overview:
      'Our flagship one-week circuit weaves together Sri Lanka’s ancient kingdoms, misty tea-country railways, and sun-drenched southern coast—paced comfortably with a private chauffeur-guide.',
    image: IMAGES.sigiriya,
    alt: 'Sigiriya Rock Fortress on Sri Lanka Highlights tour',
    highlights: [
      'Private sunrise climb at Sigiriya Lion Rock',
      'Evening ceremony at Temple of the Sacred Tooth Relic',
      'Reserved seats on the scenic Kandy-to-Ella mountain train',
      'Sunset walk along historic Galle Dutch Fort',
    ],
    inclusions: [
      'Private air-conditioned vehicle & English-speaking chauffeur-guide',
      'Airport pickup & drop-off at Bandaranaike International Airport',
      '6 nights boutique / 4-star accommodation with daily breakfast',
      'Kandy to Ella scenic train reservation & local bottled water',
    ],
    exclusions: [
      'International flights & Sri Lanka ETA visa',
      'Monument entrance tickets & safari jeep fees (arranged at cost)',
      'Lunches, dinners & personal gratuities',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Journey to the Cultural Triangle',
        summary: 'Warm airport welcome and scenic drive north through coconut estates to Sigiriya.',
        overnight: 'Sigiriya',
      },
      {
        day: 2,
        title: 'Sigiriya Lion Rock & Village Culinary Experience',
        summary: 'Morning ascent of Sigiriya Fortress followed by a traditional wood-fired village lunch.',
        overnight: 'Sigiriya',
      },
      {
        day: 3,
        title: 'Dambulla Caves & Royal Kandy',
        summary: 'Visit golden Dambulla cave shrines and Matale spice gardens before evening drumming in Kandy.',
        overnight: 'Kandy',
      },
      {
        day: 4,
        title: 'Peradeniya Gardens & Tea Country',
        summary: 'Stroll Royal Botanical Gardens, then climb into misty Nuwara Eliya tea plantations.',
        overnight: 'Nuwara Eliya',
      },
      {
        day: 5,
        title: 'Scenic Mountain Train to Ella',
        summary: 'Board the iconic hill-country train past waterfalls and viaducts, arriving in Ella for Nine Arch Bridge.',
        overnight: 'Ella',
      },
      {
        day: 6,
        title: 'Little Adam’s Peak & South Coast Drive',
        summary: 'Sunrise ridge walk in Ella before descending to the palm-lined beaches of Galle and Ambalangoda.',
        overnight: 'Galle / Ambalangoda',
      },
      {
        day: 7,
        title: 'Galle Fort Morning & Airport Transfer',
        summary: 'Explore Galle Dutch Fort’s cobbled lanes and artisan shops before your return drive to the airport.',
        overnight: 'Departure',
      },
    ],
  },
  {
    id: 'pkg-beach',
    slug: 'tropical-beach-escape',
    title: 'Tropical Beach Escape',
    durationDays: 5,
    durationLabel: '5 Days',
    category: 'Beach',
    regions: ['galle', 'mirissa', 'madu-river'],
    shortDescription:
      'Relax along Bentota, Ambalangoda, and Mirissa with whale watching, sunset coves, and Galle Fort strolls.',
    overview:
      'Designed around Sri Lanka’s turquoise southern shoreline, this relaxed coastal getaway pairs boutique beachfront stays with whale watching, river safaris, and Ambalangoda’s living mask heritage.',
    image: IMAGES.mirissa,
    alt: 'Mirissa Beach on Tropical Beach Escape tour',
    highlights: [
      'Madu River mangrove boat safari near Ambalangoda',
      'Traditional Ambalangoda devil-mask carving workshop',
      'Early-morning blue whale watching cruise from Mirissa',
      'Golden-hour rampart walk in UNESCO Galle Fort',
    ],
    inclusions: [
      'Private coastal chauffeur-driven car or van',
      '4 nights beachfront boutique accommodation with breakfast',
      'Madu River boat excursion & sea turtle hatchery visit',
      'Flexible coastal stops tailored to your pace',
    ],
    exclusions: [
      'Whale watching boat tickets (pre-booked with vetted operators)',
      'Meals outside breakfast & water sports rentals',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Airport to Bentota & Ambalangoda Coast',
        summary: 'Direct southern expressway transfer to unwind along golden palm beaches.',
        overnight: 'Ambalangoda / Bentota',
      },
      {
        day: 2,
        title: 'Madu River Safari & Mask Heritage',
        summary: 'Cruise tranquil cinnamon islands on the Madu Ganga and visit Ambalangoda’s traditional mask artisans.',
        overnight: 'Ambalangoda / Galle',
      },
      {
        day: 3,
        title: 'Galle Dutch Fort & Unawatuna Bay',
        summary: 'Morning heritage walk inside Galle Fort followed by reef swimming and beachfront dining.',
        overnight: 'Mirissa',
      },
      {
        day: 4,
        title: 'Mirissa Whale Watching & Sunset Coves',
        summary: 'Dawn ocean excursion for blue whales and dolphins, with a lazy afternoon at Coconut Tree Hill.',
        overnight: 'Mirissa',
      },
      {
        day: 5,
        title: 'Southern Expressway to Colombo / Airport',
        summary: 'Unhurried coastal breakfast and smooth expressway transfer for your departure flight.',
        overnight: 'Departure',
      },
    ],
  },
  {
    id: 'pkg-heritage',
    slug: 'cultural-heritage-tour',
    title: 'Cultural Heritage Tour',
    durationDays: 4,
    durationLabel: '4 Days',
    category: 'Culture',
    regions: ['sigiriya', 'kandy'],
    shortDescription:
      "Explore Dambulla Cave Temple, Sigiriya Lion Rock, and Kandy's sacred royal heritage with local historians.",
    overview:
      'Immerse yourself in over two millennia of Sri Lankan art, rock architecture, and living Buddhist traditions across the Cultural Triangle and Kandy.',
    image: IMAGES.kandy,
    alt: 'Temple of the Tooth in Kandy on Cultural Heritage Tour',
    highlights: [
      'UNESCO-listed Dambulla Golden Cave Temple murals',
      'Sigiriya 5th-century citadel & royal water gardens',
      'Polonnaruwa ancient ruins or spice garden tour',
      'Evening cultural performance & Temple of the Tooth in Kandy',
    ],
    inclusions: [
      'Private A/C transport with knowledgeable local driver-guide',
      '3 nights heritage hotel stays with breakfast',
      'All highway tolls, parking & driver accommodation',
    ],
    exclusions: [
      'Cultural Triangle site entrance passes',
      'Lunches, dinners & optional village safari add-ons',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Colombo / Airport to Dambulla & Sigiriya',
        summary: 'Visit the painted shrines of Dambulla Cave Temple before settling near Sigiriya.',
        overnight: 'Sigiriya',
      },
      {
        day: 2,
        title: 'Sigiriya Fortress & Ancient Polonnaruwa',
        summary: 'Climb Lion Rock at first light, then cycle or drive through Polonnaruwa’s medieval royal statues.',
        overnight: 'Sigiriya',
      },
      {
        day: 3,
        title: 'Spice Gardens & Sacred Kandy',
        summary: 'Journey south via Matale spice groves to Kandy’s lakefront Temple of the Sacred Tooth Relic.',
        overnight: 'Kandy',
      },
      {
        day: 4,
        title: 'Kandy Viewpoints & Return Transfer',
        summary: 'Visit Bahirawakanda Buddha viewpoint and local batik ateliers before returning to Colombo or the coast.',
        overnight: 'Departure',
      },
    ],
  },
  {
    id: 'pkg-hillcountry',
    slug: 'hill-country-adventure',
    title: 'Hill Country Adventure',
    durationDays: 6,
    durationLabel: '6 Days',
    category: 'Hill Country',
    regions: ['kandy', 'ella'],
    shortDescription:
      "Journey through Nuwara Eliya tea estates, ride the scenic Kandy-to-Ella train, and hike Little Adam's Peak.",
    overview:
      'Escape to the cool central highlands—discover working Ceylon tea factories, cascading waterfalls, cloud forests, and the world-famous mountain railway.',
    image: IMAGES.train,
    alt: 'Scenic blue train through Sri Lanka hill country',
    highlights: [
      'First- or second-class reserved Kandy-to-Ella train journey',
      'Working Ceylon tea estate tour & single-origin tasting',
      'Horton Plains / World’s End or Little Adam’s Peak hike',
      'Nine Arch Bridge & Ravana Falls photo stops',
    ],
    inclusions: [
      'Private chauffeur-guide (meets you at Nanu Oya & Ella stations with your luggage)',
      '5 nights mountain-view hotels with breakfast',
      'Train ticket arrangement & tea factory tasting',
    ],
    exclusions: [
      'National park entry fees at Horton Plains',
      'Personal meals & optional zip-line/tuk-tuk rides',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Ascent to Kandy Foothills',
        summary: 'Leave the coastal plains for the cool green hills of Kandy.',
        overnight: 'Kandy',
      },
      {
        day: 2,
        title: 'Ramboda Falls & Nuwara Eliya Tea Estates',
        summary: 'Stop at Ramboda Waterfall and tour a historic highland tea factory.',
        overnight: 'Nuwara Eliya',
      },
      {
        day: 3,
        title: 'Gregory Lake & Highland Trails',
        summary: 'Explore colonial-era Nuwara Eliya, Hakgala gardens, or Horton Plains.',
        overnight: 'Nuwara Eliya',
      },
      {
        day: 4,
        title: 'Scenic Mountain Train to Ella',
        summary: 'Your driver handles your bags while you ride the legendary blue train through emerald valleys.',
        overnight: 'Ella',
      },
      {
        day: 5,
        title: 'Little Adam’s Peak & Nine Arch Bridge',
        summary: 'Morning ridge hike, afternoon café culture in Ella, and sunset overlooking Nine Arch Bridge.',
        overnight: 'Ella',
      },
      {
        day: 6,
        title: 'Ravana Falls & Coastal Return',
        summary: 'Stop beside Ravana Falls before descending to the south coast or airport.',
        overnight: 'Departure',
      },
    ],
  },
  {
    id: 'pkg-wildlife',
    slug: 'wildlife-nature-experience',
    title: 'Wildlife & Nature Experience',
    durationDays: 3,
    durationLabel: '3 Days',
    category: 'Wildlife',
    regions: ['yala', 'mirissa'],
    shortDescription:
      'Dawn and dusk 4x4 jeep safaris in Yala and Udawalawe to spot leopards, wild elephants, and coastal birdlife.',
    overview:
      'Short on time yet eager to witness Sri Lanka’s extraordinary biodiversity? Combine Udawalawe’s elephant herds with prime leopard-tracking game drives in Yala National Park.',
    image: IMAGES.yala,
    alt: 'Leopard in Yala National Park',
    highlights: [
      'Two private 4x4 safari game drives in Yala National Park',
      'Udawalawe National Park elephant viewing',
      'Experienced naturalist trackers & dawn picnic breakfast',
      'Seamless transfers from Galle, Mirissa, or Colombo',
    ],
    inclusions: [
      'Private air-conditioned transfer from South Coast or Colombo',
      '2 nights safari lodge stay with breakfast',
      'Private 4x4 safari jeep coordination',
    ],
    exclusions: [
      'National Park conservation entrance tickets',
      'Lunches, dinners & tracker tips',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Udawalawe Afternoon Safari',
        summary: 'Travel inland to Udawalawe National Park for an afternoon jeep safari among herds of Asian elephants.',
        overnight: 'Udawalawe / Tissamaharama',
      },
      {
        day: 2,
        title: 'Full-Focus Yala Dawn & Dusk Game Drives',
        summary: 'Enter Yala Block I at 6:00 AM for leopard, sloth bear, and crocodile sightings, returning at dusk.',
        overnight: 'Yala / Tissamaharama',
      },
      {
        day: 3,
        title: 'Coastal Lagoons & Return Journey',
        summary: 'Birdwatching by Tissa Wewa lake before continuing to Mirissa, Galle, or the airport.',
        overnight: 'Departure',
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-beach',
    title: 'Beach Holidays',
    subtitle: 'Golden Palm Coves & Turquoise Reefs',
    description: 'From quiet turtle-nesting sands near Ambalangoda to reef snorkelling and sunset dining in Mirissa.',
    recommendedDestinations: ['Mirissa', 'Galle', 'Ambalangoda'],
    image: IMAGES.mirissa,
    alt: 'Beach holidays in Sri Lanka',
  },
  {
    id: 'exp-wildlife',
    title: 'Wildlife Safaris',
    subtitle: 'Leopards, Elephants & Coastal Lagoons',
    description: 'Private dawn 4x4 jeep safaris in Yala and Udawalawe led by seasoned local wildlife trackers.',
    recommendedDestinations: ['Yala', 'Udawalawe'],
    image: IMAGES.yala,
    alt: 'Wildlife safaris in Sri Lanka',
  },
  {
    id: 'exp-culture',
    title: 'Cultural Attractions',
    subtitle: 'Ancient Citadels & Sacred Shrines',
    description: 'Walk through 2,000 years of island history at Sigiriya, Dambulla Cave Temple, and Kandy.',
    recommendedDestinations: ['Kandy', 'Sigiriya', 'Galle'],
    image: IMAGES.kandy,
    alt: 'Cultural attractions in Sri Lanka',
  },
  {
    id: 'exp-mountains',
    title: 'Mountain Adventures',
    subtitle: 'Misty Peaks & Emerald Tea Trails',
    description: 'Hike Little Adam’s Peak, wander cloud-kissed tea estates, and cross the Nine Arch Bridge in Ella.',
    recommendedDestinations: ['Ella', 'Nuwara Eliya'],
    image: IMAGES.homestayHillCountry,
    alt: 'Misty emerald tea hills and mountain valleys in Sri Lanka',
  },
  {
    id: 'exp-food',
    title: 'Traditional Sri Lankan Food',
    subtitle: 'Clay-Pot Curries & Spice Gardens',
    description: 'Savour authentic rice and curry feasts, crisp hoppers, Ceylon cinnamon, and home-cooked southern seafood.',
    recommendedDestinations: ['Ambalangoda', 'Galle', 'Kandy'],
    image: IMAGES.food,
    alt: 'Traditional Sri Lankan rice and curry',
  },
  {
    id: 'exp-train',
    title: 'Scenic Train Journeys',
    subtitle: 'The Iconic Blue Hill-Country Rail',
    description: 'Lean into cool mountain breezes aboard one of the world’s most picturesque rail journeys from Kandy to Ella.',
    recommendedDestinations: ['Kandy', 'Ella'],
    image: IMAGES.train,
    alt: 'Scenic train journeys through tea country',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Turquoise Southern Coastline',
    location: 'Ambalangoda & Southern Beaches',
    category: 'Coastline & Beaches',
    image: IMAGES.hero,
    alt: 'Sri Lankan palm coastline',
  },
  {
    id: 'gal-2',
    title: 'Galle Dutch Fort Lighthouse',
    location: 'Galle Fort, Southern Province',
    category: 'Heritage & Temples',
    image: IMAGES.galle,
    alt: 'Galle Fort lighthouse',
  },
  {
    id: 'gal-3',
    title: 'Blue Train Through Tea Hills',
    location: 'Nanu Oya to Ella Railway',
    category: 'Hill Country',
    image: IMAGES.train,
    alt: 'Hill country train',
  },
  {
    id: 'gal-4',
    title: 'Sri Lankan Leopard at Dawn',
    location: 'Yala National Park',
    category: 'Wildlife & Safari',
    image: IMAGES.yala,
    alt: 'Yala leopard',
  },
  {
    id: 'gal-5',
    title: 'Traditional Rice & Curry Feast',
    location: 'Ambalangoda Kitchen',
    category: 'Culinary & Moments',
    image: IMAGES.food,
    alt: 'Sri Lankan cuisine',
  },
  {
    id: 'gal-6',
    title: 'Golden Hour Coastal Highway',
    location: 'Ambalangoda, Galle',
    category: 'Coastline & Beaches',
    image: IMAGES.welcome,
    alt: 'Scenic coastal road near Ambalangoda with coconut palms and tuk-tuk',
  },
  {
    id: 'gal-7',
    title: 'Nine Arch Bridge in Morning Mist',
    location: 'Ella, Badulla District',
    category: 'Hill Country',
    image: IMAGES.ella,
    alt: 'Nine Arch Bridge surrounded by lush tea hills in Ella',
  },
  {
    id: 'gal-8',
    title: 'Sigiriya Lion Rock Citadel',
    location: 'Sigiriya, Cultural Triangle',
    category: 'Heritage & Temples',
    image: IMAGES.sigiriya,
    alt: 'Ancient Sigiriya Rock Fortress rising above tropical forest',
  },
  {
    id: 'gal-9',
    title: 'Crescent Palms of Mirissa',
    location: 'Mirissa, South Coast',
    category: 'Coastline & Beaches',
    image: IMAGES.mirissa,
    alt: 'Mirissa crescent beach with coconut palms and turquoise sea',
  },
  {
    id: 'gal-10',
    title: 'Sacred Temple by Kandy Lake',
    location: 'Kandy, Central Province',
    category: 'Heritage & Temples',
    image: IMAGES.kandy,
    alt: 'Temple of the Sacred Tooth Relic beside Kandy Lake',
  },
  {
    id: 'gal-11',
    title: 'Indian Ocean Sunset Over Palms',
    location: 'Southern Sri Lanka',
    category: 'Culinary & Moments',
    image: IMAGES.sunset,
    alt: 'Sri Lankan sunset over tropical palms and ocean',
  },
  {
    id: 'gal-12',
    title: 'Madu River Mangrove Waterways',
    location: 'Balapitiya, Southern Sri Lanka',
    category: 'Wildlife & Safari',
    image: IMAGES.maduRiver,
    alt: 'Boat safari gliding through mangrove forests on Madu River in Balapitiya',
  },
];

export const HOMESTAY_HIGHLIGHTS = [
  {
    title: 'Stay with a Local Family',
    description: 'Experience genuine southern Sri Lankan warmth inside a welcoming family home in Ambalangoda.',
  },
  {
    title: 'Homemade Sri Lankan Food',
    description: 'Share traditional clay-pot rice and curry, fresh southern seafood, crisp hoppers, and Ceylon tea.',
  },
  {
    title: 'Local Customs & Traditions',
    description: 'Learn everyday coastal village life, traditional mask-carving heritage, and local stories.',
  },
  {
    title: 'Affordable & Comfortable Stay',
    description: 'Enjoy comfortable, family-hosted accommodation right beside Ambalangoda beaches and Madu River.',
  },
];

export const HOMESTAY_LOCATIONS: HomestayLocationExample[] = [
  {
    id: 'hs-ambalangoda-family',
    location: 'Coastal Family Hospitality',
    regionLabel: 'Ambalangoda, Sri Lanka',
    description:
      'Stay with a welcoming local family in our coastal hometown of Ambalangoda rather than a standard hotel—enjoying relaxed veranda evenings, friendly conversation, and authentic Sri Lankan hospitality.',
    culturalMoments: ['Warm Local Hosts', 'Quiet Neighbourhood', 'Experience Life Like a Local'],
    image: IMAGES.homestayFamily,
    alt: 'Welcoming Sri Lankan host family greeting travellers at a traditional home in Ambalangoda',
  },
  {
    id: 'hs-ambalangoda-food',
    location: 'Homemade Sri Lankan Meals',
    regionLabel: 'Ambalangoda, Sri Lanka',
    description:
      'Savour authentic home-cooked southern Sri Lankan rice and curry, coconut sambol, fresh coastal dishes, and crisp morning hoppers prepared with care in a family kitchen.',
    culturalMoments: ['Clay-Pot Home Cooking', 'Traditional Island Breakfasts', 'Ceylon Tea & Spice Flavours'],
    image: IMAGES.homestayFood,
    alt: 'Homemade Sri Lankan rice, curry, and hoppers served in clay pots at a family table',
  },
  {
    id: 'hs-ambalangoda-culture',
    location: 'Culture & Coastal Exploration',
    regionLabel: 'Ambalangoda, Sri Lanka',
    description:
      'Use Ambalangoda as your authentic coastal base to visit traditional mask-carving workshops, quiet palm beaches, sea turtle conservation centres, and nearby Madu River boat safaris.',
    culturalMoments: ['Traditional Mask Heritage', 'Close to Madu River & Beaches', '35 Mins to Galle Fort'],
    image: IMAGES.homestayCoastal,
    alt: 'Traditional southern Sri Lankan family house veranda in Ambalangoda surrounded by palms',
  },
];

