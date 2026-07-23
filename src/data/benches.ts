/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BenchLocation, BenchComponent, FAQItem } from '../types';

export const BENCH_LOCATIONS: BenchLocation[] = [
  {
    id: 'rajajinagar-1',
    name: 'SuryaAstra Bench Alpha',
    locality: 'Rajajinagar',
    metroStation: 'Rajajinagar Metro Station',
    address: 'Outside Gate B, Rajajinagar Metro Station, Dr. Rajkumar Road',
    distance: 0.1,
    availablePorts: 4,
    totalPorts: 6,
    batteryStatus: 92,
    solarChargingStatus: 'Optimal',
    solarOutputWatts: 240,
    walkingTime: 1,
    coordinates: { x: 30, y: 35 },
    latLng: { lat: 12.9982, lng: 77.5530 },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rajajinagar+Metro+Station+Bengaluru'
  },
  {
    id: 'malleswaram-1',
    name: 'SuryaAstra Bench Beta',
    locality: 'Malleswaram',
    metroStation: 'Malleswaram Metro Station',
    address: 'Public Park near Malleswaram Metro Station, 15th Cross Rd',
    distance: 0.25,
    availablePorts: 3,
    totalPorts: 6,
    batteryStatus: 88,
    solarChargingStatus: 'Optimal',
    solarOutputWatts: 220,
    walkingTime: 3,
    coordinates: { x: 38, y: 28 },
    latLng: { lat: 12.9915, lng: 77.5712 },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Malleswaram+Metro+Station+Bengaluru'
  },
  {
    id: 'cubbon-1',
    name: 'Cubbon Park Eco-Hub 1',
    locality: 'Cubbon Park',
    metroStation: 'Cubbon Park Metro Station',
    address: 'Near Bandstand, Cubbon Park, Kasturba Road',
    distance: 0.4,
    availablePorts: 5,
    totalPorts: 8,
    batteryStatus: 97,
    solarChargingStatus: 'Optimal',
    solarOutputWatts: 310,
    walkingTime: 5,
    coordinates: { x: 55, y: 52 },
    latLng: { lat: 12.9763, lng: 77.5929 },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cubbon+Park+Bandstand+Bengaluru'
  },
  {
    id: 'lalbagh-1',
    name: 'Lalbagh Botanical Gazebo',
    locality: 'Jayanagar',
    metroStation: 'Lalbagh Metro Station',
    address: 'Near Glass House, Lalbagh Botanical Garden',
    distance: 0.6,
    availablePorts: 2,
    totalPorts: 6,
    batteryStatus: 78,
    solarChargingStatus: 'Moderate',
    solarOutputWatts: 140,
    walkingTime: 8,
    coordinates: { x: 52, y: 68 },
    latLng: { lat: 12.9507, lng: 77.5848 },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lalbagh+Botanical+Garden+Bengaluru'
  },
  {
    id: 'freedom-park-1',
    name: 'Freedom Park Eco-Bench',
    locality: 'Majestic',
    metroStation: 'Sir M. Visvesvaraya Station',
    address: 'Main Promenade, Freedom Park, Gandhinagar',
    distance: 0.5,
    availablePorts: 4,
    totalPorts: 6,
    batteryStatus: 85,
    solarChargingStatus: 'Optimal',
    solarOutputWatts: 210,
    walkingTime: 6,
    coordinates: { x: 45, y: 46 },
    latLng: { lat: 12.9788, lng: 77.5802 },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Freedom+Park+Bengaluru'
  },
  {
    id: 'sadashivanagar-1',
    name: 'Sadashivanagar Park Bench',
    locality: 'Sadashivanagar',
    metroStation: 'Malleswaram Metro Station',
    address: 'Sadashivanagar Canopy Park, 10th Main Road',
    distance: 1.1,
    availablePorts: 6,
    totalPorts: 6,
    batteryStatus: 100,
    solarChargingStatus: 'Optimal',
    solarOutputWatts: 290,
    walkingTime: 12,
    coordinates: { x: 42, y: 15 },
    latLng: { lat: 13.0068, lng: 77.5813 },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sadashivanagar+Park+Bengaluru'
  },
  {
    id: 'orion-1',
    name: 'Orion Plaza Station',
    locality: 'Yeshwanthpur',
    metroStation: 'Sandal Soap Factory Metro Station',
    address: 'Orion Mall Bus Stop, Dr. Rajkumar Road',
    distance: 0.15,
    availablePorts: 3,
    totalPorts: 8,
    batteryStatus: 81,
    solarChargingStatus: 'Optimal',
    solarOutputWatts: 250,
    walkingTime: 2,
    coordinates: { x: 25, y: 20 },
    latLng: { lat: 13.0112, lng: 77.5550 },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Orion+Mall+Bengaluru'
  },
  {
    id: 'majestic-1',
    name: 'Kempegowda Terminus Charger',
    locality: 'Majestic',
    metroStation: 'Nadaprabhu Kempegowda Station',
    address: 'Platform 3 Passenger Lounge, BMTC Majestic Bus Stand',
    distance: 0.1,
    availablePorts: 1,
    totalPorts: 10,
    batteryStatus: 64,
    solarChargingStatus: 'Moderate',
    solarOutputWatts: 120,
    walkingTime: 2,
    coordinates: { x: 40, y: 48 },
    latLng: { lat: 12.9767, lng: 77.5713 },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Majestic+Bus+Stand+Bengaluru'
  },
  {
    id: 'railway-station-1',
    name: 'KSR Bengaluru Station Bench',
    locality: 'Majestic',
    metroStation: 'KSR Bengaluru Metro Station',
    address: 'Main Entrance Lounge, Bengaluru City Railway Station',
    distance: 0.2,
    availablePorts: 4,
    totalPorts: 8,
    batteryStatus: 72,
    solarChargingStatus: 'Optimal',
    solarOutputWatts: 260,
    walkingTime: 3,
    coordinates: { x: 36, y: 52 },
    latLng: { lat: 12.9781, lng: 77.5697 },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=KSR+Bengaluru+Railway+Station'
  },
  {
    id: 'palace-1',
    name: 'Bangalore Palace Gateway',
    locality: 'Sadashivanagar',
    metroStation: 'Cantonment Railway Station',
    address: 'Main Entrance Ticket Counter, Bangalore Palace',
    distance: 0.9,
    availablePorts: 5,
    totalPorts: 6,
    batteryStatus: 95,
    solarChargingStatus: 'Optimal',
    solarOutputWatts: 280,
    walkingTime: 11,
    coordinates: { x: 48, y: 25 },
    latLng: { lat: 13.0035, lng: 77.5891 },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bangalore+Palace+Entrance'
  },
  // Additional Localities for autocomplete coverage
  {
    id: 'indiranagar-1',
    name: 'Indiranagar 100ft Road Bench',
    locality: 'Indiranagar',
    metroStation: 'Indiranagar Metro Station',
    address: 'Corner of 100 Feet Road and 12th Main Road, Indiranagar',
    distance: 0.3,
    availablePorts: 4,
    totalPorts: 6,
    batteryStatus: 89,
    solarChargingStatus: 'Optimal',
    solarOutputWatts: 230,
    walkingTime: 4,
    coordinates: { x: 75, y: 45 },
    latLng: { lat: 12.9784, lng: 77.6408 },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Indiranagar+Metro+Station+Bengaluru'
  },
  {
    id: 'whitefield-1',
    name: 'ITPL Tech Park Gazebo',
    locality: 'Whitefield',
    metroStation: 'Pattandur Agrahara Metro Station',
    address: 'Main Pedestrian Plaza, ITPL, Whitefield',
    distance: 0.2,
    availablePorts: 6,
    totalPorts: 8,
    batteryStatus: 94,
    solarChargingStatus: 'Optimal',
    solarOutputWatts: 320,
    walkingTime: 3,
    coordinates: { x: 92, y: 40 },
    latLng: { lat: 12.9863, lng: 77.7346 },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=ITPL+Whitefield+Bengaluru'
  },
  {
    id: 'electronic-city-1',
    name: 'E-City Wipro Gate Bench',
    locality: 'Electronic City',
    metroStation: 'Electronic City Phase 1 Metro',
    address: 'Outside Wipro Campus Gate 3, Phase 1',
    distance: 0.4,
    availablePorts: 2,
    totalPorts: 6,
    batteryStatus: 70,
    solarChargingStatus: 'Moderate',
    solarOutputWatts: 150,
    walkingTime: 5,
    coordinates: { x: 85, y: 85 },
    latLng: { lat: 12.8452, lng: 77.6602 },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Electronic+City+Bengaluru'
  },
  {
    id: 'vijayanagar-1',
    name: 'Vijayanagar Library Park',
    locality: 'Vijayanagar',
    metroStation: 'Vijayanagar Metro Station',
    address: 'Public Library Park Entrance, Club Road',
    distance: 0.35,
    availablePorts: 3,
    totalPorts: 6,
    batteryStatus: 87,
    solarChargingStatus: 'Optimal',
    solarOutputWatts: 240,
    walkingTime: 5,
    coordinates: { x: 18, y: 55 },
    latLng: { lat: 12.9712, lng: 77.5369 },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Vijayanagar+Metro+Station+Bengaluru'
  },
  {
    id: 'banashankari-1',
    name: 'Banashankari BDA Complex',
    locality: 'Banashankari',
    metroStation: 'Banashankari Metro Station',
    address: 'Entrance Plaza, Banashankari BDA Complex',
    distance: 0.2,
    availablePorts: 4,
    totalPorts: 8,
    batteryStatus: 83,
    solarChargingStatus: 'Optimal',
    solarOutputWatts: 220,
    walkingTime: 3,
    coordinates: { x: 28, y: 75 },
    latLng: { lat: 12.9254, lng: 77.5738 },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Banashankari+Metro+Station+Bengaluru'
  },
  {
    id: 'jpnagar-1',
    name: 'JP Nagar Mini Forest Hub',
    locality: 'JP Nagar',
    metroStation: 'JP Nagar Metro Station',
    address: 'Outside Mini Forest Park, 3rd Phase, JP Nagar',
    distance: 0.5,
    availablePorts: 5,
    totalPorts: 6,
    batteryStatus: 96,
    solarChargingStatus: 'Optimal',
    solarOutputWatts: 270,
    walkingTime: 7,
    coordinates: { x: 42, y: 82 },
    latLng: { lat: 12.9081, lng: 77.5903 },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=JP+Nagar+Metro+Station+Bengaluru'
  },
  {
    id: 'hebbal-1',
    name: 'Hebbal Lake Park Walkway',
    locality: 'Hebbal',
    metroStation: 'Hebbal Railway Station',
    address: 'Jogging Track Entrance, Hebbal Lake Park',
    distance: 0.8,
    availablePorts: 4,
    totalPorts: 6,
    batteryStatus: 91,
    solarChargingStatus: 'Optimal',
    solarOutputWatts: 300,
    walkingTime: 10,
    coordinates: { x: 50, y: 10 },
    latLng: { lat: 13.0382, lng: 77.5919 },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hebbal+Lake+Park+Bengaluru'
  },
  {
    id: 'krpuram-1',
    name: 'KR Puram Hanging Bridge Hub',
    locality: 'KR Puram',
    metroStation: 'Krishnarajapuram Metro Station',
    address: 'Near BMTC Passenger Shelter, KR Puram Railway Station side',
    distance: 0.3,
    availablePorts: 3,
    totalPorts: 8,
    batteryStatus: 79,
    solarChargingStatus: 'Optimal',
    solarOutputWatts: 230,
    walkingTime: 4,
    coordinates: { x: 88, y: 25 },
    latLng: { lat: 13.0012, lng: 77.6773 },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Krishnarajapuram+Railway+Station'
  }
];

