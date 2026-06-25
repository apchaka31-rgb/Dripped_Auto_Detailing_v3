export const site = {
  name: "Dripped Auto Detailing",
  shortName: "Dripped Detailing LV",
  domain: "https://www.drippeddetailinglv.com",
  city: "Las Vegas",
  region: "NV",
  phone: "725-306-7008",
  phoneHref: "tel:+17253067008",
  smsHref: "sms:+17253067008",
  email: "",
  instagram: "https://www.instagram.com/drippeddetailinglv/",
  googleBusinessUrl: "https://www.google.com/maps/search/?api=1&query=Dripped%20Auto%20Detailing%20Las%20Vegas%20NV",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dripped%20Auto%20Detailing%20Las%20Vegas%20NV",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3216.118254543729!2d-115.3021218241372!3d36.28518047239851!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c893d73f3ae61b%3A0x96586882a23ac7ee!2sDripped%20Auto%20Detailing!5e0!3m2!1sen!2sus!4v1782411247528!5m2!1sen!2sus",
  rating: "5.0",
  reviewCount: "12+",
  tagline: "Premium Detailing with Quality and Precision that come to you.",
  description:
    "Luxury mobile auto detailing in Las Vegas, Nevada specializing in interior detailing, exterior detailing, ceramic coatings, maintenance plans, boat detailing, and paint protection.",
} as const;

export type VehicleId = "sedan" | "midSuv" | "truck";
export type PriceMap = Record<VehicleId, number>;

export const vehicleTypes: { id: VehicleId; label: string; description: string }[] = [
  { id: "sedan", label: "Sedan / Coupe", description: "Cars, coupes, compact crossovers" },
  { id: "midSuv", label: "Mid-size SUV", description: "Most 2-row SUVs and smaller crossovers" },
  { id: "truck", label: "Truck / Full-size SUV", description: "Trucks, 3-row SUVs, large vehicles" },
];

export type Service = {
  slug: string;
  name: string;
  eyebrow: string;
  shortDescription: string;
  description: string;
  bestFor: string;
  duration: string;
  priceNote?: string;
  prices: PriceMap;
  includes: string[];
  process: string[];
  seoTitle: string;
  seoDescription: string;
};

