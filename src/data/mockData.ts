export interface Activity {
  id: string;
  time: string;
  title: string;
  category: 'Culture' | 'Food' | 'Nature' | 'Shopping' | 'Nightlife' | 'Wellness' | 'Activities';
  location: string;
  cost: number;
  duration: string;
  travelTime?: string;
  rating: number;
  imageUrl: string;
  description: string;
  coordinates: { lat: number; lng: number };
  isIndoor?: boolean;
  status?: 'normal' | 'affected' | 'rescheduled' | 'alternative';
  originalTime?: string;
}

export interface DaySchedule {
  dayNumber: number;
  title: string;
  date: string;
  activities: Activity[];
}

export interface DisruptionAlert {
  id: string;
  title: string;
  affectedActivityId: string;
  affectedActivityTitle: string;
  dayNumber: number;
  time: string;
  type: 'weather' | 'traffic' | 'closure' | 'delay';
  severity: 'high' | 'medium' | 'low';
  weatherDetails?: { temp: string; condition: string; rainProb: string };
  trafficDelay?: string;
  impactSummary: string;
  recommendedAction: {
    title: string;
    description: string;
    replacementActivity: Activity;
    rescheduleNote?: string;
    distanceSavings: string;
    costDifference: string;
    preferenceMatchScore: string;
  };
  alternatives: {
    id: string;
    title: string;
    category: string;
    cost: number;
    duration: string;
    travelTime: string;
    pros: string[];
    cons: string[];
    activity: Activity;
  }[];
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  imageUrl: string;
  rating: number;
  reviewsCount: number;
  startingPrice: string;
  tags: string[];
  description: string;
  weather: string;
}

export interface Booking {
  id: string;
  type: 'flight' | 'hotel' | 'restaurant' | 'activity';
  title: string;
  provider: string;
  status: 'confirmed' | 'recommended' | 'pending';
  date: string;
  time: string;
  location: string;
  confirmationCode?: string;
  price: number;
  imageUrl: string;
  details: string;
}

export interface Expense {
  id: string;
  title: string;
  category: 'Accommodation' | 'Food' | 'Transport' | 'Activities' | 'Shopping';
  amount: number;
  date: string;
  paymentMethod: string;
}

export interface TripDataSet {
  destinationName: string;
  country: string;
  weather: string;
  totalBudget: number;
  itinerary: DaySchedule[];
  alert: DisruptionAlert;
  expenses: Expense[];
  bookings: Booking[];
}

export const POPULAR_DESTINATIONS: Destination[] = [
  {
    id: 'bangkok',
    name: 'Bangkok',
    country: 'Thailand',
    imageUrl: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 1420,
    startingPrice: '$650 / week',
    tags: ['Culture', 'Street Food', 'Nightlife'],
    description: 'Golden temples, bustling riverways, world-famous street food, and vibrant night markets.',
    weather: '31°C ⛅'
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    imageUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
    rating: 4.95,
    reviewsCount: 2840,
    startingPrice: '$1,200 / week',
    tags: ['Tech & Anime', 'Gastronomy', 'Safety'],
    description: 'Neon skyscrapers, ancient shrines, hyper-efficient transit, and unmatched culinary depth.',
    weather: '22°C ☀️'
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
    rating: 4.85,
    reviewsCount: 3100,
    startingPrice: '$1,400 / week',
    tags: ['Romance', 'Art & Museums', 'Boutiques'],
    description: 'Historic architecture, world-renowned museums, cafe culture, and iconic landmarks.',
    weather: '18°C 🌤️'
  },
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    rating: 4.88,
    reviewsCount: 1950,
    startingPrice: '$550 / week',
    tags: ['Beaches', 'Wellness', 'Nature'],
    description: 'Lush rice terraces, sacred sea temples, serene beach resorts, and holistic wellness retreats.',
    weather: '29°C 🌴'
  },
  {
    id: 'newyork',
    name: 'New York',
    country: 'United States',
    imageUrl: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 2200,
    startingPrice: '$1,600 / week',
    tags: ['Broadway', 'Skyline', 'Diverse Food'],
    description: 'The city that never sleeps, offering world-class shows, museums, and neighborhood exploration.',
    weather: '20°C 🌤️'
  }
];

