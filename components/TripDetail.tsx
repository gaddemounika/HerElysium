
import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Check, 
  Info, 
  Users, 
  ShieldCheck, 
  CreditCard, 
  ChevronLeft, 
  MapPin, 
  User, 
  Users2, 
  Moon, 
  Sparkles, 
  Plane, 
  Car, 
  Key, 
  Clock, 
  Navigation,
  ExternalLink,
  MessageSquare,
  Wind,
  X,
  Camera,
  Map as MapIcon,
  Compass as CompassIcon,
  Coffee,
  Calendar
} from 'lucide-react';

type ExperiencePreference = 'group' | 'solo' | 'skip';

interface TripModule {
  id: string;
  title: string;
  desc: string;
  groupPrice: number;
  soloPrice: number;
  required?: boolean;
  optional?: boolean;
  preference?: ExperiencePreference;
  socialHint?: string;
  timeLabel?: string;
}

interface TripData {
  id: string;
  title: string;
  location: string;
  duration: string;
  dates: string;
  description: string;
  image: string;
  price: number;
  baseDeposit: number;
  modules: TripModule[];
  isConfirmed?: boolean;
  logistics?: {
    flight?: { status: string; number: string; arrival: string; gate: string };
    transfer?: { chauffeur: string; vehicle: string; pickup: string };
    sanctuary?: { name: string; code: string; concierge: string };
  };
}

const REYKJAVIK_GUIDE = [
  {
    title: "Hallgrímskirkja",
    tag: "Landmark",
    desc: "The sentinel of Reykjavik. Its basalt-column architecture echoes the volcanic soul of the island. Ascend for a panoramic view of the colorful city rooftops.",
    image: "https://images.unsplash.com/photo-1529963183134-61a90db47eaf?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Harpa Concert Hall",
    tag: "Architecture",
    desc: "A honeycomb of glass and light. This masterpiece of modern design mirrors the shimmering scales of Icelandic fish and the shifting Northern Lights.",
    image: "https://images.unsplash.com/photo-1520106212299-d99c443e4568?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "The Sun Voyager",
    tag: "Art",
    desc: "An ode to the sun and the dream of hope, progress, and freedom. This stainless steel sculpture stands at the edge of the Atlantic, facing the frozen north.",
    image: "https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Perlan",
    tag: "Nature & Views",
    desc: "Perched atop Öskjuhlíð hill, this dome offers an immersive glacier exhibit and a 360° observation deck overlooking the capital and the sea.",
    image: "https://images.unsplash.com/photo-1526481280693-3bfa75ac88b1?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Laugavegur Street",
    tag: "Lifestyle",
    desc: "The pulse of Reykjavik. Explore independent boutiques, curated design galleries, and the world's most charming coffee houses tucked into historic timber buildings.",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=800"
  }
];