export const services: Service[] = [
  {
    slug: "exterior-detail",
    name: "Exterior Detail",
    eyebrow: "Mobile Exterior Wash",
    shortDescription: "A clean, glossy exterior reset for maintenance clients and well-kept vehicles.",
    description:
      "Our Exterior Detail is a careful hand-wash service built for Las Vegas dust, road film, sun exposure, and daily driving. It restores a crisp exterior look without wasting your day at a shop.",
    bestFor: "Weekly or monthly upkeep, light dust, road grime, and vehicles that need a fast exterior refresh.",
    duration: "45-90 minutes",
    prices: { sedan: 50, midSuv: 60, truck: 70 },
    includes: [
      "PH-balanced foam pre-wash",
      "Gentle contact hand wash",
      "Wheels, tires, and wheel faces cleaned",
      "Tires dressed for a clean finish",
      "Streak-free exterior glass",
      "Soft towel and air-assisted dry",
    ],
    process: ["Foam", "Agitate safely", "Rinse", "Hand dry", "Dress tires", "Final inspection"],
    seoTitle: "Exterior Detail Las Vegas | Mobile Car Wash & Exterior Detailing",
    seoDescription:
      "Book a mobile Exterior Detail in Las Vegas from Dripped Auto Detailing. Foam wash, wheels, tires, glass, hand dry, and a clean exterior finish.",
  },
  {
    slug: "essential-detail",
    name: "Essential Detail",
    eyebrow: "Interior + Exterior Reset",
    shortDescription: "The go-to interior and exterior detail for a clean daily driver.",
    description:
      "The Essential Detail gives your vehicle a full baseline reset inside and out. It is perfect when the car needs more than a wash but does not need a heavy deep-clean or polish.",
    bestFor: "Daily drivers, regular upkeep, light interior mess, and first-time mobile detailing clients.",
    duration: "1.5-2.5 hours",
    prices: { sedan: 80, midSuv: 120, truck: 150 },
    includes: [
      "Everything in the Exterior Detail",
      "Full interior vacuum",
      "Basic scrub and wipe-down of plastics, vinyl, leather, and trim",
      "Cupholders, dashboard, console, and door panels cleaned",
      "Interior glass cleaned",
      "Light interior sanitation and deodorization",
    ],
    process: ["Exterior wash", "Interior blowout", "Vacuum", "Wipe-down", "Glass", "Final walkthrough"],
    seoTitle: "Essential Car Detail Las Vegas | Mobile Interior & Exterior Detail",
    seoDescription:
      "Essential Detail packages in Las Vegas with mobile interior vacuuming, wipe-down, sanitation, exterior wash, wheels, tires, and glass cleaning.",
  },
  {
    slug: "premium-detail",
    name: "Premium Detail",
    eyebrow: "Deep Interior + Protected Exterior",
    shortDescription: "A deeper clean with more interior attention and an upgraded finish.",
    description:
      "The Premium Detail is the most popular choice for vehicles that need a deeper reset. It focuses on the areas customers notice most: plastics, leather, carpet, upholstery, windows, wheels, tires, and exterior gloss.",
    bestFor: "Family vehicles, pet hair, moderate grime, and customers who want a noticeably fresher interior.",
    duration: "2-3.5 hours",
    prices: { sedan: 120, midSuv: 160, truck: 210 },
    includes: [
      "Everything in the Essential Detail",
      "More detailed interior scrub and sanitation",
      "Leather, vinyl, rubber, and plastics cleaned with proper products",
      "Floor mats cleaned",
      "Light spot treatment for carpets and upholstery",
      "Exterior gloss boost with a clean finished look",
    ],
    process: ["Pre-inspection", "Foam wash", "Deep interior cleaning", "Mats", "Windows", "Protection check"],
    seoTitle: "Premium Auto Detailing Las Vegas | Mobile Premium Detail",
    seoDescription:
      "Premium mobile auto detailing in Las Vegas for a deeper interior and exterior reset. Great for SUVs, trucks, family vehicles, and daily drivers.",
  },
  {
    slug: "dripped-out-detail",
    name: "Dripped Out Detail",
    eyebrow: "Best Value Detail",
    shortDescription: "The signature detail for a full transformation and premium finish.",
    description:
      "The Dripped Out Detail is the signature package for customers who want the vehicle to look, feel, and smell refreshed. It combines a full interior and exterior service with upgraded attention to the high-touch areas.",
    bestFor: "First-time transformations, resale prep, neglected interiors, and customers who want the best overall value.",
    duration: "3-5 hours",
    prices: { sedan: 160, midSuv: 210, truck: 250 },
    includes: [
      "Everything in the Premium Detail",
      "Detailed crevice work throughout the interior",
      "Enhanced carpet and upholstery cleaning where needed",
      "Deodorization and final cabin reset",
      "Wheels, tires, jambs, and glass finished clean",
      "Final premium inspection before delivery",
    ],
    process: ["Full inspection", "Exterior wash", "Interior deep clean", "Fabric/leather care", "Deodorize", "Final gloss check"],
    seoTitle: "Dripped Out Detail Las Vegas | Best Value Mobile Detailing Package",
    seoDescription:
      "Book the Dripped Out Detail in Las Vegas. A premium mobile detailing package for full interior and exterior transformations with high attention to detail.",
  },
  {
    slug: "ceramic-coatings",
    name: "Ceramic Coatings",
    eyebrow: "Paint Protection",
    shortDescription: "Certified ceramic protection for shine, UV resistance, and easier maintenance.",
    description:
      "Ceramic coatings help protect your vehicle from Las Vegas heat, UV exposure, water spots, grime, and fading while making future maintenance easier. Every coating service includes proper prep so the coating bonds cleanly.",
    bestFor: "New vehicles, black paint, high-end cars, trucks, and customers who want long-term protection.",
    duration: "1-2 days depending on prep and correction needs",
    priceNote:
      "3-5 year coating pricing includes exterior prep and a 1-step polish. 12-month GYEON certified coating starts at $750 for sedans/coupes/mid-size SUVs and $950 for trucks/full-size SUVs.",
    prices: { sedan: 850, midSuv: 850, truck: 1250 },
    includes: [
      "Exterior detail and decontamination",
      "Iron fallout removal where needed",
      "Clay towel/bar treatment where needed",
      "1-step polish included on 3-5 year coating package",
      "Professional ceramic coating application",
      "Cure and final inspection instructions",
    ],
    process: ["Wash", "Decontaminate", "Inspect paint", "Polish", "Panel prep", "Coat and cure"],
    seoTitle: "Ceramic Coating Las Vegas | Mobile Paint Protection",
    seoDescription:
      "Ceramic coatings in Las Vegas for UV protection, gloss, hydrophobic performance, and easier maintenance. Professional prep and coating options available.",
  },
  {
    slug: "maintenance-plans",
    name: "Maintenance Plans",
    eyebrow: "Bi-weekly & Monthly Plans",
    shortDescription: "Keep your vehicle clean year-round with recurring mobile maintenance.",
    description:
      "Maintenance plans are built for customers who want their vehicle consistently clean without rebooking from scratch every time. Plans help preserve your last full detail and keep the finish looking dialed in.",
    bestFor: "Busy owners, high-end vehicles, families, black paint, and anyone who parks outside in Las Vegas.",
    duration: "60-120 minutes per visit",
    priceNote: "Requires minimum purchase of at least the Essential Detail before enrolling in a bi-weekly or monthly plan.",
    prices: { sedan: 80, midSuv: 80, truck: 100 },
    includes: [
      "PH-balanced foam exterior wash",
      "Wheels and tires washed and dressed",
      "Streak-free windows",
      "Full interior vacuum",
      "Basic scrub and wipe-down of plastics, vinyl, and leather",
      "Interior sanitation and deodorization",
    ],
    process: ["Schedule plan", "Maintain exterior", "Refresh interior", "Dress tires", "Clean glass", "Reset for next visit"],
    seoTitle: "Mobile Car Detailing Maintenance Plans Las Vegas",
    seoDescription:
      "Bi-weekly and monthly mobile detailing maintenance plans in Las Vegas. Keep your vehicle clean with recurring washes, vacuuming, wipe-downs, windows, and tire care.",
  },
  {
    slug: "boat-detailing",
    name: "Boat Detailing",
    eyebrow: "Marine Detailing",
    shortDescription: "Boat detailing packages by the foot for interior, exterior, and protection work.",
    description:
      "Boat detailing is priced by length and service level. Choose a simple exterior wash, an Essential Package, a Premium Package with vinyl/rubber/plastic protection, or add marine ceramic coating and paint correction.",
    bestFor: "Boats from 0-40 ft that need cleaning, protection, upholstery care, or oxidation improvement.",
    duration: "Varies by size and condition",
    priceNote:
      "Exterior Package is $12/ft. Essential Package is $15/ft. Premium Package is $20/ft. Ceramic coating is $35/ft. Paint correction varies from $25-$35/ft.",
    prices: { sedan: 12, midSuv: 15, truck: 20 },
    includes: [
      "Foam wash and hand dry",
      "Interior vacuum where applicable",
      "Windows cleaned",
      "Basic wipe-down and sanitation",
      "Premium option: VRT UV protectant for vinyl, plastic, and rubber",
      "Premium option: deeper upholstery and carpet cleaning",
    ],
    process: ["Measure boat", "Choose package", "Wash", "Clean interior", "Protect surfaces", "Final inspection"],
    seoTitle: "Boat Detailing Las Vegas | Mobile Marine Detailing by the Foot",
    seoDescription:
      "Boat detailing in Las Vegas with exterior wash, Essential, Premium, ceramic coating, and paint correction options priced by the foot.",
  },
  {
    slug: "add-ons",
    name: "Add-ons",
    eyebrow: "Upgrade Your Detail",
    shortDescription: "Extra services for protection, mats, deodorization, and finishing touches.",
    description:
      "Add-ons help tailor your detail to the actual condition of your vehicle. Add protection, clean problem areas, or boost the finish without jumping into a larger package.",
    bestFor: "Customers who want a specific problem solved or an extra layer of protection.",
    duration: "Adds 15-60 minutes depending on service",
    prices: { sedan: 20, midSuv: 30, truck: 30 },
    includes: [
      "Wax or sealant upgrade",
      "SiO2 spray sealant upgrade",
      "Floor mat cleaning",
      "Interior fogger/deodorization",
      "Pet hair or heavy soil quote after inspection",
    ],
    process: ["Inspect", "Select add-ons", "Apply upgrade", "Quality check"],
    seoTitle: "Auto Detailing Add-ons Las Vegas | Wax, SiO2, Mats & Deodorizing",
    seoDescription:
      "Upgrade your Las Vegas mobile detail with wax, SiO2 spray sealant, floor mat cleaning, interior fogger, and other detailing add-ons.",
  },
];