// BANGKOK TRIP DATA
export const BANGKOK_TRIP: TripDataSet = {
  destinationName: 'Bangkok',
  country: 'Thailand',
  weather: '31°C ⛅ Partly Cloudy',
  totalBudget: 1200,
  itinerary: [
    {
      dayNumber: 1,
      title: 'Historical Gems & Sunset View',
      date: 'Mon, Oct 12',
      activities: [
        {
          id: 'act-101',
          time: '09:00 AM',
          title: 'The Grand Palace & Emerald Buddha',
          category: 'Culture',
          location: 'Na Phra Lan Rd, Phra Nakhon',
          cost: 15,
          duration: '2.5 hrs',
          travelTime: '15m taxi from hotel',
          rating: 4.8,
          imageUrl: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=600&q=80',
          description: 'Iconic royal palace complex featuring sacred glittering stupas and the Emerald Buddha temple.',
          coordinates: { lat: 13.7500, lng: 100.4914 },
          isIndoor: false
        },
        {
          id: 'act-102',
          time: '12:00 PM',
          title: 'Lunch at Thip Samai Pad Thai',
          category: 'Food',
          location: 'Maha Chai Rd, Samphanthawong',
          cost: 12,
          duration: '1.5 hrs',
          travelTime: '10m walk',
          rating: 4.7,
          imageUrl: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=600&q=80',
          description: 'Legendary eatery famous for authentic wrapped Pad Thai and freshly squeezed orange juice.',
          coordinates: { lat: 13.7527, lng: 100.5047 },
          isIndoor: true
        },
        {
          id: 'act-103',
          time: '02:00 PM',
          title: 'Wat Pho (Temple of Reclining Buddha)',
          category: 'Culture',
          location: 'Sanam Chai Rd, Phra Nakhon',
          cost: 8,
          duration: '1.5 hrs',
          travelTime: '12m walk',
          rating: 4.8,
          imageUrl: 'https://images.unsplash.com/photo-1598970434795-0c54fe7c0648?auto=format&fit=crop&w=600&q=80',
          description: 'Home to the giant 46m gold-leaf reclining Buddha and traditional Thai massage school birthplace.',
          coordinates: { lat: 13.7465, lng: 100.4933 },
          isIndoor: false
        },
        {
          id: 'act-104',
          time: '04:00 PM',
          title: 'Mahanakhon SkyWalk Sunset Viewpoint',
          category: 'Activities',
          location: 'King Power Mahanakhon, Silom',
          cost: 30,
          duration: '2.0 hrs',
          travelTime: '25m tuk-tuk',
          rating: 4.9,
          imageUrl: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=600&q=80',
          description: 'Thailand highest observation deck at 314m with glass tray floor and panoramic sunset views.',
          coordinates: { lat: 13.7230, lng: 100.5283 },
          isIndoor: false,
          status: 'affected'
        },
        {
          id: 'act-105',
          time: '07:00 PM',
          title: 'Chao Phraya River Sunset Dinner Cruise',
          category: 'Nightlife',
          location: 'ASIATIQUE The Riverfront Pier',
          cost: 45,
          duration: '2.5 hrs',
          travelTime: '15m Grab ride',
          rating: 4.7,
          imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80',
          description: 'Savor gourmet buffet dinner with live music as illuminated temples float past your window.',
          coordinates: { lat: 13.7042, lng: 100.5033 },
          isIndoor: true
        }
      ]
    },
    {
      dayNumber: 2,
      title: 'Art, Markets & Modern Vibe',
      date: 'Tue, Oct 13',
      activities: [
        {
          id: 'act-201',
          time: '09:30 AM',
          title: 'Chatuchak Weekend Market Exploration',
          category: 'Shopping',
          location: 'Kamphaeng Phet 2 Rd, Chatuchak',
          cost: 25,
          duration: '3.0 hrs',
          travelTime: '20m BTS Skytrain',
          rating: 4.6,
          imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
          description: 'World famous open-air market with over 15,000 stalls selling crafts, clothes, and antiques.',
          coordinates: { lat: 13.7999, lng: 100.5504 },
          isIndoor: false
        },
        {
          id: 'act-202',
          time: '01:00 PM',
          title: 'Somtum Der Authentic Isan Lunch',
          category: 'Food',
          location: 'Sala Daeng Rd, Silom',
          cost: 12,
          duration: '1.0 hr',
          travelTime: '15m BTS',
          rating: 4.6,
          imageUrl: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80',
          description: 'Michelin bib-gourmand spicy papaya salad, grilled chicken, and sticky rice in stylish setting.',
          coordinates: { lat: 13.7275, lng: 100.5372 },
          isIndoor: true
        },
        {
          id: 'act-203',
          time: '02:30 PM',
          title: 'Jim Thompson House Heritage Museum',
          category: 'Culture',
          location: 'Rama I Rd, Pathum Wan',
          cost: 8,
          duration: '2.0 hrs',
          travelTime: '12m BTS',
          rating: 4.7,
          imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
          description: 'Traditional teakwood Thai house nestled in lush gardens showcasing Asian art collection.',
          coordinates: { lat: 13.7492, lng: 100.5292 },
          isIndoor: true
        },
        {
          id: 'act-204',
          time: '06:00 PM',
          title: 'Rooftop Cocktail at Vertigo & Moon Bar',
          category: 'Nightlife',
          location: 'Banyan Tree Bangkok, S Sathorn Rd',
          cost: 35,
          duration: '2.0 hrs',
          travelTime: '15m Grab',
          rating: 4.8,
          imageUrl: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=600&q=80',
          description: 'Open-air grill and bar high above Bangkok 61 floors up with 360-degree skyline views.',
          coordinates: { lat: 13.7238, lng: 100.5397 },
          isIndoor: false
        }
      ]
    },
    {
      dayNumber: 3,
      title: 'Canals, Chinatown & Street Flavors',
      date: 'Wed, Oct 14',
      activities: [
        {
          id: 'act-301',
          time: '08:30 AM',
          title: 'Damnoen Saduak Floating Market Express',
          category: 'Nature',
          location: 'Ratchaburi Province',
          cost: 35,
          duration: '4.0 hrs',
          travelTime: '45m private transfer',
          rating: 4.5,
          imageUrl: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=600&q=80',
          description: 'Paddle along bustling historic canals lined with wooden boats selling tropical fruit and noodles.',
          coordinates: { lat: 13.5186, lng: 99.9578 },
          isIndoor: false
        },
        {
          id: 'act-302',
          time: '02:00 PM',
          title: 'Chinatown Street Food Tasting Tour',
          category: 'Food',
          location: 'Yaowarat Rd, Samphanthawong',
          cost: 20,
          duration: '2.5 hrs',
          travelTime: '30m return transfer',
          rating: 4.9,
          imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
          description: 'Dive into vibrant neon alleyways for dim sum, toasted buns, grilled seafood, and sweet mango rice.',
          coordinates: { lat: 13.7412, lng: 100.5085 },
          isIndoor: false
        },
        {
          id: 'act-303',
          time: '05:30 PM',
          title: 'Sunset Walk at Lumpini Park',
          category: 'Nature',
          location: 'Rama IV Rd, Pathum Wan',
          cost: 0,
          duration: '1.5 hrs',
          travelTime: '15m MRT',
          rating: 4.6,
          imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80',
          description: 'Tranquil green oasis in central Bangkok famous for swan pedal boats and giant monitor lizards.',
          coordinates: { lat: 13.7314, lng: 100.5414 },
          isIndoor: false
        }
      ]
    },
    {
      dayNumber: 4,
      title: 'Thai Spa Wellness & ICONSIAM Finale',
      date: 'Thu, Oct 15',
      activities: [
        {
          id: 'act-401',
          time: '10:00 AM',
          title: 'Health Land Organic Thai Herbal Massage',
          category: 'Wellness',
          location: 'Sathorn N Rd, Bang Rak',
          cost: 30,
          duration: '2.0 hrs',
          travelTime: '10m walk',
          rating: 4.8,
          imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=600&q=80',
          description: 'Revitalizing full-body massage using traditional compress herbs in quiet luxury spa rooms.',
          coordinates: { lat: 13.7225, lng: 100.5288 },
          isIndoor: true
        },
        {
          id: 'act-402',
          time: '01:00 PM',
          title: 'ICONSIAM & SookSiam Indoor Floating Market',
          category: 'Shopping',
          location: 'Charoen Nakhon Rd, Khlong San',
          cost: 25,
          duration: '3.5 hrs',
          travelTime: '15m Chao Phraya Express boat',
          rating: 4.9,
          imageUrl: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=600&q=80',
          description: 'Mega luxury riverside mall featuring indoor floating market, high fashion, and river view terraces.',
          coordinates: { lat: 13.7268, lng: 100.5110 },
          isIndoor: true
        },
        {
          id: 'act-403',
          time: '05:30 PM',
          title: 'Farewell Dinner at Supanniga Eating Room',
          category: 'Food',
          location: 'Maha Rat Rd, Phra Nakhon',
          cost: 30,
          duration: '2.0 hrs',
          travelTime: '15m river shuttle',
          rating: 4.8,
          imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
          description: 'Authentic Trat & East-coast Thai recipes served on romantic open terrace overlooking Wat Arun.',
          coordinates: { lat: 13.7444, lng: 100.4905 },
          isIndoor: false
        }
      ]
    }
  ],
  alert: {
    id: 'alert-bkk-01',
    title: 'Bangkok Weather & Traffic Disruption',
    affectedActivityId: 'act-104',
    affectedActivityTitle: 'Mahanakhon SkyWalk Sunset Viewpoint',
    dayNumber: 1,
    time: '04:00 PM',
    type: 'weather',
    severity: 'high',
    weatherDetails: { temp: '32°C', condition: 'Heavy Thunderstorm', rainProb: '88%' },
    trafficDelay: '+35 mins delay on Sathorn Road gridlock',
    impactSummary: 'Outdoor glass skywalk closed during lightning; 35m transit delay will cause you to miss dinner cruise buffer time.',
    recommendedAction: {
      title: 'Bangkok Art and Culture Centre (BACC) + Reschedule SkyWalk',
      description: 'Move to climate-controlled BACC modern art center nearby for 4:30 PM. We shift your Mahanakhon SkyWalk to tomorrow (Day 2) 09:30 AM when clear sunny skies are forecasted.',
      replacementActivity: {
        id: 'act-104-bacc',
        time: '04:30 PM',
        title: 'Bangkok Art and Culture Centre (BACC)',
        category: 'Culture',
        location: '939 Rama I Rd, Pathum Wan',
        cost: 0,
        duration: '2.0 hrs',
        travelTime: '10m skytrain (Zero rain exposure)',
        rating: 4.7,
        imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80',
        description: 'Nine floors of contemporary art galleries, artisan craft shops, and quiet aesthetic cafes.',
        coordinates: { lat: 13.7464, lng: 100.5303 },
        isIndoor: true,
        status: 'alternative'
      },
      rescheduleNote: 'Rescheduled Mahanakhon SkyWalk to Day 2 at 09:30 AM (Clear weather: 30°C ☀️).',
      distanceSavings: '35 mins transit saved',
      costDifference: 'Save $30 today ($0 total impact)',
      preferenceMatchScore: '98% match with your Culture & Art preferences'
    },
    alternatives: [
      {
        id: 'alt-bkk-1',
        title: 'Option 1: BACC Art Center (Recommended)',
        category: 'Culture',
        cost: 0,
        duration: '2.0 hrs',
        travelTime: '10m Skytrain',
        pros: ['100% Indoor & Air-Conditioned', 'Save 35m travel time', 'Free admission', 'Preserves Dinner Cruise schedule'],
        cons: ['Different vibe than skyline height'],
        activity: {
          id: 'act-alt-bkk-1',
          time: '04:30 PM',
          title: 'Bangkok Art and Culture Centre (BACC)',
          category: 'Culture',
          location: '939 Rama I Rd, Pathum Wan',
          cost: 0,
          duration: '2.0 hrs',
          travelTime: '10m BTS',
          rating: 4.7,
          imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80',
          description: 'Multi-level contemporary art space with art shops and coffee spots.',
          coordinates: { lat: 13.7464, lng: 100.5303 },
          isIndoor: true
        }
      },
      {
        id: 'alt-bkk-2',
        title: 'Option 2: CentralWorld Indoor Ice Rink & Teahouse',
        category: 'Activities',
        cost: 15,
        duration: '2.0 hrs',
        travelTime: '12m walk via skywalk',
        pros: ['Direct indoor skywalk link', 'Interactive activity', 'Great tea lounges'],
        cons: ['Small extra entrance fee ($15)'],
        activity: {
          id: 'act-alt-bkk-2',
          time: '04:30 PM',
          title: 'CentralWorld Indoor Experience',
          category: 'Activities',
          location: '999/9 Rama I Rd, Pathum Wan',
          cost: 15,
          duration: '2.0 hrs',
          travelTime: '12m Skywalk',
          rating: 4.6,
          imageUrl: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=600&q=80',
          description: 'Vibrant indoor lifestyle hub with boutique cafes and ice skating arena.',
          coordinates: { lat: 13.7467, lng: 100.5398 },
          isIndoor: true
        }
      }
    ]
  },
  expenses: [
    { id: 'exp-bkk-1', title: 'Hotel Accommodation (The Siam Heritage)', category: 'Accommodation', amount: 360, date: 'Oct 12', paymentMethod: 'Credit Card' },
    { id: 'exp-bkk-2', title: 'Grand Palace Entry Tickets', category: 'Activities', amount: 30, date: 'Oct 12', paymentMethod: 'Cash (THB)' },
    { id: 'exp-bkk-3', title: 'Lunch at Thip Samai Pad Thai', category: 'Food', amount: 24, date: 'Oct 12', paymentMethod: 'Cash (THB)' },
    { id: 'exp-bkk-4', title: 'Chao Phraya River Cruise Deposit', category: 'Nightlife' as any, amount: 90, date: 'Oct 12', paymentMethod: 'Credit Card' },
    { id: 'exp-bkk-5', title: 'BTS Skytrain Day Passes', category: 'Transport', amount: 16, date: 'Oct 12', paymentMethod: 'Rabbit Card' },
    { id: 'exp-bkk-6', title: 'Silk Scarves & Crafts Shopping', category: 'Shopping', amount: 45, date: 'Oct 13', paymentMethod: 'Cash (THB)' }
  ],
  bookings: [
    {
      id: 'bk-bkk-01',
      type: 'flight',
      title: 'Thai Airways TG-661 (NRT -> BKK)',
      provider: 'Thai Airways International',
      status: 'confirmed',
      date: 'Oct 12, 2026',
      time: '05:30 AM - 10:15 AM',
      location: 'Bangkok Suvarnabhumi Airport (BKK)',
      confirmationCode: 'TG-9821X4',
      price: 480,
      imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80',
      details: 'Economy Deluxe • 1x Checked Bag • Terminal 1 Gate 42'
    },
    {
      id: 'bk-bkk-02',
      type: 'hotel',
      title: 'The Siam Heritage Luxury Suites',
      provider: 'Siam Heritage Hotels',
      status: 'confirmed',
      date: 'Oct 12 - Oct 15 (3 Nights)',
      time: 'Check-in 02:00 PM',
      location: '115/1 Surawong Rd, Bang Rak, Bangkok',
      confirmationCode: 'HBK-882091',
      price: 360,
      imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
      details: 'Heritage King Room • Free Breakfast & Rooftop Pool'
    },
    {
      id: 'bk-bkk-03',
      type: 'restaurant',
      title: 'Chao Phraya Princess Dinner Cruise',
      provider: 'Chao Phraya Cruises',
      status: 'confirmed',
      date: 'Oct 12, 2026',
      time: '07:00 PM - 09:30 PM',
      location: 'ASIATIQUE Riverfront Pier 2',
      confirmationCode: 'CR-44129',
      price: 90,
      imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80',
      details: '2x Adult Tickets • Upper Outdoor Deck Table'
    }
  ]
};