const TRIP_REGISTRY: Record<string, TripData> = {
  '1': {
    id: '1',
    title: 'Tuscany Harvest & Wellness',
    location: 'Siena & Val d’Orcia, Italy',
    duration: '7 Days',
    dates: 'Oct 12-19, 2026',
    description: 'A celebration of the Sienese countryside during the golden harvest. We focus on farm-to-table culinary arts, private vineyard meditations, and the timeless rhythm of the Tuscan hills.',
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=1200',
    price: 6500,
    baseDeposit: 1500,
    modules: [
      { id: 't1', title: 'Harvest Welcome Feast', timeLabel: 'Day 1 • Evening', desc: 'A long-table dinner under the stars at a private estate.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Full Circle Attendance' },
      { id: 't2', title: 'Truffle Hunting in the Woods', timeLabel: 'Day 2 • Morning', desc: 'Join a local expert and their hounds to find the "Black Diamond" of Tuscany.', groupPrice: 250, soloPrice: 450, optional: true, preference: 'group', socialHint: '6 members joining' },
      { id: 't3', title: 'Vineyard Yoga & Stillness', timeLabel: 'Day 3 • Morning', desc: 'Guided movement overlooking the mist-covered Val d’Orcia.', groupPrice: 100, soloPrice: 180, optional: true, preference: 'group', socialHint: 'High Vibe Match' },
      { id: 't4', title: 'Thermal Bath Sanctuary', timeLabel: 'Day 4 • Afternoon', desc: 'Private access to the ancient springs of Bagno Vignoni.', groupPrice: 400, soloPrice: 750, optional: true, preference: 'solo', socialHint: 'Concierge Recommended' },
      { id: 't5', title: 'Siena Art Immersion', timeLabel: 'Day 5 • Midday', desc: 'After-hours private tour of the Duomo and hidden archives.', groupPrice: 200, soloPrice: 350, optional: true, preference: 'group', socialHint: 'Cultural Depth' },
      { id: 't6', title: 'Hand-Made Pasta Masterclass', timeLabel: 'Day 6 • Afternoon', desc: 'Learn the secrets of pici pasta from a local nonna at a private farmhouse.', groupPrice: 150, soloPrice: 280, optional: true, preference: 'group', socialHint: '8 members joining' },
      { id: 't7', title: 'Final Golden Hour Toast', timeLabel: 'Day 7 • Sunset', desc: 'Farewell drinks and curated reflection session at the estate garden.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Full Circle Departure' },
    ]
  },
  '5': {
    id: '5',
    title: 'Reykjavik Wellness',
    location: 'Reykjavik & Blue Lagoon, Iceland',
    duration: '6 Days',
    dates: 'Dec 1-7, 2026',
    description: 'Contrast the raw elemental power of Iceland with world-class spa retreats. A journey of restoration set against glaciers, volcanic sands, and the dancing Aurora.',
    image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&q=80&w=1200',
    price: 5900,
    baseDeposit: 1500,
    isConfirmed: true,
    logistics: {
      flight: { status: 'On Time', number: 'FI452', arrival: 'Dec 1, 08:45 AM', gate: 'B12' },
      transfer: { chauffeur: 'Arnar J.', vehicle: 'Mercedes EQV (All-Electric Luxury)', pickup: 'VIP Lounge Gate 4' },
      sanctuary: { name: 'The Retreat Sanctuary #402', code: '8821*', concierge: 'Marta S.' }
    },
    modules: [
      { id: 'r1', title: 'The Retreat Spa VIP Arrival', timeLabel: 'Day 1 • 10:00 AM', desc: 'Direct transfer to the private Silica Lagoon for a restorative ritual and floating breakfast.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Full Circle Welcome' },
      { id: 'r2', title: 'Silfra Fissure Snorkeling', timeLabel: 'Day 2 • Morning', desc: 'Glide between tectonic plates in crystal clear glacial water. Heated dry-suits provided.', groupPrice: 350, soloPrice: 600, optional: true, preference: 'group', socialHint: '4 members joining' },
      { id: 'r3', title: 'Glacier Cave Meditation', timeLabel: 'Day 3 • Morning', desc: 'A silent meditation session deep within a natural ice cave at Langjökull.', groupPrice: 450, soloPrice: 850, optional: true, preference: 'solo', socialHint: 'Deep Stillness' },
      { id: 'r4', title: 'Super Jeep Aurora Hunt', timeLabel: 'Day 4 • Night', desc: 'Off-road exploration to escape light pollution. Includes private chef-prepared hot chocolate.', groupPrice: 200, soloPrice: 400, optional: true, preference: 'group', socialHint: 'Celestial Experience' },
      { id: 'r5', title: 'Sky Lagoon Ritual', timeLabel: 'Day 5 • Sunset', desc: 'Seven-step therapy ritual overlooking the Atlantic ocean at dusk.', groupPrice: 180, soloPrice: 300, optional: true, preference: 'group', socialHint: 'Circle Connect' },
      { id: 'r6', title: 'Black Sand Beach Horseback Riding', timeLabel: 'Day 6 • Midday', desc: 'Experience the unique gait of the Icelandic horse on the volcanic shores of Vík.', groupPrice: 220, soloPrice: 380, optional: true, preference: 'group', socialHint: '5 members joining' },
      { id: 'r7', title: 'Farewell Wellness Brunch', timeLabel: 'Day 7 • Morning', desc: 'Final circle gathering with curated nutrient-dense menu and private transfer to KEF.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Final Circle Toast' },
    ]
  },
  '2': {
    id: '2',
    title: 'Kyoto Sanctuary',
    location: 'Arashiyama & Gion, Japan',
    duration: '10 Days',
    dates: 'Mar 25 - Apr 3, 2026',
    description: 'A profound journey into the heart of Japanese aesthetics. Experience the quiet power of Zen gardens, private tea ceremonies, and the delicate art of Kaiseki dining.',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1200',
    price: 9200,
    baseDeposit: 2500,
    modules: [
      { id: 'k0', title: 'Arashiyama Arrival & Sunset Welcome', timeLabel: 'Day 1 • Evening', desc: 'Arrival at the Hoshinoya Kyoto via private boat. Welcome dinner overlooking the Katsura River.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Full Circle Welcome' },
      { id: 'k1', title: 'Zen Meditation with Monk', timeLabel: 'Day 2 • Sunrise', desc: 'A private session in a 400-year-old temple garden.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Spiritual Alignment' },
      { id: 'k2', title: 'Kimono Crafting Studio', timeLabel: 'Day 3 • Afternoon', desc: 'Work with a master artisan to understand the philosophy of silk.', groupPrice: 550, soloPrice: 950, optional: true, preference: 'solo', socialHint: 'Bespoke Experience' },
      { id: 'k3', title: 'Kintsugi Art Session', timeLabel: 'Day 4 • Midday', desc: 'The art of precious scars; repairing pottery with gold as a metaphor for resilience.', groupPrice: 180, soloPrice: 300, optional: true, preference: 'group', socialHint: '6 members joining' },
      { id: 'k4', title: 'Gion Night Walk', timeLabel: 'Day 5 • Evening', desc: 'Exclusive access to a private teahouse with a senior Geiko.', groupPrice: 800, soloPrice: 1500, optional: true, preference: 'group', socialHint: '3 members joining' },
      { id: 'k5', title: 'Fushimi Inari Stillness', timeLabel: 'Day 6 • Dawn', desc: 'Hiking the torii gates at first light to experience the mountain without crowds.', groupPrice: 120, soloPrice: 220, optional: true, preference: 'solo', socialHint: 'Solo Sanctuary' },
      { id: 'k6', title: 'Bamboo Forest Stillness', timeLabel: 'Day 7 • Morning', desc: 'Private guided forest bathing before the crowds arrive.', groupPrice: 150, soloPrice: 300, optional: true, preference: 'solo', socialHint: 'Deep Relaxation' },
      { id: 'k7', title: 'Nishiki Market Culinary Tour', timeLabel: 'Day 8 • Midday', desc: 'Sampling rare Kyoto specialties with a local chef guide.', groupPrice: 200, soloPrice: 350, optional: true, preference: 'group', socialHint: '5 members joining' },
      { id: 'k9', title: 'Nara Deer Park & Todai-ji Temple', timeLabel: 'Day 9 • Midday', desc: 'A tranquil journey to the ancient capital. Feed the sacred deer and witness the Great Buddha.', groupPrice: 180, soloPrice: 320, optional: true, preference: 'group', socialHint: '7 members joining' },
      { id: 'k8', title: 'Kaiseki Master Dinner', timeLabel: 'Day 10 • Night', desc: 'Final 12-course hyper-seasonal farewell feast.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Full Circle Finale' },
    ]
  },
  '3': {
    id: '3',
    title: 'The Cyclades Spirit',
    location: 'Santorini & Milos, Greece',
    duration: '8 Days',
    dates: 'June 10-18, 2026',
    description: 'Island hopping with a focus on sunset meditation, ancient Aegean history, and the quiet luxury of the Cycladic islands.',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1200',
    price: 7800,
    baseDeposit: 2000,
    modules: [
      { id: 'c1', title: 'Caldera Sunset Welcome', timeLabel: 'Day 1 • Sunset', desc: 'Private dinner at a cliffside estate overlooking the volcanic caldera.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Full Circle Toast' },
      { id: 'c2', title: 'Akrotiri Archaeological Private Tour', timeLabel: 'Day 2 • Morning', desc: 'Explore the "Minoan Pompeii" with an expert historian.', groupPrice: 150, soloPrice: 300, optional: true, preference: 'group', socialHint: 'History Match' },
      { id: 'c3', title: 'Sailing the Hidden Coves of Milos', timeLabel: 'Day 4 • Full Day', desc: 'Private catamaran journey to Sarakiniko and Kleftiko.', groupPrice: 400, soloPrice: 800, optional: true, preference: 'group', socialHint: '8 members joining' },
      { id: 'c4', title: 'Aegean Herb Foraging', timeLabel: 'Day 5 • Afternoon', desc: 'Learn about native flora and prepare traditional island remedies.', groupPrice: 120, soloPrice: 200, optional: true, preference: 'group', socialHint: 'Wellness Depth' },
      { id: 'c5', title: 'Oia Early Morning Stillness', timeLabel: 'Day 7 • Dawn', desc: 'Walk the marble paths before the world wakes for final reflections.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Final Circle' },
    ]
  },
  '4': {
    id: '4',
    title: 'Arctic Aurora & Glass Igloos',
    location: 'Lapland, Finland',
    duration: '6 Days',
    dates: 'Dec 15-21, 2026',
    description: 'Immerse yourself in the frozen silence of the Arctic circle. Stay in glass igloos, hunt the Northern Lights, and experience Sami heritage.',
    image: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&q=80&w=1200',
    price: 8900,
    baseDeposit: 2200,
    modules: [
      { id: 'a1', title: 'Lakeside Sauna Ritual', timeLabel: 'Day 1 • Evening', desc: 'Traditional wood-fired sauna and ice dip to reset after arrival.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Reset Session' },
      { id: 'a2', title: 'Husky Sled Expedition', timeLabel: 'Day 2 • Morning', desc: 'Drive your own team of huskies through the snow-laden forests.', groupPrice: 300, soloPrice: 550, optional: true, preference: 'group', socialHint: 'Adventure Vibe' },
      { id: 'a3', title: 'Reindeer Sleigh & Sami Lunch', timeLabel: 'Day 3 • Midday', desc: 'Meet local herders and learn about Arctic survival over an open fire.', groupPrice: 200, soloPrice: 350, optional: true, preference: 'group', socialHint: 'Cultural Immersion' },
      { id: 'a4', title: 'Glass Igloo Aurora Vigil', timeLabel: 'Day 4 • Night', desc: 'Private stargazing with a professional astronomer in your igloo.', groupPrice: 0, soloPrice: 0, required: true, preference: 'solo', socialHint: 'Celestial Event' },
      { id: 'a5', title: 'Frozen Lake Ice Fishing', timeLabel: 'Day 5 • Morning', desc: 'A serene morning on a remote lake. Catch of the day prepared over a campfire.', groupPrice: 150, soloPrice: 280, optional: true, preference: 'group', socialHint: 'Social Catch' },
      { id: 'a6', title: 'Farewell Arctic Feast', timeLabel: 'Day 6 • Night', desc: 'Gourmet meal inside a traditional Kota, featuring wild Arctic flavors.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Final Circle' },
    ]
  },
  '10': {
    id: '10',
    title: 'Provence Bloom & Heritage',
    location: 'Luberon Valley, France',
    duration: '6 Days',
    dates: 'June 20-26, 2026',
    description: 'Walk through endless lavender fields, explore hilltop villages, and dine in private chateaus in the heart of the Luberon.',
    image: 'https://images.unsplash.com/photo-1515488764276-beab7607c1e6?auto=format&fit=crop&q=80&w=1200',
    price: 5800,
    baseDeposit: 1400,
    modules: [
      { id: 'p0', title: 'Chateau Welcome & Rosé Tasting', timeLabel: 'Day 1 • Sunset', desc: 'Arrival at our private 18th-century Luberon estate. Welcome toast in the herb garden.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Full Circle Welcome' },
      { id: 'p1', title: 'Lavender Distillation Masterclass', timeLabel: 'Day 2 • Morning', desc: 'Visit a family-owned distillery and create your own signature scent.', groupPrice: 180, soloPrice: 320, optional: true, preference: 'group', socialHint: 'Aromatic Match' },
      { id: 'p2', title: 'Gordes Market Culinary Walk', timeLabel: 'Day 3 • Midday', desc: 'Sample artisanal honey, cheeses, and wines with a local food critic.', groupPrice: 150, soloPrice: 280, optional: true, preference: 'group', socialHint: 'Epicurean Circle' },
      { id: 'p3', title: 'Abbey of Senanque Stillness', timeLabel: 'Day 4 • Morning', desc: 'Private access to the 12th-century abbey and its famous gardens.', groupPrice: 100, soloPrice: 180, optional: true, preference: 'solo', socialHint: 'Quiet Sanctuary' },
      { id: 'p4', title: 'Vintage Fiat 500 Drive', timeLabel: 'Day 5 • Afternoon', desc: 'Explore the "ochre" villages of Roussillon in a curated convoy of classic cars.', groupPrice: 250, soloPrice: 450, optional: true, preference: 'group', socialHint: 'Adventure Style' },
      { id: 'p5', title: 'Farewell Garden Banquet', timeLabel: 'Day 6 • Evening', desc: 'A long-table feast featuring the harvest of the estate, paired with rare vintages.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Final Circle' },
    ]
  },
  '8': {
    id: '8',
    title: 'Atacama Stargazing',
    location: 'San Pedro de Atacama, Chile',
    duration: '9 Days',
    dates: 'Nov 14-23, 2026',
    description: 'Journey to the driest non-polar place on Earth. A voyage of celestial clarity, vast salt flats, and high-altitude lunar landscapes.',
    image: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80&w=1200',
    price: 8400,
    baseDeposit: 2000,
    modules: [
      { id: 'at1', title: 'Valley of the Moon Sunset', timeLabel: 'Day 1 • Sunset', desc: 'Meditation and cocktails overlooking the salt-crusted craters of the Moon Valley.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Full Circle Welcome' },
      { id: 'at2', title: 'Geysers del Tatio Awakening', timeLabel: 'Day 2 • Dawn', desc: 'Witness the steam columns at sunrise. Includes breakfast prepared over a thermal vent.', groupPrice: 200, soloPrice: 350, optional: true, preference: 'group', socialHint: '4 members joining' },
      { id: 'at3', title: 'Altiplanic Lagoons Exploration', timeLabel: 'Day 3 • Full Day', desc: 'Visit the deep blue Miscanti and Miñiques lagoons at 4,000m.', groupPrice: 250, soloPrice: 450, optional: true, preference: 'solo', socialHint: 'Vast Stillness' },
      { id: 'at8', title: 'Deep Space Observation (Signature)', timeLabel: 'Day 8 • Night', desc: 'Private access to a research-grade telescope with a resident astronomer.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Celestial Event' },
    ]
  },
  '9': {
    id: '9',
    title: 'Swiss Alpinism',
    location: 'St. Moritz, Switzerland',
    duration: '5 Days',
    dates: 'Feb 10-15, 2026',
    description: 'High-altitude luxury involving private ski instructors, glacier-view wellness suites, and the refined pulse of St. Moritz.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=1200',
    price: 11000,
    baseDeposit: 2500,
    modules: [
      { id: 'sw1', title: 'Via Serlas Welcome Walk', timeLabel: 'Day 1 • Afternoon', desc: 'Curated shopping and high tea at Badrutt’s Palace Hotel.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Full Circle Welcome' },
      { id: 'sw2', title: 'Private Glacier Ski Guide', timeLabel: 'Day 2 • Morning', desc: 'First tracks on Corviglia with a world-class instructor.', groupPrice: 450, soloPrice: 850, optional: true, preference: 'group', socialHint: '5 members joining' },
      { id: 'sw4', title: 'The Palace Spa Ritual', timeLabel: 'Day 4 • Afternoon', desc: 'Hydrotherapy and mountain-herb massage overlooking the frozen lake.', groupPrice: 300, soloPrice: 550, optional: true, preference: 'solo', socialHint: 'Alpine Wellness' },
    ]
  },
  '11': {
    id: '11',
    title: 'Marrakesh Nights',
    location: 'Marrakesh & Atlas Mountains, Morocco',
    duration: '6 Days',
    dates: 'Oct 5-11, 2026',
    description: 'A sensory odyssey through the Red City. Private garden tours, artisanal souk access, and nomadic desert luxury.',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=1200',
    price: 4200,
    baseDeposit: 1000,
    modules: [
      { id: 'ma1', title: 'Riad Royal Welcome', timeLabel: 'Day 1 • Evening', desc: 'Traditional feast in our private riad courtyard. Musicians and henna artists.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Full Circle Welcome' },
      { id: 'ma2', title: 'Jardin Majorelle After-Hours', timeLabel: 'Day 2 • Evening', desc: 'Private tour of the iconic gardens and the Yves Saint Laurent museum.', groupPrice: 200, soloPrice: 400, optional: true, preference: 'group', socialHint: 'Fashion & Art' },
      { id: 'ma5', title: 'Agafay Desert Dinner', timeLabel: 'Day 5 • Night', desc: 'Sunset camel ride followed by a luxury tented banquet under the stars.', groupPrice: 300, soloPrice: 550, optional: true, preference: 'group', socialHint: 'Desert Magic' },
    ]
  },
  '12': {
    id: '12',
    title: 'Bora Bora Azure',
    location: 'French Polynesia',
    duration: '9 Days',
    dates: 'Jan 15-24, 2026',
    description: 'The ultimate overwater sanctuary. Tropical restoration, lagoon conservation, and the quiet rhythm of the South Pacific.',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=1200',
    price: 15000,
    baseDeposit: 4000,
    modules: [
      { id: 'bb1', title: 'Lagoon Sanctuary Welcome', timeLabel: 'Day 1 • Arrival', desc: 'Private transfer to our overwater villas. Welcome ritual in the shallow turquoise waters.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Full Circle Welcome' },
      { id: 'bb3', title: 'Mount Otemanu Helicopter Tour', timeLabel: 'Day 3 • Morning', desc: 'Breathtaking aerial view of the island and surrounding motus.', groupPrice: 600, soloPrice: 1100, optional: true, preference: 'solo', socialHint: 'Signature View' },
      { id: 'bb8', title: 'Farewell Motu Picnic', timeLabel: 'Day 8 • Midday', desc: 'Private island feast prepared by our chef on a secluded white-sand beach.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Final Circle' },
    ]
  },
  '13': {
    id: '13',
    title: 'Parisian Muse',
    location: 'Paris, France',
    duration: '4 Days',
    dates: 'May 12-16, 2026',
    description: 'A curated short-stay focused on fashion heritage, contemporary art galleries, and the world’s most iconic tea houses.',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1200',
    price: 3800,
    baseDeposit: 800,
    modules: [
      { id: 'pa1', title: 'Seine Sunset Welcome', timeLabel: 'Day 1 • Night', desc: 'Private river cruise in a classic Riva boat with champagne and hors d’oeuvres.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'City of Light' },
      { id: 'pa2', title: 'Dior Heritage Gallery', timeLabel: 'Day 2 • Morning', desc: 'Private guided tour of the archives at 30 Avenue Montaigne.', groupPrice: 150, soloPrice: 300, optional: true, preference: 'group', socialHint: 'Fashion Match' },
    ]
  },
  '14': {
    id: '14',
    title: 'Namib Silence',
    location: 'Sossusvlei, Namibia',
    duration: '8 Days',
    dates: 'July 8-16, 2026',
    description: 'Traverse the skeleton coast and the towers of Sossusvlei in absolute isolation. A journey of raw elemental beauty.',
    image: 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&q=80&w=1200',
    price: 9800,
    baseDeposit: 2200,
    modules: [
      { id: 'na1', title: 'Dune 45 Sunset', timeLabel: 'Day 1 • Evening', desc: 'Arrival at the lodge. Sunset meditation on the ridge of a 300m sand dune.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Full Circle Welcome' },
      { id: 'na2', title: 'Deadvlei Photography Dawn', timeLabel: 'Day 2 • Dawn', desc: 'First light amongst the 900-year-old camel thorn trees. Expert photo guide provided.', groupPrice: 200, soloPrice: 400, optional: true, preference: 'group', socialHint: 'Artist Vibe' },
      { id: 'na8', title: 'Skeleton Coast Aerial Tour', timeLabel: 'Day 8 • Morning', desc: 'Final private flight over the shipwrecks and dunes meeting the Atlantic.', groupPrice: 0, soloPrice: 0, required: true, preference: 'group', socialHint: 'Final Circle' },
    ]
  }
};

const TripDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const currentTrip = useMemo(() => {
    return TRIP_REGISTRY[id as string] || TRIP_REGISTRY['1'];
  }, [id]);

  const [modules, setModules] = useState<TripModule[]>(currentTrip.modules);
  const [showGuidebook, setShowGuidebook] = useState(false);

  // Sync state when currentTrip changes (Fix for "Everything shows Tuscany")
  useEffect(() => {
    setModules(currentTrip.modules);
  }, [currentTrip]);

  const updatePreference = (moduleId: string, pref: ExperiencePreference) => {
    setModules(prev => prev.map(m => 
      m.id === moduleId && !m.required ? { ...m, preference: pref } : m
    ));
  };

  const handleRequestChange = () => {
    navigate('/concierge?tab=concierge');
  };

  const handleDigitalGuidebook = () => {
    setShowGuidebook(true);
  };

  const handleRequestInvite = () => {
    navigate(`/payment/${currentTrip.id}`);
  };

  const totalPrice = modules.reduce((acc, m) => {
    if (m.required) return acc + m.groupPrice;
    if (m.preference === 'group') return acc + m.groupPrice;
    if (m.preference === 'solo') return acc + m.soloPrice;
    return acc;
  }, currentTrip.price);

  return (
    <div className="space-y-16 animate-in fade-in duration-1000 pb-40">
      {/* Editorial Hero */}
      <div className="relative h-[550px] md:h-[650px] rounded-[3.5rem] overflow-hidden luxury-shadow">
        <img src={currentTrip.image} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80"></div>
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-10 left-10 p-4 bg-white/10 backdrop-blur-xl rounded-full text-white hover:bg-white/30 transition-all border border-white/10"
        >
          <ChevronLeft size={24} />
        </button>
        
        <div className="absolute bottom-12 left-12 right-12 flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="max-w-3xl space-y-4">
             <div className="flex items-center gap-3">
               <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${currentTrip.isConfirmed ? 'bg-emerald-500 text-white' : 'bg-[#AF8E4D] text-white'}`}>
                 {currentTrip.isConfirmed ? 'Confirmed Journey' : 'Request Invitation'}
               </span>
               {currentTrip.isConfirmed && (
                 <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/60">
                    <ShieldCheck size={14} className="text-emerald-400" /> Vetting Complete
                 </span>
               )}
             </div>
             <h1 className="text-5xl md:text-7xl font-light text-white serif tracking-tighter leading-none">{currentTrip.title}</h1>
             <div className="flex flex-wrap items-center gap-6 text-white/70 font-bold tracking-widest text-[11px] uppercase">
                <span className="flex items-center gap-2"><MapPin size={14} className="text-[#AF8E4D]" /> {currentTrip.location}</span>
                <span className="flex items-center gap-2"><Calendar size={14} className="text-[#AF8E4D]" /> {currentTrip.dates}</span>
                <span className="flex items-center gap-2"><Clock size={14} className="text-[#AF8E4D]" /> {currentTrip.duration}</span>
                <span className="flex items-center gap-2"><Users size={14} className="text-[#AF8E4D]" /> 8 Members Vetted</span>
             </div>
          </div>
          {!currentTrip.isConfirmed && (
            <div className="text-right space-y-2 pb-2">
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.3em]">Estimated Entry</p>
              <p className="text-4xl text-white font-black tracking-tighter">${currentTrip.price.toLocaleString()}</p>
            </div>
          )}
        </div>
      </div>

      {/* Logistics Dashboard for Confirmed Members */}
      {currentTrip.isConfirmed && currentTrip.logistics && (
        <section className="px-4 space-y-8 animate-in slide-in-from-top-4 duration-700">
           <div className="flex items-center gap-4">
            <h3 className="text-sm font-black text-stone-300 uppercase tracking-[0.4em]">Live Logistics & Access</h3>
            <div className="flex-1 h-[1px] bg-stone-100"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <LogisticsCard 
              icon={<Plane className="text-blue-500" />}
              label="Flight Status"
              value={currentTrip.logistics.flight?.status || ''}
              sub={`Flight ${currentTrip.logistics.flight?.number} • Arriving ${currentTrip.logistics.flight?.arrival}`}
              accent="blue"
            />
            <LogisticsCard 
              icon={<Car className="text-[#AF8E4D]" />}
              label="Private Transfer"
              value={currentTrip.logistics.transfer?.chauffeur || ''}
              sub={`${currentTrip.logistics.transfer?.vehicle} • ${currentTrip.logistics.transfer?.pickup}`}
              accent="gold"
            />
            <LogisticsCard 
              icon={<Key className="text-emerald-500" />}
              label="Sanctuary Access"
              value={currentTrip.logistics.sanctuary?.code || ''}
              sub={`${currentTrip.logistics.sanctuary?.name} • Concierge: ${currentTrip.logistics.sanctuary?.concierge}`}
              accent="emerald"
            />
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 px-4">
        <div className="lg:col-span-8 space-y-20">
          <section className="space-y-8">
            <h3 className="text-sm font-black text-stone-300 uppercase tracking-[0.4em]">The Narrative</h3>
            <p className="text-2xl text-stone-800 serif leading-relaxed italic">{currentTrip.description}</p>
            {currentTrip.isConfirmed && (
              <div className="flex flex-wrap gap-4 pt-4">
                 <button onClick={() => navigate('/concierge?tab=reykjavik')} className="px-8 py-4 bg-stone-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-3 hover:bg-[#AF8E4D] transition-all shadow-xl">
                   <MessageSquare size={16} /> Open Circle Chat
                 </button>
                 <button 
                  onClick={handleDigitalGuidebook}
                  className="px-8 py-4 bg-white border border-stone-100 text-stone-400 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-3 hover:border-stone-900 hover:text-stone-900 transition-all"
                 >
                   <Navigation size={16} /> Digital Guidebook
                 </button>
              </div>
            )}
          </section>

          <section className="space-y-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-stone-100 pb-8 gap-4">
              <div className="space-y-1">
                <h3 className="text-sm font-black text-stone-300 uppercase tracking-[0.4em]">Modular Daily Itinerary</h3>
                <p className="text-stone-400 text-[10px] font-bold tracking-[0.1em] uppercase italic">Confirmed Selections & Peer Engagement</p>
              </div>
              <div className="flex items-center gap-4 text-[9px] font-black text-stone-400 tracking-widest uppercase">
                <span className="flex items-center gap-1.5"><Users2 size={12} className="text-[#AF8E4D]" /> Group Activity</span>
                <span className="flex items-center gap-1.5"><User size={12} className="text-[#AF8E4D]" /> Solo Retreat</span>
              </div>
            </div>
            
            <div className="space-y-8">
              {modules.map(module => (
                <div 
                  key={module.id}
                  className={`group relative p-8 md:p-10 rounded-[3rem] border transition-all duration-700 ${
                    module.preference !== 'skip' 
                      ? 'border-[#AF8E4D]/20 bg-white shadow-xl shadow-stone-100' 
                      : 'border-stone-100 bg-stone-50/50 grayscale'
                  }`}
                >
                  <div className="flex flex-col md:flex-row gap-8">
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-black text-[#AF8E4D] uppercase tracking-widest bg-[#AF8E4D]/5 px-3 py-1 rounded-full">{module.timeLabel}</span>
                        <div className="flex items-center gap-2 text-[9px] font-bold text-stone-300 uppercase tracking-[0.2em]">
                          <Sparkles size={10} className="text-[#AF8E4D]" />
                          {module.socialHint}
                        </div>
                      </div>
                      <h4 className="text-2xl font-bold text-stone-900 serif leading-none">
                        {module.title}
                      </h4>
                      <p className="text-stone-500 leading-relaxed font-medium text-sm pr-10">{module.desc}</p>
                    </div>

                    <div className="flex flex-col gap-3 justify-center min-w-[200px]">
                      {currentTrip.isConfirmed ? (
                        <div className={`p-5 rounded-2xl flex flex-col gap-2 items-center text-center transition-all ${module.preference === 'group' ? 'bg-stone-900 text-white' : 'bg-stone-50 text-stone-400'}`}>
                           {module.preference === 'group' ? <Users2 size={20} className="text-[#AF8E4D]" /> : <User size={20} />}
                           <span className="text-[9px] font-black uppercase tracking-[0.2em]">
                             {module.preference === 'group' ? 'Circle Attending' : 'Private Experience'}
                           </span>
                           <button 
                            onClick={handleRequestChange}
                            className="mt-2 text-[8px] font-bold underline opacity-50 hover:opacity-100 transition-opacity"
                           >
                            Request Change
                           </button>
                        </div>
                      ) : (
                        module.required ? (
                          <div className="bg-stone-900 text-white p-4 rounded-2xl flex items-center justify-center gap-2 text-[10px] font-black tracking-[0.2em] uppercase">
                            <Users size={14} /> Circle Event
                          </div>
                        ) : (
                          <>
                            <PreferenceButton 
                              active={module.preference === 'group'} 
                              onClick={() => updatePreference(module.id, 'group')}
                              icon={<Users2 size={16} />}
                              label="Join Group"
                              price={`$${module.groupPrice}`}
                              saving={module.soloPrice - module.groupPrice}
                            />
                            <PreferenceButton 
                              active={module.preference === 'solo'} 
                              onClick={() => updatePreference(module.id, 'solo')}
                              icon={<User size={16} />}
                              label="Go Solo"
                              price={`$${module.soloPrice}`}
                            />
                            <PreferenceButton 
                              active={module.preference === 'skip'} 
                              onClick={() => updatePreference(module.id, 'skip')}
                              icon={<Moon size={16} />}
                              label="Skip This"
                              price="Free"
                            />
                          </>
                        )
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="lg:col-span-4">
          {currentTrip.isConfirmed ? (
            <div className="bg-white rounded-[3rem] p-10 sticky top-32 border border-stone-100 luxury-shadow space-y-8">
               <div className="space-y-2">
                 <h4 className="text-sm font-black text-stone-300 uppercase tracking-[0.4em]">Local Forecast</h4>
                 <div className="p-6 bg-stone-50 rounded-[2rem] flex items-center justify-between">
                    <div className="flex items-center gap-4">
                       <Wind className="text-[#AF8E4D]" size={32} />
                       <div>
                         <p className="text-2xl font-black text-stone-900 tracking-tighter">2°C</p>
                         <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">High Aurora Activity</p>
                       </div>
                    </div>
                    <div className="text-right">
                       <p className="text-[10px] font-black text-stone-900 uppercase tracking-widest">Reykjavik</p>
                       <p className="text-[8px] font-bold text-stone-300 uppercase tracking-widest">Updates every 10m</p>
                    </div>
                 </div>
               </div>

               <div className="space-y-4">
                 <h4 className="text-sm font-black text-stone-300 uppercase tracking-[0.4em]">Arrival Prep</h4>
                 <div className="space-y-3">
                    <PrepItem label="Vetting Credential" status="Verified" icon={<ShieldCheck size={14} />} />
                    <PrepItem label="Medical Clearance" status="Active" icon={<Wind size={14} />} />
                    <PrepItem label="Sanctuary Code" status="8821*" icon={<Key size={14} />} />
                 </div>
               </div>

               <button 
                 onClick={() => navigate('/concierge?tab=reykjavik')}
                 className="w-full bg-stone-900 text-white py-6 rounded-full font-black text-[10px] tracking-[0.4em] uppercase hover:bg-[#AF8E4D] transition-all shadow-xl flex items-center justify-center gap-3"
               >
                 <MessageSquare size={16} />
                 Concierge Hotline
               </button>
            </div>
          ) : (
            <div className="bg-stone-900 rounded-[3rem] p-12 sticky top-32 space-y-8 text-white luxury-shadow overflow-hidden">
               <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#AF8E4D]/20 rounded-full blur-[60px]"></div>
              <div className="space-y-4 relative z-10">
                <p className="text-[#AF8E4D] uppercase text-[10px] font-bold tracking-[0.4em]">Bespoke Journey Value</p>
                <h4 className="text-6xl font-black tracking-tighter">${totalPrice.toLocaleString()}</h4>
              </div>
              
              <div className="space-y-6 pt-10 border-t border-white/10 relative z-10">
                <div className="flex items-center gap-5 text-xs font-medium text-white/70">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#AF8E4D] shrink-0 border border-white/10">
                    <ShieldCheck size={20} />
                  </div>
                  Elite Vetting & Compatibility
                </div>
              </div>

              <button 
                onClick={handleRequestInvite}
                className="w-full bg-[#AF8E4D] text-white py-6 rounded-full font-black text-xs tracking-wide shadow-xl hover:bg-white hover:text-stone-900 transition-all relative z-10"
              >
                REQUEST INVITE
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Guidebook Modal */}
      {showGuidebook && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-12 overflow-hidden">
          <div className="absolute inset-0 bg-stone-900/80 backdrop-blur-xl animate-in fade-in duration-300" onClick={() => setShowGuidebook(false)}></div>
          
          <div className="relative w-full max-w-6xl h-full max-h-[90vh] bg-white rounded-[3.5rem] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-500">
            {/* Modal Header */}
            <div className="p-8 md:p-12 flex justify-between items-center border-b border-stone-50 relative shrink-0">
               <div className="space-y-1">
                 <h2 className="text-sm font-black text-stone-300 uppercase tracking-[0.4em]">Digital Guidebook</h2>
                 <h3 className="text-3xl md:text-4xl font-light text-stone-900 serif italic">Exploring {currentTrip.location}</h3>
               </div>
               <button 
                onClick={() => setShowGuidebook(false)}
                className="p-4 bg-stone-50 rounded-full text-stone-400 hover:text-stone-900 hover:bg-stone-100 transition-all"
               >
                 <X size={24} />
               </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-8 md:p-12 no-scrollbar">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pb-20">
                 {/* Generic placeholder since we don't have guides for all 14 yet, but would build them dynamically */}
                 <div className="lg:col-span-3 py-20 text-center space-y-4">
                    <Sparkles size={48} className="mx-auto text-[#AF8E4D]" />
                    <h4 className="text-2xl font-bold serif">Bespoke Destination Intelligence</h4>
                    <p className="text-stone-500 max-w-md mx-auto">Our local curators are finalising the digital insights for {currentTrip.location}. Vetted members receive the physical manuscript upon arrival.</p>
                 </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-8 md:p-10 border-t border-stone-50 bg-stone-50/50 backdrop-blur-md flex flex-col md:flex-row justify-between items-center gap-6 shrink-0">
               <div className="flex items-center gap-4">
                 <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#AF8E4D] shadow-sm">
                   <Navigation size={18} />
                 </div>
                 <p className="text-xs font-bold text-stone-500 uppercase tracking-widest">Digital Maps available Offline</p>
               </div>
               <button 
                onClick={() => navigate('/concierge?tab=concierge')}
                className="w-full md:w-auto px-10 py-5 bg-stone-900 text-white rounded-full text-[10px] font-black uppercase tracking-[0.3em] hover:bg-[#AF8E4D] transition-all shadow-xl"
               >
                 Consult Concierge for more
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const LogisticsCard: React.FC<{ icon: React.ReactNode, label: string, value: string, sub: string, accent: string }> = ({ icon, label, value, sub, accent }) => (
  <div className="bg-white rounded-[2.5rem] p-8 border border-stone-50 luxury-shadow flex items-start gap-6 hover:border-stone-200 transition-all group">
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border border-stone-100 group-hover:scale-105 transition-transform shrink-0`}>
      {icon}
    </div>
    <div className="space-y-1">
      <p className="text-[10px] font-black text-stone-300 uppercase tracking-widest">{label}</p>
      <p className="text-xl font-bold text-stone-900 serif leading-none">{value}</p>
      <p className="text-[9px] font-bold text-stone-400 uppercase tracking-widest">{sub}</p>
    </div>
  </div>
);