export const corePackages = services.filter((service) =>
  ["exterior-detail", "essential-detail", "premium-detail", "dripped-out-detail", "ceramic-coatings", "maintenance-plans"].includes(service.slug),
);

export const addOns = [
  { id: "wax-sealant", name: "Wax / Sealant", description: "Cherry, carnauba, or SiO2-style protection boost", price: 30 },
  { id: "floor-mats", name: "Floor Mats", description: "4-6 mats cleaned outside the vehicle", price: 30 },
  { id: "interior-fogger", name: "Interior Fogger", description: "Cabin deodorization add-on", price: 20 },
  { id: "sio2-spray", name: "SiO2 Spray Sealant", description: "Gloss and UV protection upgrade", price: 30 },
] as const;

export const maintenancePlans = [
  { name: "Bi-weekly Maintenance", price: 80, cadence: "Every 2 weeks", note: "Flat rate for eligible vehicles after an Essential Detail or higher." },
  { name: "Monthly Maintenance", price: 100, cadence: "Every month", note: "Best for staying clean without booking a full reset every time." },
];

export const boatClasses = [
  { name: "Class 1", range: "0-16 ft" },
  { name: "Class 2", range: "17-26 ft" },
  { name: "Class 3", range: "27-40 ft" },
];

export const boatPackages = [
  { name: "Exterior Package", price: 12, unit: "/ft", includes: ["Foam wash and hand dry", "SiO2 spray sealant for UV protection", "Exterior glass and clean finish"] },
  { name: "Essential Package", price: 15, unit: "/ft", includes: ["Foam wash and hand dry", "Full interior vacuum", "Windows cleaned", "Basic interior wipe-down and sanitation"] },
  { name: "Premium Package", price: 20, unit: "/ft", includes: ["Everything in Essential", "VRT UV protectant for vinyl, plastic, and rubber", "Deeper upholstery and carpet cleaning"] },
  { name: "Ceramic Coating", price: 35, unit: "/ft", includes: ["UV, oxidation, water spot, dirt, and stain resistance", "Up to 2 years of marine protection"] },
  { name: "Paint Correction", price: 25, unit: "-$35/ft", includes: ["Oxidation and gloss improvement", "Final quote based on condition"] },
];

