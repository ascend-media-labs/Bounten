/**
 * BOUNTEN Water Softeners & Descalers Product Catalogue
 * Strictly organized into TWO categories:
 * 1. Zoftner Pro (All models come with a bag filter)
 * 2. Zoftner Quick Fix (All models come without a bag filter)
 * 
 * Standards & Certifications: ISO 9001, ISO 14001, Food Grade SS304
 * Warranty: 1-Year Unconditional on Cabinet & Electricals, 5-Year Unconditional on Electrode
 * Water Quality TDS: Up to 1,999 ppm (Above 2,000 ppm backwash recommended)
 */

export const CATEGORIES = [
  "All Products",
  "Zoftner Pro",
  "Zoftner Quick Fix"
];

// Photo slideshow shown on every Zoftner Pro product card
// Photos shown for every Zoftner Quick Fix model
export const QUICK_FIX_SLIDES = [
  '/images/products/quick-fix/quick-fix-3.jpg',
  '/images/products/quick-fix/quick-fix-1.jpg'
];

export const PRO_SLIDES = [
  '/images/products/pro-slides/pro-6.jpg',
  '/images/products/pro-slides/pro-5.jpg',
  '/images/products/pro-slides/pro-4.jpg',
  '/images/products/pro-slides/pro-3.jpg',
  '/images/products/pro-slides/pro-2.jpg',
  '/images/products/pro-slides/pro-1.jpg'
];

export const PRODUCT_HIGHLIGHTS = {
  headline: "One Smart Solution. Multiple Applications. Better Water for Everyday Living.",
  technology: "Advanced Electrolysis Technology for Healthy, Soft & Scale-Free Living.",
  highlights: ["Resin-Free", "Salt-Free", "Chemical-Free"],
  certifications: ["ISO 9001", "ISO 14001"],
  material: "Food grade material: SS304",
  waterQuality: {
    maxTds: "Works with input water TDS up to 1,999 ppm.",
    highTdsNote: "For TDS above 2,000 ppm, backwashing is recommended."
  },
  warranty: {
    cabinet: "1-Year Unconditional Warranty on the cabinet body and electrical components.",
    electrode: "5-Year Unconditional Warranty on the electrode."
  },
  categoriesInfo: [
    {
      id: "zoftner-pro",
      name: "Zoftner Pro",
      tagline: "All models come with a bag filter",
      bagFilter: true,
      description: "Premium heavy-duty electrolysis water softeners equipped with integrated high-efficiency bag filtration to remove suspended solids, silt, and turbidity alongside molecular descaling."
    },
    {
      id: "zoftner-quick-fix",
      name: "Zoftner Quick Fix",
      tagline: "All models come without a bag filter",
      bagFilter: false,
      description: "Streamlined inline electrolytic descaling and water softening systems engineered for direct plumbing connection without a pre-filter bag assembly."
    }
  ],
  applications: {
    title: "Water Softener - Applications & Uses",
    subtitle: "Ideal for Homes, Apartments, Villas and Commercial Spaces.",
    residential: {
      title: "1. Residential Applications",
      items: [
        "Independent homes and villas",
        "Apartments and gated communities",
        "Residential complexes",
        "Individual and centralised water systems"
      ]
    },
    commercial: {
      title: "2. Commercial Applications",
      items: [
        "Hotels and resorts",
        "Restaurants and cafés",
        "Hospitals and clinics",
        "Gyms and wellness centres",
        "Offices and commercial buildings",
        "Guest houses and serviced apartments"
      ]
    },
    everyday: {
      title: "3. Everyday Applications",
      items: [
        { name: "Bathing & Showers", description: "Softer water for everyday bathing." },
        { name: "Laundry", description: "Helps reduce mineral deposits on fabrics." },
        { name: "Geysers & Water Heaters", description: "Helps prevent scale build-up." },
        { name: "Kitchen & Appliances", description: "Protects compatible appliances from hard-water scaling." },
        { name: "Plumbing & Pipelines", description: "Reduces mineral deposits." },
        { name: "Tiles & Bathroom Fixtures", description: "Helps minimise hard-water stains." }
      ]
    },
    keyBenefits: {
      title: "4. Key Benefits",
      items: [
        "Helps prevent scale build-up.",
        "Extends appliance lifespan.",
        "Reduces plumbing maintenance.",
        "Helps keep bathroom fixtures cleaner.",
        "Improves everyday bathing comfort.",
        "Supports long-term maintenance savings."
      ]
    }
  }
};