const PrepItem: React.FC<{ label: string, status: string, icon: React.ReactNode }> = ({ label, status, icon }) => (
  <div className="flex items-center justify-between p-4 bg-white border border-stone-50 rounded-2xl">
    <div className="flex items-center gap-3">
      <div className="text-[#AF8E4D]">{icon}</div>
      <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest">{label}</span>
    </div>
    <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">{status}</span>
  </div>
);

interface PreferenceButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  price: string;
  saving?: number;
}

const PreferenceButton: React.FC<PreferenceButtonProps> = ({ active, onClick, icon, label, price, saving }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col gap-1 px-5 py-3 rounded-2xl border text-[10px] font-black tracking-[0.1em] uppercase transition-all duration-300 relative group/btn ${
      active 
        ? 'bg-stone-900 border-stone-900 text-white shadow-lg scale-[1.02]' 
        : 'bg-white border-stone-100 text-stone-400 hover:border-stone-300 hover:text-stone-600'
    }`}
  >
    <div className="flex items-center justify-between w-full">
      <span className="flex items-center gap-3">
        {icon}
        {label}
      </span>
      {active && <Check size={12} strokeWidth={3} className="text-[#AF8E4D]" />}
    </div>
    <div className="flex items-center justify-between w-full mt-0.5">
       <span className={`text-[9px] font-bold ${active ? 'text-[#AF8E4D]' : 'text-stone-300'}`}>{price}</span>
       {saving && saving > 0 && !active && (
         <span className="text-[8px] text-emerald-500 font-black tracking-widest bg-emerald-50 px-1.5 py-0.5 rounded-md">Save ${saving}</span>
       )}
    </div>
  </button>
);

export default TripDetail;