export const serviceAreas = [
  {
    slug: "summerlin",
    name: "Summerlin",
    description:
      "Premium mobile detailing for Summerlin vehicles, from daily drivers to luxury SUVs parked through desert sun and dust.",
  },
  {
    slug: "centennial-hills",
    name: "Centennial Hills",
    description:
      "Mobile detailing in Centennial Hills with convenient service at home, apartments, offices, and neighborhood driveways.",
  },
  {
    slug: "north-las-vegas",
    name: "North Las Vegas",
    description:
      "Interior, exterior, ceramic coating, and maintenance detailing services for North Las Vegas drivers who want shop-quality results without the shop trip.",
  },
  {
    slug: "aliante",
    name: "Aliante",
    description:
      "Mobile detailing for Aliante residents who want clean interiors, glossy paint, protected surfaces, and recurring maintenance options.",
  },
  {
    slug: "henderson",
    name: "Henderson",
    description:
      "Mobile car detailing serving Henderson with premium packages for interiors, exteriors, ceramic coatings, and family vehicle resets.",
  },
  {
    slug: "las-vegas",
    name: "Las Vegas",
    description:
      "Luxury mobile auto detailing across Las Vegas with packages for sedans, coupes, SUVs, trucks, exotics, boats, and protected vehicles.",
  },
];

export const whyChooseUs = [
  { title: "Fully mobile convenience", text: "We come to you with the process, products, and attention your vehicle deserves." },
  { title: "Built for Vegas conditions", text: "Heat, dust, hard water, UV, and road film are treated like the enemies they are." },
  { title: "Luxury-level care", text: "Safe washing, detailed interiors, clean glass, dressed tires, and final inspections." },
  { title: "5+ years of experience", text: "Experience-backed detailing with clear packages and professional communication." },
];