export const PRODUCTS_DATA = [
  {
    "id": "zoftner-pro-w1",
    "aliases": [
      "zoftnor-pro-w1"
    ],
    "name": "Zoftnor Pro W1",
    "slug": "zoftner-pro-w1",
    "category": "Zoftner Pro",
    "hasBagFilter": true,
    "filterNote": "Includes high-efficiency bag filter",
    "price": 78000,
    "originalPrice": 88000,
    "rating": 4.9,
    "reviewsCount": 46,
    "popularity": 96,
    "dateAdded": "2024-03-01",
    "image": "/images/products/pro-slides/pro-6.jpg",
    "shortDescription": "Professional-grade 1,000 LPH electrolysis conditioning system with integrated Bag Filter for 1-2 BHK apartments and small villas.",
    "description": "Zoftnor Pro W1 is an advanced salt-free, resin-free, chemical-free whole-property water softener featuring an integrated high-efficiency bag filter. It combines pre-stage physical particulate removal with 18-level electrolysis technology, restructuring hard minerals into harmless Aragonite micro-crystals that will not adhere to pipes, geysers, or bathroom fixtures.",
    "specifications": [
      {
        "label": "Category",
        "value": "Zoftner Pro (Includes Bag Filter)"
      },
      {
        "label": "Bag Filter Included",
        "value": "Yes — Industrial Washable Bag Filter Unit"
      },
      {
        "label": "Flow Capacity",
        "value": "1,000 LPH (Litres Per Hour)"
      },
      {
        "label": "Technology",
        "value": "Advanced Electrolysis (Resin-Free | Salt-Free | Chemical-Free)"
      },
      {
        "label": "Water TDS Compatibility",
        "value": "Works up to 1,999 ppm (Backwash recommended above 2,000 ppm)"
      },
      {
        "label": "Cabinet & Electrical Warranty",
        "value": "1-Year Unconditional Warranty*"
      },
      {
        "label": "Electrode Warranty",
        "value": "5-Year Unconditional Warranty*"
      },
      {
        "label": "Certifications",
        "value": "ISO 9001, ISO 14001"
      },
      {
        "label": "Reactor Material",
        "value": "Food Grade SS304 with Multi-stage MMO & Iridium Mesh"
      },
      {
        "label": "Recommended Property",
        "value": "1-2 BHK Apartments / Independent Small Villas"
      },
      {
        "label": "Pipe Connection Size",
        "value": "1 inch"
      },
      {
        "label": "Power Rating",
        "value": "400 W (Input 220V AC / Output 8-12V DC)"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic ON/OFF with flow detection & digital timer"
      },
      {
        "label": "Design Lifespan",
        "value": "15-18 Years Design Life"
      }
    ],
    "features": [
      "Comes complete with an industrial bag filter for dual sediment and scaling protection",
      "Resin-Free, Salt-Free & Chemical-Free advanced electrolysis technology",
      "Works with input water TDS up to 1,999 ppm (backwash above 2,000 ppm)",
      "1-Year Unconditional Warranty on cabinet body & electrical components",
      "5-Year Unconditional Warranty on the core electrolytic electrode",
      "Certified to ISO 9001 and ISO 14001 international standards",
      "Constructed from Food-grade SS304 stainless steel",
      "Retains essential healthy calcium and magnesium minerals without adding sodium",
      "Zero water wastage — 100% conditioned water delivered to every tap",
      "Protects luxury bathroom fixtures, geysers, tiles, and concealed plumbing"
    ],
    "applications": [
      "1-2 BHK Flats & Apartments",
      "Independent Villas & Duplexes",
      "Bathing, Showers & Laundry",
      "Geysers & Rooftop Solar Lines"
    ]
  },
  {
    "id": "zoftner-pro-w2",
    "aliases": [
      "zoftnor-pro-w2"
    ],
    "name": "Zoftnor Pro W2",
    "slug": "zoftner-pro-w2",
    "category": "Zoftner Pro",
    "hasBagFilter": true,
    "filterNote": "Includes high-efficiency bag filter",
    "price": 78000,
    "originalPrice": 98000,
    "rating": 5,
    "reviewsCount": 52,
    "popularity": 98,
    "dateAdded": "2024-03-05",
    "image": "/images/products/pro-slides/pro-6.jpg",
    "shortDescription": "High-capacity 2,000 LPH electrolysis conditioning system with Bag Filter for 2-3 BHK homes and independent duplexes.",
    "description": "The Zoftnor Pro W2 delivers 2,000 LPH continuous conditioned water with an extended 600mm Iridium MMO anode and a heavy-duty integrated bag filter. Engineered for high-flow multi-bathroom households, it stops scale build-up while removing rust, silt, and sediment without salt bags or water wastage.",
    "specifications": [
      {
        "label": "Category",
        "value": "Zoftner Pro (Includes Bag Filter)"
      },
      {
        "label": "Bag Filter Included",
        "value": "Yes — Industrial Washable Bag Filter Unit"
      },
      {
        "label": "Flow Capacity",
        "value": "2,000 LPH (Litres Per Hour)"
      },
      {
        "label": "Technology",
        "value": "Advanced Electrolysis (Resin-Free | Salt-Free | Chemical-Free)"
      },
      {
        "label": "Water TDS Compatibility",
        "value": "Works up to 1,999 ppm (Backwash recommended above 2,000 ppm)"
      },
      {
        "label": "Cabinet & Electrical Warranty",
        "value": "1-Year Unconditional Warranty*"
      },
      {
        "label": "Electrode Warranty",
        "value": "5-Year Unconditional Warranty*"
      },
      {
        "label": "Certifications",
        "value": "ISO 9001, ISO 14001"
      },
      {
        "label": "Reactor Material",
        "value": "Food Grade SS304 Reactor with 36 × 600 mm Extended Anode"
      },
      {
        "label": "Recommended Property",
        "value": "2-3 BHK Homes / Duplex Residences"
      },
      {
        "label": "Pipe Connection Size",
        "value": "1 inch"
      },
      {
        "label": "Power Rating",
        "value": "400 W"
      },
      {
        "label": "Automation Grade",
        "value": "Smart Flow Detection & Digital Automation"
      },
      {
        "label": "Design Lifespan",
        "value": "15-18 Years Design Life"
      }
    ],
    "features": [
      "All models come equipped with a high-capacity washable bag filter",
      "Resin-Free | Salt-Free | Chemical-Free operating architecture",
      "Advanced Electrolysis Technology for Healthy, Soft & Scale-Free Living",
      "Compatible with high TDS input water up to 1,999 ppm",
      "1-Year Unconditional Warranty on cabinet body and electrical parts",
      "5-Year Unconditional Warranty on the long-life titanium electrode",
      "ISO 9001 and ISO 14001 certified manufacturing quality",
      "Food grade SS304 stainless steel construction",
      "Cuts plumbing maintenance and extends appliance lifespan significantly",
      "Prevents chalky limescale on shower glass, chrome fittings, and tiles"
    ],
    "applications": [
      "2-3 BHK Apartments & Flats",
      "Independent Villas & Duplexes",
      "Boutique Homestays & Guest Houses",
      "Solar Water Heating Batteries"
    ]
  },
  {
    "id": "zoftner-pro-w3",
    "aliases": [
      "zoftner-pro-max-w2",
      "zoftnor-max-easyfit-w2"
    ],
    "name": "Zoftnor Pro W3",
    "slug": "zoftner-pro-w3",
    "category": "Zoftner Pro",
    "hasBagFilter": true,
    "filterNote": "Includes high-efficiency bag filter",
    "price": 59708,
    "originalPrice": 68000,
    "rating": 5,
    "reviewsCount": 88,
    "popularity": 100,
    "dateAdded": "2024-03-05",
    "image": "/images/products/pro-slides/pro-6.jpg",
    "shortDescription": "Best-selling 2,000 LPH whole-property water softener with Bag Filter for 2-3 BHK homes and independent duplexes.",
    "description": "Bounten's flagship Zoftnor Pro W3 delivers 2,000 Litres Per Hour of scale-free water backed by an industrial-grade bag filter. It provides comprehensive scale prevention for multi-bathroom homes, geysers, washing machines, and luxury shower fittings without requiring salt bags or chemical regenerants.",
    "specifications": [
      {
        "label": "Category",
        "value": "Zoftner Pro (Includes Bag Filter)"
      },
      {
        "label": "Bag Filter Included",
        "value": "Yes — Industrial Washable Bag Filter Unit"
      },
      {
        "label": "Flow Capacity",
        "value": "2,000 LPH (Litres Per Hour)"
      },
      {
        "label": "Technology",
        "value": "Advanced Electrolysis (Resin-Free | Salt-Free | Chemical-Free)"
      },
      {
        "label": "Water TDS Compatibility",
        "value": "Works up to 1,999 ppm (Backwash recommended above 2,000 ppm)"
      },
      {
        "label": "Cabinet & Electrical Warranty",
        "value": "1-Year Unconditional Warranty*"
      },
      {
        "label": "Electrode Warranty",
        "value": "5-Year Unconditional Warranty*"
      },
      {
        "label": "Certifications",
        "value": "ISO 9001, ISO 14001"
      },
      {
        "label": "Reactor Material",
        "value": "Food Grade SS304 with MMO Iridium Coating"
      },
      {
        "label": "Recommended Property",
        "value": "2-3 BHK Homes / Duplex Residences"
      },
      {
        "label": "Pipe Connection Size",
        "value": "1 inch"
      },
      {
        "label": "Power Consumption",
        "value": "15 W"
      },
      {
        "label": "Expected Lifespan",
        "value": "15-18 Years"
      }
    ],
    "features": [
      "Supplied with integrated bag filter to filter turbidity before electrolysis conditioning",
      "Resin-Free, Salt-Free, Chemical-Free — safe for families and gardens",
      "Reliable performance with borewell water TDS up to 1,999 ppm",
      "1-Year Unconditional Warranty on cabinet body & electrical components",
      "5-Year Unconditional Warranty on the electrolytic electrode",
      "ISO 9001 and ISO 14001 certified manufacturing process",
      "Constructed from Food-grade SS304 premium stainless steel",
      "Eliminates hard water hair fall and skin dryness",
      "Stops chalky limescale on sanitary ware and chrome taps",
      "Zero recurring salt purchase costs forever"
    ],
    "applications": [
      "2-3 BHK Apartments & Flats",
      "Duplex Villas & Gated Communities",
      "Everyday Bathing & Showering",
      "Kitchen Appliances & Dishwashers"
    ]
  },
  {
    "id": "zoftner-pro-w4",
    "aliases": [
      "zoftner-pro-max-w3",
      "zoftnor-max-easyfit-w3"
    ],
    "name": "Zoftnor Pro W4",
    "slug": "zoftner-pro-w4",
    "category": "Zoftner Pro",
    "hasBagFilter": true,
    "filterNote": "Includes high-efficiency bag filter",
    "price": 66820,
    "originalPrice": 75000,
    "rating": 4.9,
    "reviewsCount": 47,
    "popularity": 91,
    "dateAdded": "2024-03-12",
    "image": "/images/products/pro-slides/pro-6.jpg",
    "shortDescription": "Robust 3,000 LPH water conditioning system with Bag Filter for large 3-4 BHK luxury villas and joint family homes.",
    "description": "Zoftnor Pro W4 delivers 3,000 LPH of conditioned water with an included bag filter to support large residences with multiple rain showers, high-flow diverters, and solar water heaters. It guarantees clean, scale-free water across all household pipelines with zero salt and zero chemicals.",
    "specifications": [
      {
        "label": "Category",
        "value": "Zoftner Pro (Includes Bag Filter)"
      },
      {
        "label": "Bag Filter Included",
        "value": "Yes — High Flow Washable Bag Filter"
      },
      {
        "label": "Flow Capacity",
        "value": "3,000 LPH (Litres Per Hour)"
      },
      {
        "label": "Technology",
        "value": "Advanced Electrolysis (Resin-Free | Salt-Free | Chemical-Free)"
      },
      {
        "label": "Water TDS Compatibility",
        "value": "Works up to 1,999 ppm (Backwash recommended above 2,000 ppm)"
      },
      {
        "label": "Cabinet & Electrical Warranty",
        "value": "1-Year Unconditional Warranty*"
      },
      {
        "label": "Electrode Warranty",
        "value": "5-Year Unconditional Warranty*"
      },
      {
        "label": "Certifications",
        "value": "ISO 9001, ISO 14001"
      },
      {
        "label": "Reactor Material",
        "value": "Food Grade SS304"
      },
      {
        "label": "Recommended Property",
        "value": "3-4 BHK Luxury Villas / Joint Family Residences"
      },
      {
        "label": "Pipe Connection Size",
        "value": "1.25 inch"
      },
      {
        "label": "Power Consumption",
        "value": "20 W"
      },
      {
        "label": "Expected Lifespan",
        "value": "15-18 Years"
      }
    ],
    "features": [
      "Features an integrated heavy-duty bag filter unit for particle-free soft water",
      "100% Resin-Free | Salt-Free | Chemical-Free electrolytic treatment",
      "Engineered for borewell and municipal TDS levels up to 1,999 ppm",
      "1-Year Unconditional Warranty on the cabinet body & electrical parts",
      "5-Year Unconditional Warranty on the precision electrode",
      "Certified under ISO 9001 and ISO 14001 quality management standards",
      "Food-grade SS304 stainless steel contact chamber",
      "Protects luxury bathroom fixtures and concealed flush valves",
      "Saves up to 25% on water heating electricity by preventing scale on geysers",
      "Full PAN India installation and service support"
    ],
    "applications": [
      "3-4 BHK Villas & Bungalows",
      "Gated Community Residences",
      "Gyms & Wellness Centres",
      "Cafés & Bakeries"
    ]
  },
  {
    "id": "zoftner-pro-w5",
    "aliases": [
      "zoftner-pro-max-w4",
      "zoftnor-max-easyfit-w4"
    ],
    "name": "Zoftnor Pro W5",
    "slug": "zoftner-pro-w5",
    "category": "Zoftner Pro",
    "hasBagFilter": true,
    "filterNote": "Includes high-efficiency bag filter",
    "price": 78969,
    "originalPrice": 89000,
    "rating": 5,
    "reviewsCount": 39,
    "popularity": 88,
    "dateAdded": "2024-03-18",
    "image": "/images/products/pro-slides/pro-6.jpg",
    "shortDescription": "Heavy-duty 4,000 LPH water softener with Bag Filter for grand villas, multi-family homes, and boutique commercial spaces.",
    "description": "The Zoftnor Pro W5 handles 4,000 Litres Per Hour with an industrial bag filtration assembly. It is engineered for large multi-story estates, commercial kitchens, clinics, and boutique hotels requiring uninterrupted high-volume scale protection without salt maintenance.",
    "specifications": [
      {
        "label": "Category",
        "value": "Zoftner Pro (Includes Bag Filter)"
      },
      {
        "label": "Bag Filter Included",
        "value": "Yes — Industrial Capacity Bag Filter Assembly"
      },
      {
        "label": "Flow Capacity",
        "value": "4,000 LPH (Litres Per Hour)"
      },
      {
        "label": "Technology",
        "value": "Advanced Electrolysis (Resin-Free | Salt-Free | Chemical-Free)"
      },
      {
        "label": "Water TDS Compatibility",
        "value": "Works up to 1,999 ppm (Backwash recommended above 2,000 ppm)"
      },
      {
        "label": "Cabinet & Electrical Warranty",
        "value": "1-Year Unconditional Warranty*"
      },
      {
        "label": "Electrode Warranty",
        "value": "5-Year Unconditional Warranty*"
      },
      {
        "label": "Certifications",
        "value": "ISO 9001, ISO 14001"
      },
      {
        "label": "Reactor Material",
        "value": "Food Grade SS304"
      },
      {
        "label": "Recommended Property",
        "value": "Grand Estates, Commercial Kitchens, Clinics"
      },
      {
        "label": "Pipe Connection Size",
        "value": "1.5 inch"
      },
      {
        "label": "Power Consumption",
        "value": "25 W"
      },
      {
        "label": "Expected Lifespan",
        "value": "15-18 Years"
      }
    ],
    "features": [
      "Equipped with high-flow bag filter for effective particulate control",
      "Resin-Free, Salt-Free & Chemical-Free green technology",
      "Operates efficiently on input water TDS up to 1,999 ppm",
      "1-Year Unconditional Warranty on cabinet body & electrical components",
      "5-Year Unconditional Warranty on the core electrode",
      "ISO 9001 & ISO 14001 certified assurance",
      "Food-grade SS304 non-corrosive stainless steel",
      "Eliminates pipe encrustation across extensive plumbing networks",
      "Zero sodium discharged into wastewater, protecting gardens and soil",
      "Reliable low-energy solid-state continuous operation"
    ],
    "applications": [
      "Grand Villas & Mansions",
      "Hotels, Resorts & Guest Houses",
      "Hospitals & Medical Clinics",
      "Offices & Commercial Buildings"
    ]
  },
  {
    "id": "zoftner-pro-w6",
    "aliases": [
      "zoftner-pro-max-w6",
      "zoftnor-max-easyfit-w6"
    ],
    "name": "Zoftnor Pro W6",
    "slug": "zoftner-pro-w6",
    "category": "Zoftner Pro",
    "hasBagFilter": true,
    "filterNote": "Includes high-efficiency bag filter",
    "price": 83855,
    "originalPrice": 95000,
    "rating": 5,
    "reviewsCount": 31,
    "popularity": 89,
    "dateAdded": "2024-03-25",
    "image": "/images/products/pro-slides/pro-6.jpg",
    "shortDescription": "Ultra-capacity 6,000 LPH commercial water softener with Bag Filter for apartment societies, hospitals, and resorts.",
    "description": "The peak model of the Pro series, Zoftnor Pro W6 delivers an ultra-high 6,000 Litres Per Hour flow capacity accompanied by high-volume bag filtration. It conditions water for entire residential towers, hospital facilities, commercial laundry plants, and luxury resorts with zero salt bags and zero backwash wastewater.",
    "specifications": [
      {
        "label": "Category",
        "value": "Zoftner Pro (Includes Bag Filter)"
      },
      {
        "label": "Bag Filter Included",
        "value": "Yes — Industrial Multi-Bag Filter System"
      },
      {
        "label": "Flow Capacity",
        "value": "6,000 LPH (Litres Per Hour)"
      },
      {
        "label": "Technology",
        "value": "Advanced Electrolysis (Resin-Free | Salt-Free | Chemical-Free)"
      },
      {
        "label": "Water TDS Compatibility",
        "value": "Works up to 1,999 ppm (Backwash recommended above 2,000 ppm)"
      },
      {
        "label": "Cabinet & Electrical Warranty",
        "value": "1-Year Unconditional Warranty*"
      },
      {
        "label": "Electrode Warranty",
        "value": "5-Year Unconditional Warranty*"
      },
      {
        "label": "Certifications",
        "value": "ISO 9001, ISO 14001"
      },
      {
        "label": "Reactor Material",
        "value": "Food Grade SS304 with Industrial MMO Titanium Anode"
      },
      {
        "label": "Recommended Property",
        "value": "Apartment Complexes, Hospitals, Hotels, Gyms"
      },
      {
        "label": "Pipe Connection Size",
        "value": "2 inch"
      },
      {
        "label": "Power Consumption",
        "value": "35 W"
      },
      {
        "label": "Expected Lifespan",
        "value": "15-18 Years"
      }
    ],
    "features": [
      "Comes with high-capacity industrial bag filter to capture heavy suspended matter",
      "Resin-Free | Salt-Free | Chemical-Free operation saves tons of salt annually",
      "Handles water TDS up to 1,999 ppm (backwash recommended above 2,000 ppm)",
      "1-Year Unconditional Warranty on cabinet body & electrical parts",
      "5-Year Unconditional Warranty on the heavy-duty electrode",
      "ISO 9001 & ISO 14001 certified manufacturing standard",
      "Constructed from certified Food-grade SS304 alloy",
      "Protects expensive commercial boilers, cooling towers, and laundry machines",
      "Drastically reduces ongoing facility plumbing maintenance",
      "PAN India turnkey installation and certified AMC support"
    ],
    "applications": [
      "Apartments & Gated Communities",
      "Hotels, Resorts & Restaurants",
      "Hospitals & Healthcare Facilities",
      "Gyms, Spas & Wellness Centres"
    ]
  },
  {
    "id": "zoftner-quick-fix-q1",
    "aliases": [
      "zoftner-max-w1",
      "zoftnor-max-w1",
      "zoftner-quick-fix-w1"
    ],
    "name": "Zoftnor Quick Fix - Q1",
    "slug": "zoftner-quick-fix-q1",
    "category": "Zoftner Quick Fix",
    "hasBagFilter": false,
    "filterNote": "Without Bag Filter (Direct Inline Model)",
    "price": 42225,
    "originalPrice": 48000,
    "rating": 4.8,
    "reviewsCount": 35,
    "popularity": 92,
    "dateAdded": "2024-03-02",
    "image": "/images/products/quick-fix/quick-fix-3.jpg",
    "shortDescription": "Streamlined 1,000 LPH inline electrolysis water softener without bag filter for direct plumbing in 1-2 BHK homes.",
    "description": "Zoftnor Quick Fix - Q1 delivers 1,000 LPH of electrolytic hard water conditioning in a streamlined, compact inline design without a bag filter. Ideal for properties where pre-filtration is already installed or water has low suspended silt, it neutralizes limescale bonding directly on inlet pipes with zero salt and zero chemicals.",
    "specifications": [
      {
        "label": "Category",
        "value": "Zoftner Quick Fix (Without Bag Filter)"
      },
      {
        "label": "Bag Filter Included",
        "value": "No (Direct Inline Installation)"
      },
      {
        "label": "Flow Capacity",
        "value": "1,000 LPH (Litres Per Hour)"
      },
      {
        "label": "Technology",
        "value": "Advanced Electrolysis (Resin-Free | Salt-Free | Chemical-Free)"
      },
      {
        "label": "Water TDS Compatibility",
        "value": "Works up to 1,999 ppm (Backwash recommended above 2,000 ppm)"
      },
      {
        "label": "Cabinet & Electrical Warranty",
        "value": "1-Year Unconditional Warranty*"
      },
      {
        "label": "Electrode Warranty",
        "value": "5-Year Unconditional Warranty*"
      },
      {
        "label": "Certifications",
        "value": "ISO 9001, ISO 14001"
      },
      {
        "label": "Reactor Material",
        "value": "Food Grade SS304"
      },
      {
        "label": "Recommended Property",
        "value": "1-2 BHK Homes / Direct Inlet Lines"
      },
      {
        "label": "Pipe Connection Size",
        "value": "1 inch"
      },
      {
        "label": "Power Consumption",
        "value": "10-15 W"
      },
      {
        "label": "Expected Lifespan",
        "value": "15-18 Years"
      }
    ],
    "features": [
      "Streamlined design without bag filter \u2014 fast and simple inline plumbing fitment",
      "Resin-Free | Salt-Free | Chemical-Free electrolysis water treatment",
      "TDS input tolerance up to 1,999 ppm (backwash recommended above 2,000 ppm)",
      "1-Year Unconditional Warranty on cabinet body & electrical components",
      "5-Year Unconditional Warranty on the reactor electrode",
      "Manufactured under ISO 9001 & ISO 14001 certified quality controls",
      "Food grade SS304 stainless steel reactor construction",
      "Eliminates limescale deposits in plumbing, taps, and geyser heating coils",
      "Zero salt purchases, zero wastewater discharge, fit-and-forget convenience"
    ],
    "applications": [
      "1-2 BHK Flats & Apartments",
      "Individual Plumbing Inlets",
      "Bathing & Shower Comfort",
      "Geysers & Water Heaters"
    ]
  },
  {
    "id": "zoftner-quick-fix-q2",
    "aliases": [
      "zoftner-max-w2",
      "zoftnor-max-w2",
      "zoftner-quick-fix-w2"
    ],
    "name": "Zoftnor Quick Fix - Q2",
    "slug": "zoftner-quick-fix-q2",
    "category": "Zoftner Quick Fix",
    "hasBagFilter": false,
    "filterNote": "Without Bag Filter (Direct Inline Model)",
    "price": 47855,
    "originalPrice": 55000,
    "rating": 4.9,
    "reviewsCount": 41,
    "popularity": 94,
    "dateAdded": "2024-03-08",
    "image": "/images/products/quick-fix/quick-fix-3.jpg",
    "shortDescription": "High-efficiency 2,000 LPH inline water softener without bag filter for 2-3 BHK homes and independent duplexes.",
    "description": "The Zoftnor Quick Fix - Q2 offers 2,000 LPH capacity in a space-saving configuration without a bag filter. Designed for direct overhead tank outlet or inlet line connection, it protects bathrooms, kitchens, and water heaters from scale build-up while keeping natural minerals intact.",
    "specifications": [
      {
        "label": "Category",
        "value": "Zoftner Quick Fix (Without Bag Filter)"
      },
      {
        "label": "Bag Filter Included",
        "value": "No (Direct Inline Configuration)"
      },
      {
        "label": "Flow Capacity",
        "value": "2,000 LPH (Litres Per Hour)"
      },
      {
        "label": "Technology",
        "value": "Advanced Electrolysis (Resin-Free | Salt-Free | Chemical-Free)"
      },
      {
        "label": "Water TDS Compatibility",
        "value": "Works up to 1,999 ppm (Backwash recommended above 2,000 ppm)"
      },
      {
        "label": "Cabinet & Electrical Warranty",
        "value": "1-Year Unconditional Warranty*"
      },
      {
        "label": "Electrode Warranty",
        "value": "5-Year Unconditional Warranty*"
      },
      {
        "label": "Certifications",
        "value": "ISO 9001, ISO 14001"
      },
      {
        "label": "Reactor Material",
        "value": "Food Grade SS304"
      },
      {
        "label": "Recommended Property",
        "value": "2-3 BHK Apartments & Duplex Homes"
      },
      {
        "label": "Pipe Connection Size",
        "value": "1 inch"
      },
      {
        "label": "Power Consumption",
        "value": "15 W"
      },
      {
        "label": "Expected Lifespan",
        "value": "15-18 Years"
      }
    ],
    "features": [
      "All models come without bag filter for rapid, direct inline pipe connection",
      "Resin-Free, Salt-Free & Chemical-Free electrolysis treatment",
      "Works with input water TDS up to 1,999 ppm",
      "1-Year Unconditional Warranty on cabinet body & electrical parts",
      "5-Year Unconditional Warranty on the electrolytic electrode",
      "ISO 9001 and ISO 14001 certified engineering standards",
      "Constructed from Food grade SS304 alloy",
      "Protects luxury bathroom fittings, geysers, and concealed flush cisterns",
      "Zero ongoing maintenance \u2014 no salt refilling or filter replacements needed"
    ],
    "applications": [
      "2-3 BHK Apartments & Villas",
      "Everyday Showers & Bathing",
      "Laundry & Washing Machines",
      "Plumbing & Pipelines"
    ]
  },
  {
    "id": "zoftner-quick-fix-q3",
    "aliases": [
      "zoftner-max-w3",
      "zoftnor-max-w3",
      "zoftner-quick-fix-w3"
    ],
    "name": "Zoftnor Quick Fix - Q3",
    "slug": "zoftner-quick-fix-q3",
    "category": "Zoftner Quick Fix",
    "hasBagFilter": false,
    "filterNote": "Without Bag Filter (Direct Inline Model)",
    "price": 53485,
    "originalPrice": 62000,
    "rating": 4.9,
    "reviewsCount": 38,
    "popularity": 90,
    "dateAdded": "2024-03-15",
    "image": "/images/products/quick-fix/quick-fix-3.jpg",
    "shortDescription": "Robust 3,000 LPH inline water softener without bag filter for villas, joint family houses, and commercial kitchens.",
    "description": "Zoftnor Quick Fix - Q3 delivers 3,000 LPH flow capacity without a bag filter assembly, making it the perfect scale prevention solution for large villas and commercial facilities with existing pre-treatment lines. Eliminates hard water scaling using high-efficiency electrolysis without chemical consumables.",
    "specifications": [
      {
        "label": "Category",
        "value": "Zoftner Quick Fix (Without Bag Filter)"
      },
      {
        "label": "Bag Filter Included",
        "value": "No (Direct Inline Installation)"
      },
      {
        "label": "Flow Capacity",
        "value": "3,000 LPH (Litres Per Hour)"
      },
      {
        "label": "Technology",
        "value": "Advanced Electrolysis (Resin-Free | Salt-Free | Chemical-Free)"
      },
      {
        "label": "Water TDS Compatibility",
        "value": "Works up to 1,999 ppm (Backwash recommended above 2,000 ppm)"
      },
      {
        "label": "Cabinet & Electrical Warranty",
        "value": "1-Year Unconditional Warranty*"
      },
      {
        "label": "Electrode Warranty",
        "value": "5-Year Unconditional Warranty*"
      },
      {
        "label": "Certifications",
        "value": "ISO 9001, ISO 14001"
      },
      {
        "label": "Reactor Material",
        "value": "Food Grade SS304"
      },
      {
        "label": "Recommended Property",
        "value": "3-4 BHK Villas, Restaurants, Caf\u00e9s"
      },
      {
        "label": "Pipe Connection Size",
        "value": "1.25 inch"
      },
      {
        "label": "Power Consumption",
        "value": "20 W"
      },
      {
        "label": "Expected Lifespan",
        "value": "15-18 Years"
      }
    ],
    "features": [
      "Supplied without bag filter for fast inline fitment into existing water setups",
      "Resin-Free, Salt-Free & Chemical-Free technology",
      "Operates seamlessly with input water TDS up to 1,999 ppm",
      "1-Year Unconditional Warranty on the cabinet body & electrical components",
      "5-Year Unconditional Warranty on the electrode",
      "ISO 9001 and ISO 14001 certified manufacturing quality",
      "Food grade SS304 stainless steel construction",
      "Prevents scaling across multiple bathrooms, geysers, and commercial kitchens"
    ],
    "applications": [
      "Villas & Independent Houses",
      "Restaurants & Caf\u00e9s",
      "Hotels & Guest Houses",
      "Gyms & Wellness Centres"
    ]
  },
  {
    "id": "zoftner-quick-fix-q4",
    "aliases": [
      "zoftner-max-w4",
      "zoftnor-max-w4"
    ],
    "name": "Zoftnor Quick Fix - Q4",
    "slug": "zoftner-quick-fix-q4",
    "category": "Zoftner Quick Fix",
    "hasBagFilter": false,
    "filterNote": "Without Bag Filter (Direct Inline Model)",
    "price": 58227,
    "originalPrice": 68000,
    "rating": 4.9,
    "reviewsCount": 29,
    "popularity": 88,
    "dateAdded": "2024-03-20",
    "image": "/images/products/quick-fix/quick-fix-3.jpg",
    "shortDescription": "Heavy-duty 4,000 LPH inline water conditioner without bag filter for luxury villas and boutique commercial spaces.",
    "description": "Zoftnor Quick Fix - Q4 provides powerful 4,000 LPH flow treatment in a direct inline configuration. Designed for large estates, multi-bathroom residences, and commercial kitchens with pre-existing sediment filters.",
    "specifications": [
      {
        "label": "Category",
        "value": "Zoftner Quick Fix (Without Bag Filter)"
      },
      {
        "label": "Bag Filter Included",
        "value": "No (Direct Inline Installation)"
      },
      {
        "label": "Flow Capacity",
        "value": "4,000 LPH (Litres Per Hour)"
      },
      {
        "label": "Technology",
        "value": "Advanced Electrolysis (Resin-Free | Salt-Free | Chemical-Free)"
      },
      {
        "label": "Water TDS Compatibility",
        "value": "Works up to 1,999 ppm"
      },
      {
        "label": "Cabinet & Electrical Warranty",
        "value": "1-Year Unconditional Warranty*"
      },
      {
        "label": "Electrode Warranty",
        "value": "5-Year Unconditional Warranty*"
      },
      {
        "label": "Certifications",
        "value": "ISO 9001, ISO 14001"
      },
      {
        "label": "Reactor Material",
        "value": "Food Grade SS304"
      },
      {
        "label": "Recommended Property",
        "value": "Grand Villas & Boutique Spaces"
      },
      {
        "label": "Pipe Connection Size",
        "value": "1.5 inch"
      },
      {
        "label": "Power Consumption",
        "value": "25 W"
      },
      {
        "label": "Expected Lifespan",
        "value": "15-18 Years"
      }
    ],
    "features": [
      "High flow 4,000 LPH inline capacity",
      "Resin-Free, Salt-Free & Chemical-Free electrolytic treatment",
      "Zero water wastage and zero salt replenishment costs",
      "1-Year Cabinet and 5-Year Electrode Unconditional Warranty"
    ],
    "applications": [
      "Grand Villas & Estates",
      "Small Hotels & Resorts",
      "Commercial Kitchens"
    ]
  },
  {
    "id": "zoftner-quick-fix-q5",
    "aliases": [
      "zoftner-max-w6",
      "zoftnor-max-w6"
    ],
    "name": "Zoftnor Quick Fix - Q5",
    "slug": "zoftner-quick-fix-q5",
    "category": "Zoftner Quick Fix",
    "hasBagFilter": false,
    "filterNote": "Without Bag Filter (Direct Inline Model)",
    "price": 72745,
    "originalPrice": 85000,
    "rating": 5.0,
    "reviewsCount": 26,
    "popularity": 87,
    "dateAdded": "2024-03-24",
    "image": "/images/products/quick-fix/quick-fix-3.jpg",
    "shortDescription": "Ultra-capacity 6,000 LPH commercial inline water softener without bag filter for societies, clinics, and resorts.",
    "description": "Zoftnor Quick Fix - Q5 delivers 6,000 Litres Per Hour scale conditioning for apartment blocks, hospitals, and resorts, connecting directly into main water lines.",
    "specifications": [
      {
        "label": "Category",
        "value": "Zoftner Quick Fix (Without Bag Filter)"
      },
      {
        "label": "Bag Filter Included",
        "value": "No (Direct Inline Installation)"
      },
      {
        "label": "Flow Capacity",
        "value": "6,000 LPH (Litres Per Hour)"
      },
      {
        "label": "Technology",
        "value": "Advanced Electrolysis (Resin-Free | Salt-Free | Chemical-Free)"
      },
      {
        "label": "Water TDS Compatibility",
        "value": "Works up to 1,999 ppm"
      },
      {
        "label": "Cabinet & Electrical Warranty",
        "value": "1-Year Unconditional Warranty*"
      },
      {
        "label": "Electrode Warranty",
        "value": "5-Year Unconditional Warranty*"
      },
      {
        "label": "Certifications",
        "value": "ISO 9001, ISO 14001"
      },
      {
        "label": "Reactor Material",
        "value": "Food Grade SS304"
      },
      {
        "label": "Recommended Property",
        "value": "Apartment Societies & Resorts"
      },
      {
        "label": "Pipe Connection Size",
        "value": "2 inch"
      },
      {
        "label": "Power Consumption",
        "value": "35 W"
      },
      {
        "label": "Expected Lifespan",
        "value": "15-18 Years"
      }
    ],
    "features": [
      "Commercial-grade 6,000 LPH inline scale protection",
      "Resin-Free, Salt-Free & Chemical-Free operation",
      "1-Year Unit and 5-Year Electrode Unconditional Warranty"
    ],
    "applications": [
      "Apartment Buildings",
      "Hospitals & Clinics",
      "Commercial Laundries"
    ]
  },
  {
    "id": "zoftner-quick-fix-q6",
    "aliases": [
      "zoftner-max-w8",
      "zoftnor-max-w8"
    ],
    "name": "Zoftnor Quick Fix - Q6",
    "slug": "zoftner-quick-fix-q6",
    "category": "Zoftner Quick Fix",
    "hasBagFilter": false,
    "filterNote": "Industrial High-Flow Electrolysis Column",
    "price": 193051,
    "originalPrice": 218000,
    "rating": 5.0,
    "reviewsCount": 21,
    "popularity": 86,
    "dateAdded": "2024-03-28",
    "image": "/images/products/quick-fix/quick-fix-3.jpg",
    "shortDescription": "High-volume 8,000 LPH industrial electrolytic water softening column for commercial complexes and apartment blocks.",
    "description": "Zoftnor Quick Fix - Q6 is a high-volume 8,000 LPH industrial stainless steel electrolytic reactor column designed for heavy commercial facilities, gated complexes, and production lines.",
    "specifications": [
      {
        "label": "Category",
        "value": "Zoftner Industrial Column"
      },
      {
        "label": "Bag Filter Included",
        "value": "No (Direct Industrial Flange Inline)"
      },
      {
        "label": "Flow Capacity",
        "value": "8,000 LPH (Litres Per Hour)"
      },
      {
        "label": "Technology",
        "value": "High-Capacity Electrolysis (Resin-Free | Salt-Free)"
      },
      {
        "label": "Water TDS Compatibility",
        "value": "Works up to 1,999 ppm"
      },
      {
        "label": "Cabinet & Electrical Warranty",
        "value": "1-Year Unconditional Warranty*"
      },
      {
        "label": "Electrode Warranty",
        "value": "5-Year Unconditional Warranty*"
      },
      {
        "label": "Certifications",
        "value": "ISO 9001, ISO 14001"
      },
      {
        "label": "Reactor Material",
        "value": "Industrial Grade SS304/SS316"
      },
      {
        "label": "Recommended Property",
        "value": "Gated Communities & Industrial Plants"
      },
      {
        "label": "Pipe Connection Size",
        "value": "2.5 inch Flanged"
      },
      {
        "label": "Power Consumption",
        "value": "50 W"
      },
      {
        "label": "Expected Lifespan",
        "value": "18-20 Years"
      }
    ],
    "features": [
      "Industrial 8,000 LPH continuous duty rating",
      "Heavy-duty flanged stainless steel reactor column",
      "Zero salt bags, zero wastewater, fit-and-forget reliability"
    ],
    "applications": [
      "Gated Communities & Townships",
      "Manufacturing Facilities",
      "Large Luxury Resorts"
    ]
  }
];
