/**
 * Places with their own PCD franchise page at /pcd-pharma-franchise/<slug>/: every state and union territory,
 * the major cities in each, and the towns within 100 km of Moradabad (where the SRL group's sales team is).
 * Coordinates are approximate city centres; distances from Moradabad are worked out from them, never typed in.
 * Keep the city list to places that matter: a large set of near-identical city pages reads as doorway pages to
 * Google. A state with fewer than two cities listed gets no separate city pages (the state page covers it).
 */

export type City = {
  slug: string;
  name: string;
  /** Older or common spelling people still search for, e.g. "Bangalore". */
  alias?: string;
  /** Only where it differs from the city name. */
  district?: string;
  lat: number;
  lon: number;
};

export type State = {
  slug: string;
  name: string;
  kind: "state" | "ut";
  capital: string;
  region: string;
  cities: City[];
};

const c = (slug: string, name: string, lat: number, lon: number, extra: Partial<City> = {}): City => ({ slug, name, lat, lon, ...extra });

export const states: State[] = [
  {
    slug: "uttar-pradesh",
    name: "Uttar Pradesh",
    kind: "state",
    capital: "Lucknow",
    region: "North India",
    cities: [
      c("moradabad", "Moradabad", 28.8386, 78.7733),
      c("rampur", "Rampur", 28.8154, 79.0256),
      c("amroha", "Amroha", 28.9031, 78.4698),
      c("sambhal", "Sambhal", 28.5904, 78.5718),
      c("chandausi", "Chandausi", 28.4497, 78.7826, { district: "Sambhal" }),
      c("bilari", "Bilari", 28.6209, 78.8016, { district: "Moradabad" }),
      c("thakurdwara", "Thakurdwara", 29.1924, 78.8615, { district: "Moradabad" }),
      c("kanth", "Kanth", 29.059, 78.629, { district: "Moradabad" }),
      c("hasanpur", "Hasanpur", 28.7238, 78.2839, { district: "Amroha" }),
      c("gajraula", "Gajraula", 28.846, 78.239, { district: "Amroha" }),
      c("bijnor", "Bijnor", 29.3724, 78.1358),
      c("dhampur", "Dhampur", 29.3087, 78.511, { district: "Bijnor" }),
      c("nagina", "Nagina", 29.444, 78.433, { district: "Bijnor" }),
      c("seohara", "Seohara", 29.211, 78.587, { district: "Bijnor" }),
      c("chandpur", "Chandpur", 29.135, 78.27, { district: "Bijnor" }),
      c("najibabad", "Najibabad", 29.613, 78.342, { district: "Bijnor" }),
      c("hapur", "Hapur", 28.7306, 77.7759),
      c("garhmukteshwar", "Garhmukteshwar", 28.787, 78.098, { district: "Hapur" }),
      c("bareilly", "Bareilly", 28.367, 79.4304),
      c("badaun", "Badaun", 28.033, 79.12, { alias: "Budaun", district: "Budaun" }),
      c("lucknow", "Lucknow", 26.8467, 80.9462),
      c("kanpur", "Kanpur", 26.4499, 80.3319),
      c("ghaziabad", "Ghaziabad", 28.6692, 77.4538),
      c("noida", "Noida", 28.5355, 77.391, { district: "Gautam Buddh Nagar" }),
      c("meerut", "Meerut", 28.9845, 77.7064),
      c("agra", "Agra", 27.1767, 78.0081),
      c("aligarh", "Aligarh", 27.8974, 78.088),
      c("mathura", "Mathura", 27.4924, 77.6737),
      c("varanasi", "Varanasi", 25.3176, 82.9739),
      c("prayagraj", "Prayagraj", 25.4358, 81.8463, { alias: "Allahabad" }),
      c("gorakhpur", "Gorakhpur", 26.7606, 83.3732),
      c("ayodhya", "Ayodhya", 26.7922, 82.1998),
      c("saharanpur", "Saharanpur", 29.968, 77.5552),
      c("muzaffarnagar", "Muzaffarnagar", 29.4727, 77.7085),
      c("shahjahanpur", "Shahjahanpur", 27.8826, 79.911),
      c("firozabad", "Firozabad", 27.1592, 78.3957),
      c("jhansi", "Jhansi", 25.4484, 78.5685),
    ],
  },
  {
    slug: "uttarakhand",
    name: "Uttarakhand",
    kind: "state",
    capital: "Dehradun",
    region: "North India",
    cities: [
      c("kashipur", "Kashipur", 29.2104, 78.9619, { district: "Udham Singh Nagar" }),
      c("jaspur", "Jaspur", 29.2793, 78.8274, { district: "Udham Singh Nagar" }),
      c("bazpur", "Bazpur", 29.154, 79.134, { district: "Udham Singh Nagar" }),
      c("rudrapur", "Rudrapur", 28.9845, 79.407, { district: "Udham Singh Nagar" }),
      c("kichha", "Kichha", 28.912, 79.52, { district: "Udham Singh Nagar" }),
      c("ramnagar", "Ramnagar", 29.394, 79.129, { district: "Nainital" }),
      c("haldwani", "Haldwani", 29.2183, 79.513, { district: "Nainital" }),
      c("nainital", "Nainital", 29.3803, 79.4636),
      c("dehradun", "Dehradun", 30.3165, 78.0322),
      c("haridwar", "Haridwar", 29.9457, 78.1642),
      c("roorkee", "Roorkee", 29.8543, 77.888, { district: "Haridwar" }),
      c("rishikesh", "Rishikesh", 30.0869, 78.2676, { district: "Dehradun" }),
    ],
  },
  {
    slug: "delhi",
    name: "Delhi",
    kind: "ut",
    capital: "New Delhi",
    region: "North India",
    cities: [],
  },
  {
    slug: "haryana",
    name: "Haryana",
    kind: "state",
    capital: "Chandigarh",
    region: "North India",
    cities: [
      c("gurugram", "Gurugram", 28.4595, 77.0266, { alias: "Gurgaon" }),
      c("faridabad", "Faridabad", 28.4089, 77.3178),
      c("panipat", "Panipat", 29.3909, 76.9635),
      c("sonipat", "Sonipat", 28.9931, 77.0151),
      c("karnal", "Karnal", 29.6857, 76.9905),
      c("ambala", "Ambala", 30.3782, 76.7767),
      c("rohtak", "Rohtak", 28.8955, 76.6066),
      c("hisar", "Hisar", 29.1492, 75.7217),
    ],
  },
  {
    slug: "punjab",
    name: "Punjab",
    kind: "state",
    capital: "Chandigarh",
    region: "North India",
    cities: [
      c("ludhiana", "Ludhiana", 30.901, 75.8573),
      c("amritsar", "Amritsar", 31.634, 74.8723),
      c("jalandhar", "Jalandhar", 31.326, 75.5762),
      c("patiala", "Patiala", 30.3398, 76.3869),
      c("bathinda", "Bathinda", 30.211, 74.9455),
      c("mohali", "Mohali", 30.7046, 76.7179, { district: "Sahibzada Ajit Singh Nagar" }),
    ],
  },
  {
    slug: "chandigarh",
    name: "Chandigarh",
    kind: "ut",
    capital: "Chandigarh",
    region: "North India",
    cities: [],
  },
  {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    kind: "state",
    capital: "Shimla",
    region: "North India",
    cities: [
      c("shimla", "Shimla", 31.1048, 77.1734),
      c("solan", "Solan", 30.9045, 77.0967),
      c("mandi", "Mandi", 31.7087, 76.932),
      c("dharamshala", "Dharamshala", 32.219, 76.3234, { district: "Kangra" }),
    ],
  },
  {
    slug: "jammu-and-kashmir",
    name: "Jammu and Kashmir",
    kind: "ut",
    capital: "Srinagar (summer), Jammu (winter)",
    region: "North India",
    cities: [c("jammu", "Jammu", 32.7266, 74.857), c("srinagar", "Srinagar", 34.0837, 74.7973)],
  },
  {
    slug: "ladakh",
    name: "Ladakh",
    kind: "ut",
    capital: "Leh",
    region: "North India",
    cities: [],
  },
  {
    slug: "rajasthan",
    name: "Rajasthan",
    kind: "state",
    capital: "Jaipur",
    region: "North India",
    cities: [
      c("jaipur", "Jaipur", 26.9124, 75.7873),
      c("jodhpur", "Jodhpur", 26.2389, 73.0243),
      c("kota", "Kota", 25.2138, 75.8648),
      c("udaipur", "Udaipur", 24.5854, 73.7125),
      c("ajmer", "Ajmer", 26.4499, 74.6399),
      c("bikaner", "Bikaner", 28.0229, 73.3119),
      c("alwar", "Alwar", 27.553, 76.6346),
      c("bhilwara", "Bhilwara", 25.3407, 74.6313),
      c("sikar", "Sikar", 27.6094, 75.1399),
    ],
  },
  {
    slug: "madhya-pradesh",
    name: "Madhya Pradesh",
    kind: "state",
    capital: "Bhopal",
    region: "Central India",
    cities: [
      c("indore", "Indore", 22.7196, 75.8577),
      c("bhopal", "Bhopal", 23.2599, 77.4126),
      c("jabalpur", "Jabalpur", 23.1815, 79.9864),
      c("gwalior", "Gwalior", 26.2183, 78.1828),
      c("ujjain", "Ujjain", 23.1765, 75.7885),
      c("sagar", "Sagar", 23.8388, 78.7378),
      c("rewa", "Rewa", 24.5373, 81.3042),
    ],
  },
  {
    slug: "chhattisgarh",
    name: "Chhattisgarh",
    kind: "state",
    capital: "Raipur",
    region: "Central India",
    cities: [
      c("raipur", "Raipur", 21.2514, 81.6296),
      c("bhilai", "Bhilai", 21.1938, 81.3509, { district: "Durg" }),
      c("bilaspur", "Bilaspur", 22.0797, 82.1409),
    ],
  },
  {
    slug: "bihar",
    name: "Bihar",
    kind: "state",
    capital: "Patna",
    region: "East India",
    cities: [
      c("patna", "Patna", 25.5941, 85.1376),
      c("gaya", "Gaya", 24.7955, 85.0002),
      c("muzaffarpur", "Muzaffarpur", 26.1209, 85.3647),
      c("bhagalpur", "Bhagalpur", 25.2425, 86.9842),
      c("darbhanga", "Darbhanga", 26.1542, 85.8918),
      c("purnia", "Purnia", 25.7771, 87.4753),
    ],
  },
  {
    slug: "jharkhand",
    name: "Jharkhand",
    kind: "state",
    capital: "Ranchi",
    region: "East India",
    cities: [
      c("ranchi", "Ranchi", 23.3441, 85.3096),
      c("jamshedpur", "Jamshedpur", 22.8046, 86.2029, { district: "East Singhbhum" }),
      c("dhanbad", "Dhanbad", 23.7957, 86.4304),
      c("bokaro", "Bokaro", 23.6693, 86.1511),
    ],
  },
  {
    slug: "west-bengal",
    name: "West Bengal",
    kind: "state",
    capital: "Kolkata",
    region: "East India",
    cities: [
      c("kolkata", "Kolkata", 22.5726, 88.3639),
      c("howrah", "Howrah", 22.5958, 88.2636),
      c("siliguri", "Siliguri", 26.7271, 88.3953, { district: "Darjeeling" }),
      c("durgapur", "Durgapur", 23.5204, 87.3119, { district: "Paschim Bardhaman" }),
      c("asansol", "Asansol", 23.6739, 86.9524, { district: "Paschim Bardhaman" }),
    ],
  },
  {
    slug: "odisha",
    name: "Odisha",
    kind: "state",
    capital: "Bhubaneswar",
    region: "East India",
    cities: [
      c("bhubaneswar", "Bhubaneswar", 20.2961, 85.8245, { district: "Khordha" }),
      c("cuttack", "Cuttack", 20.4625, 85.883),
      c("rourkela", "Rourkela", 22.2604, 84.8536, { district: "Sundargarh" }),
      c("berhampur", "Berhampur", 19.315, 84.7941, { district: "Ganjam" }),
      c("sambalpur", "Sambalpur", 21.4669, 83.9812),
    ],
  },
  {
    slug: "assam",
    name: "Assam",
    kind: "state",
    capital: "Dispur",
    region: "North-East India",
    cities: [
      c("guwahati", "Guwahati", 26.1445, 91.7362, { district: "Kamrup Metropolitan" }),
      c("dibrugarh", "Dibrugarh", 27.4728, 94.912),
      c("silchar", "Silchar", 24.8333, 92.7789, { district: "Cachar" }),
    ],
  },
  { slug: "arunachal-pradesh", name: "Arunachal Pradesh", kind: "state", capital: "Itanagar", region: "North-East India", cities: [] },
  {
    slug: "nagaland",
    name: "Nagaland",
    kind: "state",
    capital: "Kohima",
    region: "North-East India",
    cities: [c("dimapur", "Dimapur", 25.9091, 93.7266), c("kohima", "Kohima", 25.6751, 94.1086)],
  },
  { slug: "manipur", name: "Manipur", kind: "state", capital: "Imphal", region: "North-East India", cities: [] },
  { slug: "mizoram", name: "Mizoram", kind: "state", capital: "Aizawl", region: "North-East India", cities: [] },
  { slug: "tripura", name: "Tripura", kind: "state", capital: "Agartala", region: "North-East India", cities: [] },
  { slug: "meghalaya", name: "Meghalaya", kind: "state", capital: "Shillong", region: "North-East India", cities: [] },
  { slug: "sikkim", name: "Sikkim", kind: "state", capital: "Gangtok", region: "North-East India", cities: [] },
  {
    slug: "gujarat",
    name: "Gujarat",
    kind: "state",
    capital: "Gandhinagar",
    region: "West India",
    cities: [
      c("ahmedabad", "Ahmedabad", 23.0225, 72.5714),
      c("surat", "Surat", 21.1702, 72.8311),
      c("vadodara", "Vadodara", 22.3072, 73.1812, { alias: "Baroda" }),
      c("rajkot", "Rajkot", 22.3039, 70.8022),
      c("gandhinagar", "Gandhinagar", 23.2156, 72.6369),
      c("bhavnagar", "Bhavnagar", 21.7645, 72.1519),
      c("jamnagar", "Jamnagar", 22.4707, 70.0577),
    ],
  },
  {
    slug: "maharashtra",
    name: "Maharashtra",
    kind: "state",
    capital: "Mumbai",
    region: "West India",
    cities: [
      c("mumbai", "Mumbai", 19.076, 72.8777),
      c("pune", "Pune", 18.5204, 73.8567),
      c("nagpur", "Nagpur", 21.1458, 79.0882),
      c("thane", "Thane", 19.2183, 72.9781),
      c("nashik", "Nashik", 19.9975, 73.7898),
      c("aurangabad", "Chhatrapati Sambhajinagar", 19.8762, 75.3433, { alias: "Aurangabad" }),
      c("solapur", "Solapur", 17.6599, 75.9064),
      c("kolhapur", "Kolhapur", 16.705, 74.2433),
      c("amravati", "Amravati", 20.9374, 77.7796),
    ],
  },
  {
    slug: "goa",
    name: "Goa",
    kind: "state",
    capital: "Panaji",
    region: "West India",
    cities: [c("panaji", "Panaji", 15.4909, 73.8278, { district: "North Goa" }), c("margao", "Margao", 15.2832, 73.9862, { district: "South Goa" })],
  },
  {
    slug: "dadra-nagar-haveli-daman-diu",
    name: "Dadra and Nagar Haveli and Daman and Diu",
    kind: "ut",
    capital: "Daman",
    region: "West India",
    cities: [c("daman", "Daman", 20.3974, 72.8328), c("silvassa", "Silvassa", 20.2766, 73.0083, { district: "Dadra and Nagar Haveli" })],
  },
  {
    slug: "karnataka",
    name: "Karnataka",
    kind: "state",
    capital: "Bengaluru",
    region: "South India",
    cities: [
      c("bangalore", "Bengaluru", 12.9716, 77.5946, { alias: "Bangalore" }),
      c("mysore", "Mysuru", 12.2958, 76.6394, { alias: "Mysore" }),
      c("hubli", "Hubballi", 15.3647, 75.124, { alias: "Hubli", district: "Dharwad" }),
      c("mangalore", "Mangaluru", 12.9141, 74.856, { alias: "Mangalore", district: "Dakshina Kannada" }),
      c("belgaum", "Belagavi", 15.8497, 74.4977, { alias: "Belgaum" }),
      c("gulbarga", "Kalaburagi", 17.3297, 76.8343, { alias: "Gulbarga" }),
      c("davanagere", "Davanagere", 14.4644, 75.9218),
    ],
  },
  {
    slug: "kerala",
    name: "Kerala",
    kind: "state",
    capital: "Thiruvananthapuram",
    region: "South India",
    cities: [
      c("kochi", "Kochi", 9.9312, 76.2673, { alias: "Cochin", district: "Ernakulam" }),
      c("thiruvananthapuram", "Thiruvananthapuram", 8.5241, 76.9366, { alias: "Trivandrum" }),
      c("kozhikode", "Kozhikode", 11.2588, 75.7804, { alias: "Calicut" }),
      c("thrissur", "Thrissur", 10.5276, 76.2144),
    ],
  },
  {
    slug: "tamil-nadu",
    name: "Tamil Nadu",
    kind: "state",
    capital: "Chennai",
    region: "South India",
    cities: [
      c("chennai", "Chennai", 13.0827, 80.2707),
      c("coimbatore", "Coimbatore", 11.0168, 76.9558),
      c("madurai", "Madurai", 9.9252, 78.1198),
      c("tiruchirappalli", "Tiruchirappalli", 10.7905, 78.7047, { alias: "Trichy" }),
      c("salem", "Salem", 11.6643, 78.146),
      c("tirunelveli", "Tirunelveli", 8.7139, 77.7567),
      c("vellore", "Vellore", 12.9165, 79.1325),
      c("erode", "Erode", 11.341, 77.7172),
    ],
  },
  {
    slug: "andhra-pradesh",
    name: "Andhra Pradesh",
    kind: "state",
    capital: "Amaravati",
    region: "South India",
    cities: [
      c("visakhapatnam", "Visakhapatnam", 17.6868, 83.2185, { alias: "Vizag" }),
      c("vijayawada", "Vijayawada", 16.5062, 80.648, { district: "NTR" }),
      c("guntur", "Guntur", 16.3067, 80.4365),
      c("nellore", "Nellore", 14.4426, 79.9865),
      c("kurnool", "Kurnool", 15.8281, 78.0373),
      c("tirupati", "Tirupati", 13.6288, 79.4192),
    ],
  },
  {
    slug: "telangana",
    name: "Telangana",
    kind: "state",
    capital: "Hyderabad",
    region: "South India",
    cities: [
      c("hyderabad", "Hyderabad", 17.385, 78.4867),
      c("warangal", "Warangal", 17.9689, 79.5941),
      c("karimnagar", "Karimnagar", 18.4386, 79.1288),
      c("nizamabad", "Nizamabad", 18.6725, 78.0941),
    ],
  },
  { slug: "puducherry", name: "Puducherry", kind: "ut", capital: "Puducherry", region: "South India", cities: [] },
  {
    slug: "andaman-and-nicobar-islands",
    name: "Andaman and Nicobar Islands",
    kind: "ut",
    capital: "Sri Vijaya Puram (Port Blair)",
    region: "South India",
    cities: [],
  },
  { slug: "lakshadweep", name: "Lakshadweep", kind: "ut", capital: "Kavaratti", region: "South India", cities: [] },
];