export const faqs = [
  {
    q: "Are you fully mobile?",
    a: "Yes. Dripped Auto Detailing is a mobile detailing service in Las Vegas. We come to your home, workplace, apartment, or approved service location.",
  },
  {
    q: "What areas do you service?",
    a: "We serve Las Vegas, Summerlin, Centennial Hills, North Las Vegas, Aliante, Henderson, and nearby areas depending on schedule availability.",
  },
  {
    q: "How long does a detail take?",
    a: "Most details take 45 minutes to 5 hours depending on vehicle size, package, condition, and add-ons. Ceramic coating and correction work can take longer.",
  },
  {
    q: "What package should I choose?",
    a: "Choose Exterior for a quick outside reset, Essential for a basic inside-and-out clean, Premium for a deeper clean, and Dripped Out for the full transformation.",
  },
  {
    q: "Do maintenance plans require a first detail?",
    a: "Yes. Maintenance plans require at least an Essential Detail first so the vehicle starts from a clean baseline and can be maintained properly.",
  },
  {
    q: "Are prices final?",
    a: "Online quotes are estimates. Final pricing can change based on vehicle condition, excessive pet hair, heavy stains, biohazards, oxidation, size, or special requests.",
  },
  {
    q: "Do ceramic coatings replace washing?",
    a: "No. Ceramic coatings make maintenance easier and add protection, but your vehicle still needs safe washes to preserve the coating and finish.",
  },
  {
    q: "Can you detail boats?",
    a: "Yes. Boat detailing is priced by the foot with Exterior, Essential, Premium, ceramic coating, and paint correction options.",
  },
];

export const blogPosts = [
  {
    slug: "how-often-should-you-detail-your-car-in-las-vegas",
    title: "How Often Should You Detail Your Car in Las Vegas?",
    excerpt:
      "A practical schedule for keeping your vehicle clean through Vegas heat, dust, parking lots, and daily driving.",
    body: `Las Vegas vehicles deal with dust, dry heat, sun exposure, road film, and hard-water spotting. A good baseline is a full detail every 2-4 months and a maintenance wash every 2-4 weeks depending on how the vehicle is driven and stored.\n\nIf your vehicle is black, parked outside, driven daily, or used by kids and pets, a recurring maintenance plan usually makes more sense than waiting until the car is heavily soiled again. The cleaner the vehicle stays, the safer and faster every follow-up wash becomes.\n\nFor coated vehicles, maintenance is even more important. Ceramic coatings help with gloss and protection, but they still need safe washing to keep the surface performing correctly.`,
  },
  {
    slug: "ceramic-coating-vs-wax-las-vegas",
    title: "Ceramic Coating vs Wax in Las Vegas",
    excerpt:
      "Wax can boost shine quickly, but ceramic coating is the stronger option for longer Las Vegas UV and maintenance protection.",
    body: `Wax and sealants are great short-term upgrades for gloss, slickness, and water behavior. They are affordable, fast to add, and perfect for customers who want a clean finish after a detail.\n\nCeramic coating is different. It is a longer-term paint protection option designed to bond to properly prepped paint. In Las Vegas, that matters because UV exposure, dust, water spots, and heat can punish an unprotected finish.\n\nChoose wax or SiO2 spray if you want a budget-friendly boost. Choose ceramic coating if you plan to keep the vehicle, want easier washes, and care about long-term protection.`,
  },
  {
    slug: "protecting-your-car-from-las-vegas-heat",
    title: "Protecting Your Car from Las Vegas Heat",
    excerpt:
      "Simple ways to reduce fading, oxidation, interior wear, and hard-water spotting in the desert.",
    body: `Las Vegas heat is rough on paint, plastics, rubber, leather, and glass. The best protection starts with consistent washing, safe drying, and keeping dust and minerals from sitting on the surface too long.\n\nFor the exterior, a wax, sealant, SiO2 spray, or ceramic coating can help reduce UV damage and make the vehicle easier to clean. For the interior, regular vacuuming, wipe-downs, conditioning where appropriate, and sunshade use can slow fading and cracking.\n\nThe biggest mistake is waiting until the vehicle looks destroyed before booking a detail. Maintenance is cheaper, safer, and better for the finish than emergency cleanup.`,
  },
];