// TOKYO TRIP DATA
export const TOKYO_TRIP: TripDataSet = {
  destinationName: 'Tokyo',
  country: 'Japan',
  weather: '22°C ☀️ Clear Sunny',
  totalBudget: 1500,
  itinerary: [
    {
      dayNumber: 1,
      title: 'Ancient Shrines & Shibuya Sky',
      date: 'Mon, Oct 12',
      activities: [
        {
          id: 'act-tky-101',
          time: '09:00 AM',
          title: 'Senso-ji Temple & Nakamise Dori',
          category: 'Culture',
          location: '2 Chome-3-1 Asakusa, Taito City',
          cost: 0,
          duration: '2.5 hrs',
          travelTime: '20m Metro from Shinjuku',
          rating: 4.9,
          imageUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80',
          description: 'Tokyo oldest Buddhist temple with towering Kaminarimon Red Lantern and traditional snack stalls.',
          coordinates: { lat: 35.7148, lng: 139.7967 }
        },
        {
          id: 'act-tky-102',
          time: '12:00 PM',
          title: 'Tsukiji Outer Seafood Market Tasting',
          category: 'Food',
          location: '4 Chome Tsukiji, Chuo City',
          cost: 35,
          duration: '1.5 hrs',
          travelTime: '15m Metro',
          rating: 4.8,
          imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
          description: 'Fresh otoro tuna sashimi, tamagoyaki rolled egg, and grilled sea urchin skewers.',
          coordinates: { lat: 35.6654, lng: 139.7707 }
        },
        {
          id: 'act-tky-103',
          time: '02:00 PM',
          title: 'Meiji Jingu Shrine & Yoyogi Forest Walk',
          category: 'Culture',
          location: '1-1 Yoyogikamizonocho, Shibuya',
          cost: 0,
          duration: '1.5 hrs',
          travelTime: '20m Yamanote Line',
          rating: 4.8,
          imageUrl: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=600&q=80',
          description: 'Serene Shinto shrine dedicated to Emperor Meiji surrounded by 170,000 evergreen trees.',
          coordinates: { lat: 35.6764, lng: 139.6993 }
        },
        {
          id: 'act-tky-104',
          time: '04:00 PM',
          title: 'Shibuya Sky Observation Sky Deck',
          category: 'Activities',
          location: 'Shibuya Scramble Square, Shibuya',
          cost: 22,
          duration: '2.0 hrs',
          travelTime: '10m walk',
          rating: 4.9,
          imageUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80',
          description: 'Rooftop open-air sky deck 229m above Shibuya Crossing with Mount Fuji sunset views.',
          coordinates: { lat: 35.6580, lng: 139.7016 },
          isIndoor: false,
          status: 'affected'
        },
        {
          id: 'act-tky-105',
          time: '07:30 PM',
          title: 'Omoide Yokocho Yakitori Alley Dinner',
          category: 'Nightlife',
          location: '1 Chome-2 Nishishinjuku, Shinjuku',
          cost: 40,
          duration: '2.0 hrs',
          travelTime: '10m JR Line',
          rating: 4.7,
          imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
          description: 'Atmospheric lantern-lit alleyways serving charcoal-grilled chicken skewers and draft beer.',
          coordinates: { lat: 35.6929, lng: 139.6997 }
        }
      ]
    },
    {
      dayNumber: 2,
      title: 'Akihabara Tech & Ginza Luxury',
      date: 'Tue, Oct 13',
      activities: [
        {
          id: 'act-tky-201',
          time: '10:00 AM',
          title: 'Akihabara Electric Town & Retro Gaming',
          category: 'Shopping',
          location: 'Sotokanda, Chiyoda City',
          cost: 30,
          duration: '2.5 hrs',
          travelTime: '15m Yamanote',
          rating: 4.7,
          imageUrl: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=600&q=80',
          description: 'Mecca for electronic arcades, anime collectibles, Super Potato vintage game shops.',
          coordinates: { lat: 35.6997, lng: 139.7714 }
        },
        {
          id: 'act-tky-202',
          time: '01:30 PM',
          title: 'Sushi Ginza Onodera Omakase Lunch',
          category: 'Food',
          location: '6 Chome Ginza, Chuo City',
          cost: 75,
          duration: '1.5 hrs',
          travelTime: '12m Metro',
          rating: 4.9,
          imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80',
          description: 'Exquisite Michelin-star edomae sushi prepared by master chef in front of intimate wooden bar.',
          coordinates: { lat: 35.6712, lng: 139.7650 }
        }
      ]
    }
  ],
  alert: {
    id: 'alert-tky-01',
    title: 'Tokyo Typhoon Wind & Train Delay Alert',
    affectedActivityId: 'act-tky-104',
    affectedActivityTitle: 'Shibuya Sky Observation Sky Deck',
    dayNumber: 1,
    time: '04:00 PM',
    type: 'weather',
    severity: 'high',
    weatherDetails: { temp: '21°C', condition: 'High Typhoon Gusts', rainProb: '92%' },
    trafficDelay: '+40 mins Yamanote Train Speed Restriction',
    impactSummary: 'Open-air Shibuya Sky deck temporarily closed due to 65km/h wind gusts; transit delayed.',
    recommendedAction: {
      title: 'teamLab Planets Digital Art Museum + Reschedule Shibuya Sky',
      description: 'Move to climate-controlled indoor teamLab Planets Toyosu at 04:30 PM. Reschedule Shibuya Sky to Day 2 morning when winds calm down.',
      replacementActivity: {
        id: 'act-tky-teamlab',
        time: '04:30 PM',
        title: 'teamLab Planets Toyosu Digital Museum',
        category: 'Culture',
        location: '6 Chome-1-16 Toyosu, Koto City',
        cost: 25,
        duration: '2.0 hrs',
        travelTime: '15m Yurikamome Line (Indoor access)',
        rating: 4.9,
        imageUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80',
        description: 'Mind-bending immersive body-length digital water projections and infinite crystal rooms.',
        coordinates: { lat: 35.6491, lng: 139.7898 },
        isIndoor: true,
        status: 'alternative'
      },
      rescheduleNote: 'Rescheduled Shibuya Sky to Day 2 at 10:00 AM (Sunny: 23°C ☀️).',
      distanceSavings: '25 mins transit saved',
      costDifference: 'Save $3 today',
      preferenceMatchScore: '99% match with your Art & Tech preferences'
    },
    alternatives: [
      {
        id: 'alt-tky-1',
        title: 'Option 1: teamLab Planets Toyosu (Recommended)',
        category: 'Culture',
        cost: 25,
        duration: '2.0 hrs',
        travelTime: '15m Train',
        pros: ['100% Weatherproof', 'World famous immersive digital art', 'Zero wind exposure'],
        cons: ['Requires barefoot walking in shallow water exhibits'],
        activity: {
          id: 'act-alt-tky-1',
          time: '04:30 PM',
          title: 'teamLab Planets Toyosu Digital Museum',
          category: 'Culture',
          location: '6 Chome-1-16 Toyosu, Koto City',
          cost: 25,
          duration: '2.0 hrs',
          travelTime: '15m Train',
          rating: 4.9,
          imageUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80',
          description: 'Mind-bending immersive body-length digital water projections.',
          coordinates: { lat: 35.6491, lng: 139.7898 },
          isIndoor: true
        }
      }
    ]
  },
  expenses: [
    { id: 'exp-tky-1', title: 'Hotel Accommodation (Park Hotel Tokyo)', category: 'Accommodation', amount: 620, date: 'Oct 12', paymentMethod: 'Credit Card' },
    { id: 'exp-tky-2', title: 'Tsukiji Outer Market Tasting', category: 'Food', amount: 45, date: 'Oct 12', paymentMethod: 'Cash (JPY)' },
    { id: 'exp-tky-3', title: 'Suica Transit Card Top-up', category: 'Transport', amount: 30, date: 'Oct 12', paymentMethod: 'Cash (JPY)' },
    { id: 'exp-tky-4', title: 'Sushi Ginza Onodera Lunch', category: 'Food', amount: 75, date: 'Oct 13', paymentMethod: 'Credit Card' },
    { id: 'exp-tky-5', title: 'Akihabara Retro Games & Souvenirs', category: 'Shopping', amount: 85, date: 'Oct 13', paymentMethod: 'Cash (JPY)' }
  ],
  bookings: [
    {
      id: 'bk-tky-01',
      type: 'flight',
      title: 'Japan Airlines JL-708 (LAX -> NRT)',
      provider: 'Japan Airlines',
      status: 'confirmed',
      date: 'Oct 12, 2026',
      time: '11:00 AM - 03:30 PM',
      location: 'Tokyo Narita International Airport (NRT)',
      confirmationCode: 'JL-99201A',
      price: 850,
      imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80',
      details: 'Economy Premium • 2x Bags • Terminal 2 Gate 64'
    },
    {
      id: 'bk-tky-02',
      type: 'hotel',
      title: 'Park Hotel Tokyo Shiodome',
      provider: 'Park Hotel Group',
      status: 'confirmed',
      date: 'Oct 12 - Oct 15 (3 Nights)',
      time: 'Check-in 03:00 PM',
      location: '1 Chome-7-1 Higashishimbashi, Minato City, Tokyo',
      confirmationCode: 'PHT-88210',
      price: 620,
      imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
      details: 'Tower View King Room • Tokyo Tower View & Japanese Breakfast'
    }
  ]
};