/** Moradabad, the SRL group's base: the centre of the local cluster. */
export const base = { name: "Moradabad", lat: 28.8386, lon: 78.7733 };
export const localRadiusKm = 100;

export function distanceKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }) {
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLon = (b.lon - a.lon) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/** Compass direction of b as seen from a, e.g. "north-east". */
export function direction(a: { lat: number; lon: number }, b: { lat: number; lon: number }) {
  const rad = Math.PI / 180;
  const y = Math.sin((b.lon - a.lon) * rad) * Math.cos(b.lat * rad);
  const x = Math.cos(a.lat * rad) * Math.sin(b.lat * rad) - Math.sin(a.lat * rad) * Math.cos(b.lat * rad) * Math.cos((b.lon - a.lon) * rad);
  const deg = (Math.atan2(y, x) / rad + 360) % 360;
  return ["north", "north-east", "east", "south-east", "south", "south-west", "west", "north-west"][Math.round(deg / 45) % 8];
}

export type CityPlace = City & { state: State; km: number; local: boolean };

/** Cities that get their own page (states with at least two listed cities). */
export const cities: CityPlace[] = states.flatMap((s) =>
  s.cities.length < 2
    ? []
    : s.cities.map((city) => {
        const km = distanceKm(base, city);
        return { ...city, state: s, km, local: km <= localRadiusKm };
      }),
);

/** Towns within 100 km of Moradabad, nearest first (Moradabad itself excluded). */
export const localCities = cities.filter((x) => x.local && x.slug !== "moradabad").sort((a, b) => a.km - b.km);

/** "about 25 km", rounded to 5 km so it doesn't pretend to be a road distance. */
export const aboutKm = (km: number) => `about ${Math.max(5, Math.round(km / 5) * 5)} km`;

export const locationPath = (slug: string) => `/pcd-pharma-franchise/${slug}`;

export const getState = (slug: string) => states.find((s) => s.slug === slug);
export const getCity = (slug: string) => cities.find((x) => x.slug === slug);

/** Nearest other city pages, same state first. */
export function nearbyCities(city: CityPlace, n = 6) {
  const others = cities.filter((x) => x.slug !== city.slug).map((x) => ({ x, d: distanceKm(city, x) }));
  const same = others.filter((o) => o.x.state.slug === city.state.slug).sort((a, b) => a.d - b.d);
  const rest = others.filter((o) => o.x.state.slug !== city.state.slug && o.d < 250).sort((a, b) => a.d - b.d);
  return [...same, ...rest].slice(0, n).map((o) => o.x);
}

/** Every location slug, for static params, sitemap and header. */
export const locationSlugs = [...states.map((s) => s.slug), ...cities.map((x) => x.slug)];