export const BENCH_COMPONENTS: BenchComponent[] = [
  {
    id: 'solar-panel',
    name: 'Solar Panel Canopy',
    purpose: 'Converts ambient sunlight into clean electricity for device charging and system operation.',
    workingPrinciple: 'Photovoltaic (PV) cells absorb sunlight photons, exciting electrons to create a direct current (DC) electric field via the photoelectric effect.',
    powerRating: '320W peak power (Mono-crystalline silicon cells)',
    voltageRating: '18.5V DC optimal output',
    advantages: [
      'High conversion efficiency (up to 22.8%)',
      'Anti-reflective, self-cleaning hydrophobic tempered glass',
      'Curved aesthetic structure that prevents leaves and debris accumulation'
    ],
    maintenance: 'Monthly wiping with mild water; automatic seasonal tilt optimization.',
    lifetime: '25 Years (guaranteed >85% initial efficiency)',
    x: 50,
    y: 10,
    category: 'energy'
  },
  {
    id: 'rechargeable-battery',
    name: 'Rechargeable Battery Bank',
    purpose: 'Stores surplus energy generated during peak sunlight to provide reliable 24/7 charging.',
    workingPrinciple: 'Lithium Iron Phosphate (LiFePO4) chemistry stores energy through reversible insertion of lithium ions into carbon-based anodes.',
    powerRating: '1.2 kWh capacity (100Ah)',
    voltageRating: '12.8V nominal voltage',
    advantages: [
      'Extremely high thermal stability and active cooling',
      'Environmentally benign with zero toxic heavy metals',
      'Supports high-frequency discharge cycles'
    ],
    maintenance: 'Annual BMS diagnostic, solid-state terminal insulation check.',
    lifetime: '8-10 Years (over 4000 full charge-discharge cycles)',
    x: 20,
    y: 80,
    category: 'energy'
  },
  {
    id: 'pwm-charge-controller',
    name: 'PWM Charge Controller',
    purpose: 'Safely regulates the solar power flowing into the battery to prevent overcharging.',
    workingPrinciple: 'Uses pulse width modulation (PWM) to step down solar canopy voltage, modulating battery terminal pulse duration based on current state of charge.',
    powerRating: '30A handling capacity',
    voltageRating: '12V / 24V auto-detection',
    advantages: [
      '98% power regulation efficiency',
      'Advanced reverse polarity and over-voltage protection circuits',
      'Integrated temperature sensor to adjust charging profiles'
    ],
    maintenance: 'Semiannual heatsink dusting and terminal torque check.',
    lifetime: '10-12 Years',
    x: 25,
    y: 65,
    category: 'electrical'
  },
  {
    id: 'voltage-regulator',
    name: 'Step-Down Voltage Regulator',
    purpose: 'Stabilizes output voltage to exactly 5V DC and 9V DC for safe, steady mobile device charging.',
    workingPrinciple: 'High-frequency buck-boost converter steps down fluctuating battery voltage with ultra-fast feedback loop control.',
    powerRating: '65W output power',
    voltageRating: 'Input: 10-18V DC; Output: 5V/9V/12V DC',
    advantages: [
      'Constant voltage stabilization (±0.5% tolerance)',
      'Low electromagnetic interference (EMI)',
      'High thermal efficiency with auto-thermal throttling'
    ],
    maintenance: 'Maintenance-free, fully encapsulated solid-state module.',
    lifetime: '15 Years',
    x: 75,
    y: 65,
    category: 'electrical'
  },
  {
    id: 'usb-charging-module',
    name: 'Fast-Charging USB Module',
    purpose: 'Delivers accessible, safe, and lightning-fast charging to public mobile devices.',
    workingPrinciple: 'Features integrated Power Delivery (PD 3.0) and Quick Charge (QC 4.0) controllers to auto-negotiate power with connected smartphones.',
    powerRating: 'Supports up to 45W per port (Dual Type-C and Quad USB-A ports)',
    voltageRating: '5V @ 3A, 9V @ 2A, 12V @ 1.5A dynamic negotiating',
    advantages: [
      'Compatible with all modern iOS and Android smartphones',
      'Over-current, thermal protection, and physical short-circuit reset',
      'IP66 weather-resistant port dust covers'
    ],
    maintenance: 'Replace physical port assemblies if debris blocks contacts (typically 2-3 years in heavy public areas).',
    lifetime: '5 Years (estimated 50,000 insertion cycles)',
    x: 80,
    y: 75,
    category: 'electrical'
  },
  {
    id: 'electrical-wiring',
    name: 'Shielded Electrical Wiring',
    purpose: 'Transfers electricity safely and efficiently throughout the steel chassis.',
    workingPrinciple: 'High-grade copper conductors insulated in silicone and double-shielded with tinned copper braid to eliminate signal noise and resist heat.',
    powerRating: '12 AWG heavy-duty conductors',
    voltageRating: 'Rated up to 600V AC/DC insulation',
    advantages: [
      'Zero decay copper core prevents voltage drop over length',
      'Double fire-retardant outer sleeve resists physical tampering',
      'High flexibility for curved architectural channel routing'
    ],
    maintenance: 'Visual inspection of terminal routing joints during standard annual audit.',
    lifetime: '30 Years',
    x: 48,
    y: 42,
    category: 'electrical'
  },
  {
    id: 'steel-frame',
    name: 'Curved Structural Steel Frame',
    purpose: 'Provides the robust structural strength needed for long-lasting, heavy public utility.',
    workingPrinciple: 'Constructed from hot-rolled marine-grade 316 structural stainless steel, bent into a sleek aerodynamic, load-bearing cantilever arch.',
    powerRating: 'Supports structural loads up to 650 kg',
    voltageRating: 'Mechanically grounded structure (0V reference)',
    advantages: [
      'Extreme corrosion resistance (salt-fog and industrial pollutants)',
      'Anti-vandalism structural design (seamless, tamper-proof security bolts)',
      'Modern, highly polished architectural visual profile'
    ],
    maintenance: 'Biannual power-wash; anti-graffiti protective coat refreshing.',
    lifetime: '50+ Years',
    x: 35,
    y: 35,
    category: 'structural'
  },
  {
    id: 'wooden-bench',
    name: 'Natural Premium Wooden Seating',
    purpose: 'Offers high-comfort, aesthetically natural seating for up to four adults in public spaces.',
    workingPrinciple: 'Fashioned from sustainably sourced, kiln-dried Indian Teak / Accoya wood slats arranged with spacing to allow ventilation and rapid water drainage.',
    powerRating: 'Seating capacity: 4 adults (Static rating 450 kg)',
    voltageRating: 'Non-conductive natural organic material',
    advantages: [
      'Low thermal conductivity: remains cool under intense summer sun',
      'Termite-proof, fungal-resistant natural wood oils',
      'Aesthetically matches park gardens and modern metro architecture'
    ],
    maintenance: 'Annual natural teak oil seal application to preserve warm coloration.',
    lifetime: '15-20 Years outdoors',
    x: 52,
    y: 80,
    category: 'structural'
  },
  {
    id: 'weatherproof-housing',
    name: 'Weatherproof Electronics Vault',
    purpose: 'Seals the sensitive controller, batteries, and regulators from moisture, heat, and vandalism.',
    workingPrinciple: 'IP67 dust- and water-tight pressure-sealed enclosure fitted with an integrated dual-chamber breathable Gore vent to equalize pressure without letting in moisture.',
    powerRating: 'Tested under simulated torrential monsoon rainfall (100L/min)',
    voltageRating: 'Dielectric insulation rating: >500 Mega-ohms',
    advantages: [
      'Sealed against dirt, heavy monsoonal rain, insects, and micro-dust',
      'Dual secure-key physical locks prevent unauthorized opening',
      'Reflective thermal-shield finish maintains cool internal temperatures'
    ],
    maintenance: 'Verify gasket compression and ventilation port clearance every two years.',
    lifetime: '25 Years',
    x: 15,
    y: 65,
    category: 'structural'
  },
  {
    id: 'smart-vending-node',
    name: 'Solar-Powered Smart Vending Node',
    purpose: 'Provides cold beverages, healthy snacks, and emergency power bank rentals to park visitors using surplus stored solar energy.',
    workingPrinciple: 'Operates on a high-efficiency DC inverter powered directly from the bench\'s master LiFePO4 battery bank, optimizing cooling power based on solar availability.',
    powerRating: '180W average cooling draw (variable DC compressor)',
    voltageRating: '24V DC / 230V AC hybrid solar input',
    advantages: [
      'Zero grid electricity required — 100% self-sustaining solar operation',
      'Integrated contactless digital payment (UPI / Google Pay / Cards)',
      'Generates micro-revenue to fund public bench maintenance'
    ],
    maintenance: 'Bi-weekly stock refill & digital telemetry audit.',
    lifetime: '15 Years',
    x: 82,
    y: 52,
    category: 'electrical'
  }
];