// PARIS TRIP DATA
export const PARIS_TRIP: TripDataSet = {
  destinationName: 'Paris',
  country: 'France',
  weather: '18°C 🌤️ Cool Breeze',
  totalBudget: 1800,
  itinerary: [
    {
      dayNumber: 1,
      title: 'Louvre Wonders & Seine Sunset',
      date: 'Mon, Oct 12',
      activities: [
        {
          id: 'act-par-101',
          time: '09:00 AM',
          title: 'Musée du Louvre & Mona Lisa',
          category: 'Culture',
          location: '75001 Paris, France',
          cost: 22,
          duration: '3.0 hrs',
          travelTime: '15m Metro from Hotel',
          rating: 4.9,
          imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
          description: 'World largest art museum housed in former royal palace, featuring Mona Lisa and Venus de Milo.',
          coordinates: { lat: 48.8606, lng: 2.3376 },
          isIndoor: true
        },
        {
          id: 'act-par-102',
          time: '12:30 PM',
          title: 'French Bistro Lunch at Le Petit Cler',
          category: 'Food',
          location: '29 Rue Cler, 75007 Paris',
          cost: 35,
          duration: '1.5 hrs',
          travelTime: '15m Metro',
          rating: 4.7,
          imageUrl: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=600&q=80',
          description: 'Charming pedestrian street bistro serving duck confit, croque monsieur, and French red wine.',
          coordinates: { lat: 48.8576, lng: 2.3061 }
        },
        {
          id: 'act-par-103',
          time: '04:00 PM',
          title: 'Eiffel Tower Summit & Champ de Mars',
          category: 'Activities',
          location: 'Champ de Mars, 5 Av. Anatole France',
          cost: 30,
          duration: '2.0 hrs',
          travelTime: '10m walk',
          rating: 4.9,
          imageUrl: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=600&q=80',
          description: 'Iconic 330m iron tower with summit elevator views over Paris skyline and Seine river.',
          coordinates: { lat: 48.8584, lng: 2.2945 },
          isIndoor: false,
          status: 'affected'
        }
      ]
    }
  ],
  alert: {
    id: 'alert-par-01',
    title: 'Paris Downpour & Seine Wind Alert',
    affectedActivityId: 'act-par-103',
    affectedActivityTitle: 'Eiffel Tower Summit & Champ de Mars',
    dayNumber: 1,
    time: '04:00 PM',
    type: 'weather',
    severity: 'high',
    weatherDetails: { temp: '14°C', condition: 'Heavy Rain & Fog', rainProb: '90%' },
    trafficDelay: '+30 mins Pont d\'Iéna Traffic Congestion',
    impactSummary: 'Summit glass deck closed due to thick cloud cover and rainstorm.',
    recommendedAction: {
      title: 'Musée d\'Orsay Impressionist Gallery + Reschedule Eiffel Tower',
      description: 'Move to climate-controlled Orsay Museum indoor gallery at 04:30 PM. Reschedule Eiffel Tower summit to Day 2 morning when clear skies return.',
      replacementActivity: {
        id: 'act-par-orsay',
        time: '04:30 PM',
        title: 'Musée d\'Orsay Impressionist Masters',
        category: 'Culture',
        location: '1 Rue de la Légion d\'Honneur, 75007 Paris',
        cost: 16,
        duration: '2.0 hrs',
        travelTime: '10m Metro (Direct indoor entry)',
        rating: 4.9,
        imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
        description: 'Stunning converted Beaux-Arts railway station holding Monet, Van Gogh, and Renoir masterpieces.',
        coordinates: { lat: 48.8599, lng: 2.3266 },
        isIndoor: true,
        status: 'alternative'
      },
      rescheduleNote: 'Rescheduled Eiffel Tower to Day 2 at 10:00 AM (Clear skies: 19°C ☀️).',
      distanceSavings: '20 mins transit saved',
      costDifference: 'Save $14 today',
      preferenceMatchScore: '97% match with your Art & Culture preferences'
    },
    alternatives: []
  },
  expenses: [
    { id: 'exp-par-1', title: 'Hôtel Relais Saint-Germain Paris', category: 'Accommodation', amount: 780, date: 'Oct 12', paymentMethod: 'Credit Card' },
    { id: 'exp-par-2', title: 'Louvre Museum Tickets', category: 'Activities', amount: 44, date: 'Oct 12', paymentMethod: 'Credit Card' },
    { id: 'exp-par-3', title: 'Le Petit Cler Bistro Lunch', category: 'Food', amount: 65, date: 'Oct 12', paymentMethod: 'Credit Card' }
  ],
  bookings: [
    {
      id: 'bk-par-01',
      type: 'flight',
      title: 'Air France AF-275 (JFK -> CDG)',
      provider: 'Air France',
      status: 'confirmed',
      date: 'Oct 12, 2026',
      time: '06:40 PM - 08:10 AM',
      location: 'Paris Charles de Gaulle Airport (CDG)',
      confirmationCode: 'AF-88102',
      price: 790,
      imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80',
      details: 'Economy Standard • 1x Checked Bag • Terminal 2E'
    }
  ]
};

// BALI TRIP DATA
export const BALI_TRIP: TripDataSet = {
  destinationName: 'Bali',
  country: 'Indonesia',
  weather: '29°C 🌴 Tropical Warmth',
  totalBudget: 900,
  itinerary: [
    {
      dayNumber: 1,
      title: 'Tegallalang Terraces & Uluwatu Sunset',
      date: 'Mon, Oct 12',
      activities: [
        {
          id: 'act-bal-101',
          time: '09:00 AM',
          title: 'Tegallalang Rice Terraces & Jungle Swing',
          category: 'Nature',
          location: 'Jl. Raya Tegallalang, Gianyar, Ubud',
          cost: 10,
          duration: '2.5 hrs',
          travelTime: '25m private driver',
          rating: 4.8,
          imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80',
          description: 'Lush green stepped rice fields with traditional subak irrigation and giant palm tree swings.',
          coordinates: { lat: -8.4312, lng: 115.2792 }
        },
        {
          id: 'act-bal-102',
          time: '04:00 PM',
          title: 'Uluwatu Sunset Temple & Kecak Fire Dance',
          category: 'Culture',
          location: 'Pecatu, South Kuta, Badung',
          cost: 15,
          duration: '2.5 hrs',
          travelTime: '45m transfer',
          rating: 4.9,
          imageUrl: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=600&q=80',
          description: 'Cliffside sea temple 70m above Indian Ocean waves with traditional monkey chants dance.',
          coordinates: { lat: -8.8291, lng: 115.0849 },
          isIndoor: false,
          status: 'affected'
        }
      ]
    }
  ],
  alert: {
    id: 'alert-bal-01',
    title: 'Bali Monsoonal Rainstorm Alert',
    affectedActivityId: 'act-bal-102',
    affectedActivityTitle: 'Uluwatu Sunset Temple & Kecak Fire Dance',
    dayNumber: 1,
    time: '04:00 PM',
    type: 'weather',
    severity: 'high',
    weatherDetails: { temp: '28°C', condition: 'Torrential Tropical Downpour', rainProb: '95%' },
    trafficDelay: '+30 mins Jimbaran Bypass Gridlock',
    impactSummary: 'Open-air cliffside amphitheater canceled due to heavy tropical downpour.',
    recommendedAction: {
      title: 'Agung Rai Museum of Art (ARMA Gallery & Spa) + Reschedule Uluwatu',
      description: 'Move to ARMA indoor art galleries in Ubud at 04:30 PM. Reschedule Uluwatu Cliff Temple to Day 2 morning when clear tropical skies return.',
      replacementActivity: {
        id: 'act-bal-arma',
        time: '04:30 PM',
        title: 'Agung Rai Museum of Art (ARMA)',
        category: 'Culture',
        location: 'Pengosekan, Ubud, Gianyar',
        cost: 8,
        duration: '2.0 hrs',
        travelTime: '10m private driver (Covered pavilion)',
        rating: 4.8,
        imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80',
        description: 'Authentic Balinese traditional painting museum set amidst water lily ponds.',
        coordinates: { lat: -8.5193, lng: 115.2635 },
        isIndoor: true,
        status: 'alternative'
      },
      rescheduleNote: 'Rescheduled Uluwatu Temple to Day 2 at 09:30 AM (Sunny: 30°C ☀️).',
      distanceSavings: '35 mins transit saved',
      costDifference: 'Save $7 today',
      preferenceMatchScore: '96% match with your Culture preferences'
    },
    alternatives: []
  },
  expenses: [
    { id: 'exp-bal-1', title: 'Ubud Tropical Luxury Villa', category: 'Accommodation', amount: 380, date: 'Oct 12', paymentMethod: 'Credit Card' },
    { id: 'exp-bal-2', title: 'Tegallalang Terraces Entry & Swing', category: 'Activities', amount: 15, date: 'Oct 12', paymentMethod: 'Cash (IDR)' }
  ],
  bookings: [
    {
      id: 'bk-bal-01',
      type: 'hotel',
      title: 'Maya Ubud Resort & Spa Villa',
      provider: 'Maya Resorts Bali',
      status: 'confirmed',
      date: 'Oct 12 - Oct 15 (3 Nights)',
      time: 'Check-in 02:00 PM',
      location: 'Jl. Gunung Sari, Peliatan, Ubud',
      confirmationCode: 'MYA-9921',
      price: 380,
      imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80',
      details: 'Pool Villa • Free Floating Breakfast & River Spa Credit'
    }
  ]
};