export const FAQS: FAQItem[] = [
  {
    category: 'Technology & Power',
    question: 'How does SuryaAstra work when it is cloudy or raining?',
    answer: 'SuryaAstra is equipped with a high-capacity, heavy-duty 1.2 kWh Lithium Iron Phosphate (LiFePO4) battery bank. During sunny hours, the system generates surplus power and stores it. When it is cloudy or dark, the integrated smart power manager automatically switches to draw energy from the battery, guaranteeing uninterrupted 24/7 charging availability.'
  },
  {
    category: 'Technology & Power',
    question: 'Does the solar canopy support fast charging?',
    answer: 'Yes! SuryaAstra features dynamic USB Power Delivery (PD 3.0) and Quick Charge (QC 4.0) controllers. The dual Type-C ports can deliver up to 45W of power, which can fast-charge compatible smartphones, tablets, and even modern lightweight laptops.'
  },
  {
    category: 'Safety & Durability',
    question: 'Is SuryaAstra safe to use during heavy monsoons or lightning?',
    answer: 'Absolutely. Safety is our core engineering priority. The charging bench features a dedicated mechanical grounding system that channels electrostatic discharges safely into the earth. The electrical components are housed in an IP67-rated waterproof electronics vault, and each individual USB port is equipped with auto-resetting short-circuit and over-voltage protection.'
  },
  {
    category: 'Eco-Impact & Sustainability',
    question: 'What is the carbon footprint of a SuryaAstra bench?',
    answer: 'SuryaAstra operates with 100% zero carbon emissions. Over its expected lifetime of 25 years, a single bench prevents over 15.6 metric tons of CO2 from entering the atmosphere by displacing fossil-fuel-reliant grid power.'
  },
  {
    category: 'Deployment & Access',
    question: 'Is there any fee to charge phones at a SuryaAstra bench?',
    answer: 'No. SuryaAstra is designed as a free public utility project funded by green infrastructure grants and smart city developmental budgets. Anyone can sit down and charge their devices completely free of charge.'
  }
];