// NEW YORK TRIP DATA
export const NEWYORK_TRIP: TripDataSet = {
  destinationName: 'New York',
  country: 'United States',
  weather: '20°C 🌤️ Autumn Breezy',
  totalBudget: 2000,
  itinerary: [
    {
      dayNumber: 1,
      title: 'Central Park, MoMA & Edge Skydeck',
      date: 'Mon, Oct 12',
      activities: [
        {
          id: 'act-nyc-101',
          time: '09:00 AM',
          title: 'Central Park Stroll & Bethesda Terrace',
          category: 'Nature',
          location: '72nd St Cross Drive, Manhattan',
          cost: 0,
          duration: '2.5 hrs',
          travelTime: '10m Subway from Hotel',
          rating: 4.9,
          imageUrl: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=600&q=80',
          description: 'Iconic 843-acre urban park featuring Bow Bridge, Bethesda Fountain, and autumn foliage.',
          coordinates: { lat: 40.7812, lng: -73.9665 }
        },
        {
          id: 'act-nyc-102',
          time: '04:00 PM',
          title: 'Edge Observation Deck at Hudson Yards',
          category: 'Activities',
          location: '30 Hudson Yards, New York',
          cost: 38,
          duration: '2.0 hrs',
          travelTime: '15m Subway 7 Line',
          rating: 4.9,
          imageUrl: 'https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?auto=format&fit=crop&w=600&q=80',
          description: 'Highest outdoor skydeck in Western Hemisphere protruding 100 floors above Manhattan streets.',
          coordinates: { lat: 40.7538, lng: -74.0022 },
          isIndoor: false,
          status: 'affected'
        }
      ]
    }
  ],
  alert: {
    id: 'alert-nyc-01',
    title: 'New York Thunderhead & Skydeck Wind Alert',
    affectedActivityId: 'act-nyc-102',
    affectedActivityTitle: 'Edge Observation Deck at Hudson Yards',
    dayNumber: 1,
    time: '04:00 PM',
    type: 'weather',
    severity: 'high',
    weatherDetails: { temp: '19°C', condition: 'Severe Thunderstorms', rainProb: '85%' },
    trafficDelay: '+25 mins 34th Street Gridlock',
    impactSummary: 'Outdoor glass skydeck closed due to lightning hazard and high winds.',
    recommendedAction: {
      title: 'The Metropolitan Museum of Art (The Met) + Reschedule Edge',
      description: 'Move to climate-controlled indoor Met Galleries at 04:30 PM. Reschedule Edge Skydeck to Day 2 morning when clear skies return.',
      replacementActivity: {
        id: 'act-nyc-met',
        time: '04:30 PM',
        title: 'The Metropolitan Museum of Art (The Met)',
        category: 'Culture',
        location: '1000 5th Ave, New York, NY 10028',
        cost: 30,
        duration: '2.5 hrs',
        travelTime: '15m Subway (100% Indoor)',
        rating: 4.9,
        imageUrl: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=600&q=80',
        description: 'World-class museum containing 5,000 years of global art, Temple of Dendur, and armor hall.',
        coordinates: { lat: 40.7794, lng: -73.9632 },
        isIndoor: true,
        status: 'alternative'
      },
      rescheduleNote: 'Rescheduled Edge Skydeck to Day 2 at 10:00 AM (Sunny: 21°C ☀️).',
      distanceSavings: '15 mins transit saved',
      costDifference: 'Save $8 today',
      preferenceMatchScore: '98% match with your Art & Culture preferences'
    },
    alternatives: []
  },
  expenses: [
    { id: 'exp-nyc-1', title: 'Hotel Accommodation (The Standard High Line)', category: 'Accommodation', amount: 950, date: 'Oct 12', paymentMethod: 'Credit Card' },
    { id: 'exp-nyc-2', title: 'Broadway Wicked Show Tickets', category: 'Activities', amount: 240, date: 'Oct 12', paymentMethod: 'Credit Card' }
  ],
  bookings: [
    {
      id: 'bk-nyc-01',
      type: 'hotel',
      title: 'The Standard High Line NYC',
      provider: 'Standard Hotels',
      status: 'confirmed',
      date: 'Oct 12 - Oct 15 (3 Nights)',
      time: 'Check-in 03:00 PM',
      location: '848 Washington St, New York, NY',
      confirmationCode: 'STD-9901',
      price: 950,
      imageUrl: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=600&q=80',
      details: 'Hudson View Room • High Line Elevator Access'
    }
  ]
};

// DYNAMIC TRIP DATA GENERATOR FOR ANY OTHER CITY (e.g. London, Rome, Dubai, Sydney, etc.)
export function generateCustomTripData(cityInput: string): TripDataSet {
  const cleanName = cityInput.trim() || 'Custom Destination';

  return {
    destinationName: cleanName,
    country: 'International',
    weather: '24°C ☀️ Pleasant Skies',
    totalBudget: 1400,
    itinerary: [
      {
        dayNumber: 1,
        title: `Exploring Historic & Modern ${cleanName}`,
        date: 'Mon, Oct 12',
        activities: [
          {
            id: 'act-custom-101',
            time: '09:00 AM',
            title: `Old Town & Historic Center of ${cleanName}`,
            category: 'Culture',
            location: `Central District, ${cleanName}`,
            cost: 15,
            duration: '2.5 hrs',
            travelTime: '10m transit from hotel',
            rating: 4.8,
            imageUrl: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80',
            description: `Historic monuments, ancient plazas, and heritage landmarks across ${cleanName}.`,
            coordinates: { lat: 48.8566, lng: 2.3522 },
            isIndoor: false
          },
          {
            id: 'act-custom-102',
            time: '12:30 PM',
            title: `Local Gourmet Lunch in ${cleanName}`,
            category: 'Food',
            location: `Gourmet Quarter, ${cleanName}`,
            cost: 25,
            duration: '1.5 hrs',
            travelTime: '8m walk',
            rating: 4.7,
            imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
            description: `Authentic regional delicacies, local wine, and seasonal specialties of ${cleanName}.`,
            coordinates: { lat: 48.8580, lng: 2.3500 },
            isIndoor: true
          },
          {
            id: 'act-custom-103',
            time: '04:00 PM',
            title: `${cleanName} Panoramic Sky Viewdeck`,
            category: 'Activities',
            location: `Skyline Tower, ${cleanName}`,
            cost: 28,
            duration: '2.0 hrs',
            travelTime: '15m metro',
            rating: 4.9,
            imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
            description: `360-degree open-air observation balcony overlooking the entire skyline of ${cleanName}.`,
            coordinates: { lat: 48.8600, lng: 2.3400 },
            isIndoor: false,
            status: 'affected'
          }
        ]
      },
      {
        dayNumber: 2,
        title: `Art, Culture & Local Markets in ${cleanName}`,
        date: 'Tue, Oct 13',
        activities: [
          {
            id: 'act-custom-201',
            time: '10:00 AM',
            title: `${cleanName} National Art Museum`,
            category: 'Culture',
            location: `Museum Quarter, ${cleanName}`,
            cost: 20,
            duration: '2.5 hrs',
            travelTime: '12m transit',
            rating: 4.8,
            imageUrl: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=600&q=80',
            description: `Renowned fine art collections and national treasures of ${cleanName}.`,
            coordinates: { lat: 48.8650, lng: 2.3450 },
            isIndoor: true
          }
        ]
      }
    ],
    alert: {
      id: `alert-custom-01`,
      title: `${cleanName} Weather Disruption Alert`,
      affectedActivityId: 'act-custom-103',
      affectedActivityTitle: `${cleanName} Panoramic Sky Viewdeck`,
      dayNumber: 1,
      time: '04:00 PM',
      type: 'weather',
      severity: 'high',
      weatherDetails: { temp: '22°C', condition: 'Thunderstorm & Heavy Rain', rainProb: '88%' },
      trafficDelay: `+30 mins Central ${cleanName} Traffic Bottleneck`,
      impactSummary: `Outdoor observation balcony closed due to lightning and heavy downpour.`,
      recommendedAction: {
        title: `${cleanName} National Art Gallery + Reschedule Viewdeck`,
        description: `Move to the climate-controlled indoor gallery at 04:30 PM. Reschedule the Viewdeck to Day 2 morning when clear skies return.`,
        replacementActivity: {
          id: 'act-custom-art',
          time: '04:30 PM',
          title: `${cleanName} Modern Art Pavilion`,
          category: 'Culture',
          location: `Arts Avenue, ${cleanName}`,
          cost: 12,
          duration: '2.0 hrs',
          travelTime: '10m indoor metro',
          rating: 4.8,
          imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80',
          description: `Indoor contemporary exhibition spaces, artisan boutiques, and aesthetic cafes.`,
          coordinates: { lat: 48.8640, lng: 2.3460 },
          isIndoor: true,
          status: 'alternative'
        },
        rescheduleNote: `Rescheduled Viewdeck to Day 2 at 10:00 AM (Clear weather: 23°C ☀️).`,
        distanceSavings: '20 mins transit saved',
        costDifference: 'Save $16 today',
        preferenceMatchScore: '97% match with your travel preferences'
      },
      alternatives: []
    },
    expenses: [
      { id: 'exp-c-1', title: `Boutique Hotel (${cleanName})`, category: 'Accommodation', amount: 520, date: 'Oct 12', paymentMethod: 'Credit Card' },
      { id: 'exp-c-2', title: `Local Dining in ${cleanName}`, category: 'Food', amount: 48, date: 'Oct 12', paymentMethod: 'Credit Card' },
      { id: 'exp-c-3', title: `Transit Pass (${cleanName})`, category: 'Transport', amount: 22, date: 'Oct 12', paymentMethod: 'Credit Card' }
    ],
    bookings: [
      {
        id: 'bk-c-01',
        type: 'hotel',
        title: `Grand Heritage Suites ${cleanName}`,
        provider: 'Heritage Hotels Group',
        status: 'confirmed',
        date: 'Oct 12 - Oct 15 (3 Nights)',
        time: 'Check-in 02:00 PM',
        location: `Main Avenue, ${cleanName}`,
        confirmationCode: `HTL-8830`,
        price: 520,
        imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
        details: 'Deluxe City View Room • Free Breakfast & Central Location'
      }
    ]
  };
}

// DESTINATION SELECTION HELPER FUNCTION
export function getTripDataForDestination(destInput: string): TripDataSet {
  const normalized = (destInput || '').toLowerCase().trim();

  if (normalized.includes('bangkok')) return BANGKOK_TRIP;
  if (normalized.includes('tokyo')) return TOKYO_TRIP;
  if (normalized.includes('paris')) return PARIS_TRIP;
  if (normalized.includes('bali')) return BALI_TRIP;
  if (normalized.includes('new york') || normalized.includes('newyork') || normalized.includes('nyc')) return NEWYORK_TRIP;

  return generateCustomTripData(destInput);
}

// DEFAULTS FOR BACKWARD COMPATIBILITY
export const INITIAL_BANGKOK_ITINERARY = BANGKOK_TRIP.itinerary;
export const DEMO_DISRUPTION_ALERT = BANGKOK_TRIP.alert;
export const MOCK_BOOKINGS = BANGKOK_TRIP.bookings;
export const MOCK_EXPENSES = BANGKOK_TRIP.expenses;
