import React from 'react';
import {
  Home,
  UtensilsCrossed,
  Armchair,
  Briefcase,
  TreePine,
  Bath,
  User,
  Sparkles,
  Wrench,
  Lightbulb
} from 'lucide-react';

export interface Category {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

export const CATEGORIES: Category[] = [
  { id: 'household', name: 'Household Objects', icon: Home, description: 'Essential items found throughout the home for daily living.' },
  { id: 'kitchen', name: 'Kitchen Objects', icon: UtensilsCrossed, description: 'Tools, utensils, and equipment used for cooking and food preparation.' },
  { id: 'furniture', name: 'Furniture', icon: Armchair, description: 'Movable articles designed to support human activities and comfort.' },
  { id: 'office', name: 'Office Objects', icon: Briefcase, description: 'Items used in professional and work environments.' },
  { id: 'outdoor', name: 'Outdoor Objects', icon: TreePine, description: 'Objects for gardening, camping, and outdoor activities.' },
  { id: 'bathroom', name: 'Bathroom Objects', icon: Bath, description: 'Items for personal hygiene and bathroom use.' },
  { id: 'personal', name: 'Personal Items', icon: User, description: 'Objects carried or worn for personal use and style.' },
  { id: 'cleaning', name: 'Cleaning Objects', icon: Sparkles, description: 'Tools and equipment for maintaining cleanliness.' },
  { id: 'tools', name: 'Tools', icon: Wrench, description: 'Instruments used for manual work and repairs.' },
  { id: 'lighting', name: 'Lighting', icon: Lightbulb, description: 'Fixtures and lamps that provide illumination.' }
];

export type CategoryId = Category['id'];

export const SUBCATEGORIES: Record<string, { id: string; name: string }[]> = {
  kitchen: [
    { id: 'cookware', name: 'Cookware' },
    { id: 'food-prep', name: 'Food Preparation Tools' },
    { id: 'serving', name: 'Serving Objects' },
    { id: 'storage', name: 'Storage Containers' }
  ],
  furniture: [
    { id: 'seating', name: 'Seating' },
    { id: 'tables', name: 'Tables' },
    { id: 'storage-furniture', name: 'Storage Furniture' },
    { id: 'bedroom', name: 'Bedroom Furniture' },
    { id: 'office-furniture', name: 'Office Furniture' }
  ],
  office: [
    { id: 'writing', name: 'Writing Instruments' },
    { id: 'articles', name: 'Office Articles' },
    { id: 'office-machines', name: 'Office Machines' }
  ],
  outdoor: [
    { id: 'camping', name: 'Camping Gear' },
    { id: 'gardening', name: 'Gardening Tools' },
    { id: 'outdoor-furniture', name: 'Outdoor Furniture' }
  ],
  bathroom: [
    { id: 'bathroom-accessories', name: 'Bathroom Accessories' },
    { id: 'shower', name: 'Shower Accessories' },
    { id: 'storage-bathroom', name: 'Storage' }
  ],
  tools: [
    { id: 'hand-tools', name: 'Hand Tools' },
    { id: 'power-tools', name: 'Power Tools' },
    { id: 'measuring', name: 'Measuring Tools' }
  ],
  household: [
    { id: 'door-hardware', name: 'Door Hardware' },
    { id: 'hvac', name: 'Climate Control' }
  ],
  personal: [
    { id: 'accessories', name: 'Accessories' },
    { id: 'wearables', name: 'Wearables' }
  ],
  cleaning: [
    { id: 'floor-cleaners', name: 'Floor Cleaners' },
    { id: 'surface-cleaners', name: 'Surface Cleaners' }
  ],
  lighting: [
    { id: 'indoor-lamps', name: 'Indoor Lamps' },
    { id: 'outdoor-lighting', name: 'Outdoor Lighting' }
  ]
};

export const FUNCTIONS = [
  'Cutting',
  'Cleaning',
  'Storing',
  'Transporting',
  'Heating',
  'Cooling',
  'Serving',
  'Supporting',
  'Fastening',
  'Measuring',
  'Protecting',
  'Dispensing',
  'Writing',
  'Viewing',
  'Lighting',
  'Digging',
  'Spraying',
  'Filtering',
  'Grooming',
  'Displaying',
  'Mixing',
  'Drilling'
] as const;

export type FunctionType = typeof FUNCTIONS[number];

export const MATERIALS = [
  'Plastic',
  'Metal',
  'Wood',
  'Glass',
  'Fabric',
  'Rubber',
  'Silicone',
  'Ceramic',
  'Stone',
  'Leather',
  'Paper',
  'Foam',
  'Fiberglass',
  'Cotton',
  'Synthetic',
  'Crystal'
] as const;

export type MaterialType = typeof MATERIALS[number];

export const POWER_SOURCES = ['Manual', 'Electric', 'Battery-powered', 'Fuel-powered'] as const;
export type PowerSourceType = typeof POWER_SOURCES[number];

export const PORTABILITY_OPTIONS = ['Portable', 'Semi-portable', 'Fixed'] as const;
export const SIZE_CLASS_OPTIONS = ['Small', 'Medium', 'Large'] as const;
export const EXPERIENCE_LEVEL_OPTIONS = ['None', 'Basic', 'Skilled'] as const;
export const PRICE_TIER_OPTIONS = ['Low', 'Medium', 'High'] as const;
export const RISK_LEVEL_OPTIONS = ['Low', 'Moderate', 'High'] as const;

export const SAFETY_WARNINGS = [
  'Sharp edges',
  'Heat exposure',
  'Electrical hazard',
  'Fire hazard',
  'Toxic or chemical exposure',
  'Heavy object',
  'Moving parts',
  'Choking hazard',
  'Requires supervision'
] as const;

export type SafetyWarningType = typeof SAFETY_WARNINGS[number];

export interface ObjectData {
  id: string;
  categoryId: string;
  subcategoryId?: string;
  name: string;
  shortDesc: string;
  description: string;
  image: string;
  functions: FunctionType[];
  materials: MaterialType[];
  powerSource?: PowerSourceType;
  portability: typeof PORTABILITY_OPTIONS[number];
  sizeClass: typeof SIZE_CLASS_OPTIONS[number];
  experienceLevel: typeof EXPERIENCE_LEVEL_OPTIONS[number];
  priceTier: typeof PRICE_TIER_OPTIONS[number];
  riskLevel: typeof RISK_LEVEL_OPTIONS[number];
  safetyWarnings: SafetyWarningType[];
  commonVariations: string[];
  tags: string[];
  era: string;
  funFacts: string[];
}

export const OBJECTS: ObjectData[] = [
  // --- KITCHEN ---
  {
    id: 'french-press',
    categoryId: 'kitchen',
    subcategoryId: 'cookware',
    name: 'French Press',
    shortDesc: 'A manual coffee brewing device utilizing a plunger and built-in screen.',
    description: "The French press, also known as a cafetière, is a coffee brewing device patented by Italian designer Ugo Paolini in 1929. It operates on the principle of immersion brewing, where coffee grounds steep directly in hot water before being separated by a metal mesh filter attached to a plunger. This method retains the coffee's natural oils, resulting in a full-bodied, robust flavor profile compared to paper-filtered drip coffee.",
    image: 'https://images.unsplash.com/photo-1595928642581-f50f4f3453a5?auto=format&fit=crop&w=1000&q=80',
    functions: ['Heating', 'Filtering', 'Serving'],
    materials: ['Glass', 'Metal'],
    powerSource: 'Manual',
    portability: 'Portable',
    sizeClass: 'Medium',
    experienceLevel: 'None',
    priceTier: 'Low',
    riskLevel: 'Low',
    safetyWarnings: ['Heat exposure'],
    commonVariations: ['Glass body', 'Metal body', 'Double-wall insulated', 'Travel size'],
    tags: ['Coffee', 'Manual', 'Glass'],
    era: 'Modern',
    funFacts: [
      'The first patent for a French press was actually filed by two Frenchmen, Mayer and Delforge, in 1852.',
      'It is known as a "cafetière" in the UK and a "coffee plunger" in Australia.'
    ]
  },
  {
    id: 'chef-knife',
    categoryId: 'kitchen',
    subcategoryId: 'food-prep',
    name: "Chef's Knife",
    shortDesc: 'A multi-purpose cutting tool essential in Western food preparation.',
    description: "The chef's knife is the workhorse of the modern kitchen. Originally designed to slice and disjoint large cuts of beef, it is now the primary general-utility knife for most Western cooks. It features a blade typically 8 inches long, curving upward toward the tip to allow for a rocking motion during mincing.",
    image: 'https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&w=1000&q=80',
    functions: ['Cutting'],
    materials: ['Metal', 'Wood'],
    powerSource: 'Manual',
    portability: 'Portable',
    sizeClass: 'Small',
    experienceLevel: 'Basic',
    priceTier: 'Medium',
    riskLevel: 'High',
    safetyWarnings: ['Sharp edges'],
    commonVariations: ['German style', 'French style', 'Japanese santoku', 'Serrated edge'],
    tags: ['Essential', 'Manual', 'Metal'],
    era: 'Industrial',
    funFacts: [
      "A traditional German chef's knife has a deeper curve than a French one.",
      'The bolster is the thick junction between the handle and the knife blade, providing balance.'
    ]
  },
  {
    id: 'cutting-board',
    categoryId: 'kitchen',
    subcategoryId: 'food-prep',
    name: 'Cutting Board',
    shortDesc: 'A durable surface for safely cutting and preparing food.',
    description: 'A cutting board is a durable piece of kitchen equipment used for cutting, chopping, and slicing food items. Made from various materials including wood, plastic, and bamboo, they protect knife edges and provide a safe, stable surface for food preparation.',
    image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1000&q=80',
    functions: ['Cutting', 'Supporting'],
    materials: ['Wood', 'Plastic', 'Glass'],
    powerSource: 'Manual',
    portability: 'Portable',
    sizeClass: 'Medium',
    experienceLevel: 'None',
    priceTier: 'Low',
    riskLevel: 'Low',
    safetyWarnings: [],
    commonVariations: ['Wood end-grain', 'Plastic HDPE', 'Bamboo', 'Glass'],
    tags: ['Essential', 'Wood', 'Plastic'],
    era: 'Industrial',
    funFacts: [
      'End-grain cutting boards are gentler on knife edges because the fibers close around the blade.',
      'Plastic boards can be sanitized in dishwashers, while wood boards should be hand-washed.'
    ]
  },
  {
    id: 'mixing-bowl',
    categoryId: 'kitchen',
    subcategoryId: 'food-prep',
    name: 'Mixing Bowl Set',
    shortDesc: 'Nested bowls of various sizes for food preparation and mixing.',
    description: 'Mixing bowls are essential kitchen vessels used for combining ingredients, mixing batters, and preparing salads. They typically come in nested sets of various sizes and are made from materials like stainless steel, ceramic, glass, or plastic.',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1000&q=80',
    functions: ['Mixing', 'Storing', 'Serving'],
    materials: ['Metal', 'Ceramic', 'Glass', 'Plastic'],
    powerSource: 'Manual',
    portability: 'Portable',
    sizeClass: 'Small',
    experienceLevel: 'None',
    priceTier: 'Low',
    riskLevel: 'Low',
    safetyWarnings: [],
    commonVariations: ['Stainless steel', 'Ceramic', 'Glass', 'Plastic'],
    tags: ['Essential', 'Metal', 'Ceramic'],
    era: 'Industrial',
    funFacts: [
      'The invention of nesting bowls allowed for compact storage in kitchens.',
      'Copper mixing bowls were popular in professional kitchens for their heat conductivity.'
    ]
  },
  {
    id: 'storage-container',
    categoryId: 'kitchen',
    subcategoryId: 'storage',
    name: 'Food Storage Container',
    shortDesc: 'Airtight containers for storing food and keeping it fresh.',
    description: 'Food storage containers are designed to keep food fresh by creating an airtight seal. They come in various materials including glass, plastic, and metal, and are essential for meal prep, pantry organization, and leftovers.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1000&q=80',
    functions: ['Storing', 'Protecting'],
    materials: ['Glass', 'Plastic', 'Metal'],
    powerSource: 'Manual',
    portability: 'Portable',
    sizeClass: 'Small',
    experienceLevel: 'None',
    priceTier: 'Low',
    riskLevel: 'Low',
    safetyWarnings: [],
    commonVariations: ['Glass with lid', 'Plastic BPA-free', 'Stainless steel', 'Silicone collapsible'],
    tags: ['Storage', 'Glass', 'Plastic'],
    era: 'Modern',
    funFacts: [
      'The first airtight food containers were patented in 1918.',
      'Glass containers are preferred by many because they do not absorb odors or stains.'
    ]
  },

  // --- FURNITURE ---
  {
    id: 'eames-lounge-chair',
    categoryId: 'furniture',
    subcategoryId: 'seating',
    name: 'Eames Lounge Chair',
    shortDesc: 'An iconic mid-century modern armchair made of molded plywood and leather.',
    description: 'Designed by Charles and Ray Eames for Herman Miller in 1956, the Eames Lounge Chair and ottoman are icons of modern design. The design consists of three curved plywood shells covered in wood veneer, heavily padded and upholstered in leather, mounted on an aluminum base.',
    image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=1000&q=80',
    functions: ['Supporting', 'Displaying'],
    materials: ['Wood', 'Leather', 'Metal'],
    powerSource: 'Manual',
    portability: 'Fixed',
    sizeClass: 'Large',
    experienceLevel: 'None',
    priceTier: 'High',
    riskLevel: 'Low',
    safetyWarnings: ['Heavy object'],
    commonVariations: ['Rose walnut', 'Ebony walnut', 'White ash'],
    tags: ['Vintage', 'Luxury', 'Wood'],
    era: 'Modern',
    funFacts: [
      "The chair was designed to have \"the warm, receptive look of a well-used first baseman's mitt.\"",
      'It has been in continuous production by Herman Miller since its introduction.'
    ]
  },
  {
    id: 'standing-desk',
    categoryId: 'furniture',
    subcategoryId: 'office-furniture',
    name: 'Standing Desk',
    shortDesc: 'A height-adjustable desk for working while standing or sitting.',
    description: 'A standing desk, also known as a stand-up desk, allows the user to work comfortably while standing. Modern variations are often height-adjustable, using electric motors or pneumatic cylinders to transition between sitting and standing positions, promoting better posture and ergonomics.',
    image: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=1000&q=80',
    functions: ['Supporting', 'Displaying'],
    materials: ['Wood', 'Metal'],
    powerSource: 'Electric',
    portability: 'Semi-portable',
    sizeClass: 'Large',
    experienceLevel: 'Basic',
    priceTier: 'High',
    riskLevel: 'Moderate',
    safetyWarnings: ['Heavy object'],
    commonVariations: ['Electric height adjustable', 'Manual crank', 'Corner L-shape', 'Wall-mounted'],
    tags: ['Modern', 'Wood', 'Metal'],
    era: 'Modern',
    funFacts: [
      'Famous historical figures who used standing desks include Leonardo da Vinci, Thomas Jefferson, and Ernest Hemingway.',
      'The modern motorized standing desk became widely popular in the 2010s due to health concerns over prolonged sitting.'
    ]
  },
  {
    id: 'dining-table',
    categoryId: 'furniture',
    subcategoryId: 'tables',
    name: 'Dining Table',
    shortDesc: 'A central piece of furniture for dining and gathering.',
    description: 'A dining table is a piece of furniture used for dining in a dining room or kitchen. Tables come in various shapes including rectangular, round, and oval, and are typically made from wood, glass, or metal with various finishes.',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80',
    functions: ['Supporting', 'Serving', 'Displaying'],
    materials: ['Wood', 'Glass', 'Metal'],
    powerSource: 'Manual',
    portability: 'Semi-portable',
    sizeClass: 'Large',
    experienceLevel: 'None',
    priceTier: 'Medium',
    riskLevel: 'Low',
    safetyWarnings: ['Heavy object'],
    commonVariations: ['Solid wood', 'Glass top', 'Extendable', 'Drop-leaf'],
    tags: ['Essential', 'Wood', 'Glass'],
    era: 'Industrial',
    funFacts: [
      'The dining table has been a central gathering place in homes for thousands of years.',
      'The average family spends about 2 hours per day at the dining table.'
    ]
  },
  {
    id: 'bookshelf',
    categoryId: 'furniture',
    subcategoryId: 'storage-furniture',
    name: 'Bookshelf',
    shortDesc: 'A furniture unit with shelves for organizing and displaying books.',
    description: 'A bookshelf is a piece of furniture with vertical supports and horizontal shelves used to store books and other media. Available in various styles from traditional wooden units to modern modular systems, bookshelves are essential for organization and display.',
    image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=80',
    functions: ['Storing', 'Displaying'],
    materials: ['Wood', 'Metal'],
    powerSource: 'Manual',
    portability: 'Semi-portable',
    sizeClass: 'Large',
    experienceLevel: 'None',
    priceTier: 'Medium',
    riskLevel: 'Low',
    safetyWarnings: ['Heavy object'],
    commonVariations: ['Solid wood', 'Metal frame', 'Cube storage', 'Ladder shelf'],
    tags: ['Storage', 'Wood', 'Metal'],
    era: 'Industrial',
    funFacts: [
      'The average American home has 54 books on average.',
      'Open bookshelves were considered a sign of wealth in medieval times.'
    ]
  },

  // --- TOOLS ---
  {
    id: 'claw-hammer',
    categoryId: 'tools',
    subcategoryId: 'hand-tools',
    name: 'Claw Hammer',
    shortDesc: 'A hand tool used primarily for driving nails into, or pulling nails from, wood.',
    description: 'The claw hammer is one of the most fundamental hand tools in human history. It features a metal head with a flat striking surface on one side and a V-shaped "claw" on the other, designed specifically for extracting nails from wood. The handle provides leverage and shock absorption.',
    image: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=1000&q=80',
    functions: ['Fastening', 'Cutting'],
    materials: ['Metal', 'Wood', 'Fiberglass'],
    powerSource: 'Manual',
    portability: 'Portable',
    sizeClass: 'Small',
    experienceLevel: 'None',
    priceTier: 'Low',
    riskLevel: 'Moderate',
    safetyWarnings: ['Sharp edges', 'Heavy object', 'Moving parts'],
    commonVariations: ['Wooden handle', 'Fiberglass handle', 'Steel handle', 'Rubber grip'],
    tags: ['Essential', 'Manual', 'Wood'],
    era: 'Ancient',
    funFacts: [
      'The Romans are credited with inventing the claw hammer after the invention of the iron nail.',
      'The face of the hammer is slightly convex to prevent the edges from marring the wood.'
    ]
  },
  {
    id: 'screwdriver',
    categoryId: 'tools',
    subcategoryId: 'hand-tools',
    name: 'Screwdriver',
    shortDesc: 'A tool, manual or powered, used for turning screws.',
    description: 'A screwdriver is a tool used for turning screws with slotted heads. A typical simple screwdriver has a handle and a shaft, ending in a tip the user puts into the screw head before turning the handle. The most common types are flat-head and Phillips.',
    image: 'https://images.unsplash.com/photo-1585074245728-eeac8511210b?auto=format&fit=crop&w=1000&q=80',
    functions: ['Fastening'],
    materials: ['Metal', 'Plastic'],
    powerSource: 'Manual',
    portability: 'Portable',
    sizeClass: 'Small',
    experienceLevel: 'None',
    priceTier: 'Low',
    riskLevel: 'Low',
    safetyWarnings: [],
    commonVariations: ['Flathead', 'Phillips', 'Torx', 'Precision set', 'Power drill adapter'],
    tags: ['Essential', 'Manual', 'Metal'],
    era: 'Industrial',
    funFacts: [
      'The Phillips head was invented to intentionally "cam out" when a screw was fully tightened.',
      'Early screwdrivers had pear-shaped handles for better grip.'
    ]
  },
  {
    id: 'power-drill',
    categoryId: 'tools',
    subcategoryId: 'power-tools',
    name: 'Power Drill',
    shortDesc: 'A power tool with a rotating chuck for drilling holes and driving fasteners.',
    description: 'A power drill is a power tool with a rotating chuck used to drive fasteners and drill holes. Modern cordless drills use rechargeable batteries and offer variable speeds and torque settings for different applications.',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1000&q=80',
    functions: ['Fastening', 'Cutting', 'Drilling'],
    materials: ['Metal', 'Plastic'],
    powerSource: 'Battery-powered',
    portability: 'Portable',
    sizeClass: 'Small',
    experienceLevel: 'Basic',
    priceTier: 'Medium',
    riskLevel: 'Moderate',
    safetyWarnings: ['Moving parts', 'Requires supervision'],
    commonVariations: ['Cordless 18V', 'Corded', 'Hammer drill', 'Impact driver'],
    tags: ['Power', 'Battery', 'Metal'],
    era: 'Modern',
    funFacts: [
      'The first portable electric drill was introduced by Black & Decker in 1917.',
      'Modern lithium-ion batteries have revolutionized cordless tool performance.'
    ]
  },
  {
    id: 'tape-measure',
    categoryId: 'tools',
    subcategoryId: 'measuring',
    name: 'Tape Measure',
    shortDesc: 'A portable measuring tool with a flexible ruler for measuring length.',
    description: 'A tape measure is a portable tool used to measure length or distance. It consists of a case with a flexible tape marked with graduations, typically in both metric and imperial units. The tape is extended and locked in place for accurate measurements.',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1000&q=80',
    functions: ['Measuring'],
    materials: ['Metal', 'Plastic', 'Fabric'],
    powerSource: 'Manual',
    portability: 'Portable',
    sizeClass: 'Small',
    experienceLevel: 'None',
    priceTier: 'Low',
    riskLevel: 'Low',
    safetyWarnings: [],
    commonVariations: ['25 ft standard', '16 ft pocket', '100 ft long', 'Digital'],
    tags: ['Essential', 'Measuring', 'Metal'],
    era: 'Industrial',
    funFacts: [
      'The modern tape measure was invented by Hiram Callendar in 1928.',
      'The hook at the end of the tape is loose to account for its own thickness.'
    ]
  },
  {
    id: 'pruning-shears',
    categoryId: 'outdoor',
    subcategoryId: 'gardening',
    name: 'Pruning Shears',
    shortDesc: 'A type of scissors for trimming branches of trees and shrubs.',
    description: 'Pruning shears, or secateurs, are heavy-duty scissors designed specifically for gardening. They are used to trim branches, remove deadwood, and shape plants. They typically feature a spring-loaded handle and a locking mechanism for safety.',
    image: 'https://images.unsplash.com/photo-1416879598556-3346f5b1456b?auto=format&fit=crop&w=1000&q=80',
    functions: ['Cutting'],
    materials: ['Metal', 'Rubber'],
    powerSource: 'Manual',
    portability: 'Portable',
    sizeClass: 'Small',
    experienceLevel: 'Basic',
    priceTier: 'Low',
    riskLevel: 'Moderate',
    safetyWarnings: ['Sharp edges', 'Moving parts'],
    commonVariations: ['Bypass', 'Anvil', 'Ratchet', 'Compact fold'],
    tags: ['Outdoor', 'Manual', 'Metal'],
    era: 'Industrial',
    funFacts: [
      'Bypass secateurs work like scissors, while anvil secateurs have a single blade that cuts against a flat surface.',
      'The Marquis de Moleville is credited with inventing the modern secateur.'
    ]
  },
  {
    id: 'watering-can',
    categoryId: 'outdoor',
    subcategoryId: 'gardening',
    name: 'Watering Can',
    shortDesc: 'A portable container for manually watering plants.',
    description: 'The watering can is a simple yet effective tool for delivering water to plants. It consists of a reservoir, a handle for carrying and pouring, a spout, and often a "rose" (a cap with small holes) to break the stream of water into gentle droplets.',
    image: 'https://images.unsplash.com/photo-1592424001807-649065187e58?auto=format&fit=crop&w=1000&q=80',
    functions: ['Dispensing', 'Transporting'],
    materials: ['Metal', 'Plastic'],
    powerSource: 'Manual',
    portability: 'Portable',
    sizeClass: 'Medium',
    experienceLevel: 'None',
    priceTier: 'Low',
    riskLevel: 'Low',
    safetyWarnings: [],
    commonVariations: ['Metal galvanized', 'Plastic indoor', 'Long reach spout', 'Sprinkler head'],
    tags: ['Outdoor', 'Manual', 'Metal'],
    era: 'Industrial',
    funFacts: [
      'The term "watering can" first appeared in the 1690s; before that, they were known as "watering pots".',
      'The perforated cap at the end of the spout is called a "rose".'
    ]
  },

  // --- OFFICE ---
  {
    id: 'mechanical-keyboard',
    categoryId: 'office',
    subcategoryId: 'office-articles',
    name: 'Mechanical Keyboard',
    shortDesc: 'A computer keyboard using individual mechanical switches for each key.',
    description: 'Unlike standard membrane keyboards, mechanical keyboards utilize individual physical switches beneath every key. These switches consist of a housing, a spring, and a stem, providing distinct tactile feedback and an audible click.',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=1000&q=80',
    functions: ['Writing'],
    materials: ['Metal', 'Plastic'],
    powerSource: 'Electric',
    portability: 'Semi-portable',
    sizeClass: 'Medium',
    experienceLevel: 'Basic',
    priceTier: 'Medium',
    riskLevel: 'Low',
    safetyWarnings: [],
    commonVariations: ['Tenkeyless', 'Full-size', 'Compact 60%', 'Split ergonomic', 'RGB backlit'],
    tags: ['Digital', 'Electronic', 'Plastic'],
    era: 'Modern',
    funFacts: [
      'The famous IBM Model M keyboard from the 1980s uses a "buckling spring" mechanism.',
      'Enthusiasts often lubricate individual switches by hand to improve the sound and feel.'
    ]
  },
  {
    id: 'fountain-pen',
    categoryId: 'office',
    subcategoryId: 'writing',
    name: 'Fountain Pen',
    shortDesc: 'A writing instrument that uses a metal nib to apply water-based ink to paper.',
    description: 'A fountain pen draws ink from a reservoir through a feed to the nib and deposits it on paper via a combination of gravity and capillary action. Unlike ballpoint pens, fountain pens glide effortlessly across the page.',
    image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=1000&q=80',
    functions: ['Writing'],
    materials: ['Metal', 'Plastic'],
    powerSource: 'Manual',
    portability: 'Portable',
    sizeClass: 'Small',
    experienceLevel: 'Skilled',
    priceTier: 'Medium',
    riskLevel: 'Low',
    safetyWarnings: [],
    commonVariations: ['Fine nib', 'Medium nib', 'Broad nib', 'Flex nib', 'Ink cartridge', 'Converter'],
    tags: ['Analog', 'Luxury', 'Metal'],
    era: 'Industrial',
    funFacts: [
      'The nib of a high-end fountain pen is often tipped with an alloy of the platinum group, such as iridium, for durability.',
      'Fountain pens can leak on airplanes due to changes in cabin pressure.'
    ]
  },
  {
    id: 'notebook',
    categoryId: 'office',
    subcategoryId: 'articles',
    name: 'Notebook',
    shortDesc: 'A book or stack of paper pages used for recording notes or memoranda.',
    description: 'A notebook is a collection of paper pages, often ruled, bound together. They come in various bindings including spiral, glue, and sewn. Despite the digital age, notebooks remain essential for sketching, journaling, and note-taking.',
    image: 'https://images.unsplash.com/photo-1531346878377-a541e4a0ecce?auto=format&fit=crop&w=1000&q=80',
    functions: ['Writing', 'Storing'],
    materials: ['Paper', 'Fabric'],
    powerSource: 'Manual',
    portability: 'Portable',
    sizeClass: 'Small',
    experienceLevel: 'None',
    priceTier: 'Low',
    riskLevel: 'Low',
    safetyWarnings: [],
    commonVariations: ['Lined', 'Dot grid', 'Blank', 'Graph paper', 'Spiral bound', 'Hardcover'],
    tags: ['Essential', 'Paper', 'Analog'],
    era: 'Industrial',
    funFacts: [
      'The legal pad was invented by a judge who wanted a margin on the left side of his paper.',
      'Moleskine notebooks were famously used by Hemingway and Picasso.'
    ]
  },
  {
    id: 'stapler',
    categoryId: 'office',
    subcategoryId: 'articles',
    name: 'Stapler',
    shortDesc: 'A mechanical device used to join sheets of paper together with a staple.',
    description: 'A stapler is a mechanical device that joins pages together by driving a thin metal staple through a stack of papers and folding the ends against the underside. They come in various sizes from desktop models to industrial strength.',
    image: 'https://images.unsplash.com/photo-1568870223087-b9e1bf5f2e7f?auto=format&fit=crop&w=1000&q=80',
    functions: ['Fastening'],
    materials: ['Metal', 'Plastic'],
    powerSource: 'Manual',
    portability: 'Portable',
    sizeClass: 'Small',
    experienceLevel: 'None',
    priceTier: 'Low',
    riskLevel: 'Low',
    safetyWarnings: ['Sharp edges'],
    commonVariations: ['Desktop', 'Mini', 'Heavy duty', 'Electric'],
    tags: ['Essential', 'Metal', 'Plastic'],
    era: 'Industrial',
    funFacts: [
      'The modern stapler was patented in 1866 by Charles G. Wheeler.',
      'The word "staple" comes from the Old English meaning "a grouping of things".'
    ]
  },

  // --- BATHROOM ---
  {
    id: 'toothbrush',
    categoryId: 'bathroom',
    subcategoryId: 'bathroom-accessories',
    name: 'Toothbrush',
    shortDesc: 'A dental hygiene tool for cleaning teeth and gums.',
    description: 'A toothbrush is an oral hygiene tool used to clean the teeth, gums, and tongue. It consists of a head of tightly clustered bristles atop a handle, which may be manual or powered (electric toothbrush).',
    image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=1000&q=80',
    functions: ['Cleaning', 'Grooming'],
    materials: ['Plastic'],
    powerSource: 'Manual',
    portability: 'Portable',
    sizeClass: 'Small',
    experienceLevel: 'None',
    priceTier: 'Low',
    riskLevel: 'Low',
    safetyWarnings: ['Choking hazard'],
    commonVariations: ['Manual', 'Electric sonic', 'Electric rotary', 'Interdental'],
    tags: ['Essential', 'Hygiene', 'Plastic'],
    era: 'Industrial',
    funFacts: [
      'The first toothbrush with bristles was invented in China in 1498.',
      'Dentists recommend replacing your toothbrush every 3-4 months.'
    ]
  },
  {
    id: 'bath-towel',
    categoryId: 'bathroom',
    subcategoryId: 'bathroom-accessories',
    name: 'Bath Towel',
    shortDesc: 'A absorbent cloth for drying the body after bathing.',
    description: 'A bath towel is a textile cloth used for drying the body after bathing or showering. Made from absorbent materials like cotton or bamboo, towels come in various sizes and weights for different purposes.',
    image: 'https://images.unsplash.com/photo-1616627561839-074385245ff6?auto=format&fit=crop&w=1000&q=80',
    functions: ['Cleaning', 'Protecting'],
    materials: ['Fabric', 'Cotton'],
    powerSource: 'Manual',
    portability: 'Portable',
    sizeClass: 'Medium',
    experienceLevel: 'None',
    priceTier: 'Low',
    riskLevel: 'Low',
    safetyWarnings: [],
    commonVariations: ['Standard cotton', 'Turkish cotton', 'Bamboo', 'Microfiber'],
    tags: ['Essential', 'Fabric', 'Cotton'],
    era: 'Industrial',
    funFacts: [
      'The first Turkish towels were produced in Bursa, Turkey, in the 17th century.',
      'Cotton towels become more absorbent after the first few washings.'
    ]
  },

  // --- PERSONAL ---
  {
    id: 'wristwatch',
    categoryId: 'personal',
    subcategoryId: 'wearables',
    name: 'Wristwatch',
    shortDesc: 'A portable timepiece intended to be worn on the wrist.',
    description: "A wristwatch is designed to keep working despite the motions caused by the person's activities. While early watches were mechanical, modern watches often use quartz vibrations or smart technology.",
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1000&q=80',
    functions: ['Viewing'],
    materials: ['Metal', 'Leather', 'Glass'],
    powerSource: 'Battery-powered',
    portability: 'Portable',
    sizeClass: 'Small',
    experienceLevel: 'None',
    priceTier: 'Medium',
    riskLevel: 'Low',
    safetyWarnings: [],
    commonVariations: ['Analog mechanical', 'Digital', 'Smart watch', 'Dress watch', 'Dive watch'],
    tags: ['Essential', 'Luxury', 'Metal'],
    era: 'Industrial',
    funFacts: [
      'The first wristwatch was created by Patek Philippe in 1868 for Countess Koscowicz of Hungary.',
      'Wristwatches became popular for men during WWI because pocket watches were impractical.'
    ]
  },
  {
    id: 'sunglasses',
    categoryId: 'personal',
    subcategoryId: 'wearables',
    name: 'Sunglasses',
    shortDesc: 'Protective eyewear that shields the eyes from sunlight.',
    description: 'Sunglasses are protective eyewear designed primarily to prevent bright sunlight from damaging or discomforting the eyes. They can also be used for fashion and visual activities like driving.',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=80',
    functions: ['Protecting', 'Viewing'],
    materials: ['Plastic', 'Metal'],
    powerSource: 'Manual',
    portability: 'Portable',
    sizeClass: 'Small',
    experienceLevel: 'None',
    priceTier: 'Medium',
    riskLevel: 'Low',
    safetyWarnings: [],
    commonVariations: ['Aviator', 'Wayfarer', 'Round', 'Sport', 'Polarized'],
    tags: ['Fashion', 'Protection', 'Plastic'],
    era: 'Modern',
    funFacts: [
      'Sunglasses were first used in China in the 12th century to hide emotions.',
      'Polarized lenses reduce glare by filtering horizontal light waves.'
    ]
  },
  {
    id: 'wallet',
    categoryId: 'personal',
    subcategoryId: 'accessories',
    name: 'Leather Wallet',
    shortDesc: 'A pocket-sized folding case for carrying cards and cash.',
    description: 'A wallet is a small, folding case that holds money, credit cards, identification documents, and other small items. Traditional wallets are made from leather, though modern versions use various materials.',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1000&q=80',
    functions: ['Storing', 'Transporting'],
    materials: ['Leather'],
    powerSource: 'Manual',
    portability: 'Portable',
    sizeClass: 'Small',
    experienceLevel: 'None',
    priceTier: 'Low',
    riskLevel: 'Low',
    safetyWarnings: [],
    commonVariations: ['Bifold', 'Trifold', 'Card holder', 'Money clip', 'Travel wallet'],
    tags: ['Essential', 'Leather', 'Fashion'],
    era: 'Industrial',
    funFacts: [
      'The first wallets were simply pouches worn around the neck for valuables.',
      'The average American carries 3-6 cards in their wallet.'
    ]
  },

  // --- CLEANING ---
  {
    id: 'vacuum-cleaner',
    categoryId: 'cleaning',
    subcategoryId: 'floor-cleaners',
    name: 'Vacuum Cleaner',
    shortDesc: 'An appliance that uses suction to clean floors and surfaces.',
    description: 'A vacuum cleaner is a device that uses suction to remove dirt, dust, and debris from surfaces and upholstery. They come in various types including upright, canister, robot, and handheld models.',
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=1000&q=80',
    functions: ['Cleaning'],
    materials: ['Plastic', 'Metal'],
    powerSource: 'Electric',
    portability: 'Semi-portable',
    sizeClass: 'Medium',
    experienceLevel: 'None',
    priceTier: 'Medium',
    riskLevel: 'Low',
    safetyWarnings: ['Moving parts', 'Electrical hazard'],
    commonVariations: ['Upright', 'Canister', 'Robot', 'Handheld', 'Wet/dry'],
    tags: ['Cleaning', 'Electric', 'Plastic'],
    era: 'Industrial',
    funFacts: [
      'The first vacuum cleaner was invented in 1900 and was so large it had to be horse-drawn.',
      'The word "vacuum" comes from the Latin word for "empty".'
    ]
  },
  {
    id: 'mop',
    categoryId: 'cleaning',
    subcategoryId: 'floor-cleaners',
    name: 'Floor Mop',
    shortDesc: 'A tool with a long handle and absorbent head for cleaning floors.',
    description: 'A mop is a tool consisting of a handle attached to an absorbent head, used to soak up liquid from floors. Mops are essential for wet cleaning of hard floors and come in various designs.',
    image: 'https://images.unsplash.com/photo-1584622050111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80',
    functions: ['Cleaning'],
    materials: ['Fabric', 'Synthetic'],
    powerSource: 'Manual',
    portability: 'Portable',
    sizeClass: 'Medium',
    experienceLevel: 'None',
    priceTier: 'Low',
    riskLevel: 'Low',
    safetyWarnings: [],
    commonVariations: ['String mop', 'Spin mop', 'Microfiber flat', 'Spray mop'],
    tags: ['Cleaning', 'Fabric', 'Synthetic'],
    era: 'Industrial',
    funFacts: [
      'The string mop has been in use since the early 1900s.',
      'Microfiber mops can clean with just water, without chemicals.'
    ]
  },

  // --- LIGHTING ---
  {
    id: 'desk-lamp',
    categoryId: 'lighting',
    subcategoryId: 'indoor-lamps',
    name: 'Desk Lamp',
    shortDesc: 'A adjustable lamp designed to illuminate a work surface.',
    description: 'A desk lamp is a portable or mounted light fixture designed to illuminate a desk or work surface. They feature adjustable arms and heads to direct light precisely where needed.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
    functions: ['Lighting'],
    materials: ['Metal', 'Plastic'],
    powerSource: 'Electric',
    portability: 'Portable',
    sizeClass: 'Small',
    experienceLevel: 'None',
    priceTier: 'Low',
    riskLevel: 'Low',
    safetyWarnings: ['Heat exposure', 'Electrical hazard'],
    commonVariations: ['LED', 'Halogen', 'Adjustable arm', 'Ring light'],
    tags: ['Essential', 'LED', 'Metal'],
    era: 'Industrial',
    funFacts: [
      'The first practical incandescent light bulb was invented by Thomas Edison in 1879.',
      'LED desk lamps use up to 75% less energy than incandescent lamps.'
    ]
  },
  {
    id: 'chandelier',
    categoryId: 'lighting',
    subcategoryId: 'indoor-lamps',
    name: 'Chandelier',
    shortDesc: 'A decorative ceiling-mounted fixture with multiple lights.',
    description: 'A chandelier is a branched ceiling-mounted light fixture that holds multiple lamps. Originally using candles, modern chandeliers use electric lights and serve as both illumination and decorative statement pieces.',
    image: 'https://images.unsplash.com/photo-1543198126-a8ad8e47fb22?auto=format&fit=crop&w=1000&q=80',
    functions: ['Lighting', 'Displaying'],
    materials: ['Metal', 'Glass', 'Crystal'],
    powerSource: 'Electric',
    portability: 'Fixed',
    sizeClass: 'Large',
    experienceLevel: 'Basic',
    priceTier: 'High',
    riskLevel: 'Moderate',
    safetyWarnings: ['Heavy object', 'Electrical hazard'],
    commonVariations: ['Crystal', 'Modern minimal', 'Rustic', 'Candalabra style'],
    tags: ['Luxury', 'Crystal', 'Glass'],
    era: 'Industrial',
    funFacts: [
      'The word "chandelier" comes from the French word for candle holder.',
      'The largest chandelier in the world weighs over 1,000 pounds.'
    ]
  },

  // --- HOUSEHOLD ---
  {
    id: 'door-lock',
    categoryId: 'household',
    subcategoryId: 'door-hardware',
    name: 'Door Lock',
    shortDesc: 'A mechanical or electronic device for securing doors.',
    description: 'A door lock is a mechanical or electronic device used to secure doors and prevent unauthorized access. They come in various types including deadbolts, knob locks, and smart locks.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1000&q=80',
    functions: ['Protecting', 'Fastening'],
    materials: ['Metal'],
    powerSource: 'Manual',
    portability: 'Fixed',
    sizeClass: 'Small',
    experienceLevel: 'Basic',
    priceTier: 'Low',
    riskLevel: 'Low',
    safetyWarnings: [],
    commonVariations: ['Deadbolt', 'Knob lock', 'Smart lock', 'Keypad'],
    tags: ['Security', 'Metal', 'Smart'],
    era: 'Industrial',
    funFacts: [
      'The first deadbolt lock was invented in 1873.',
      'Smart locks can be controlled remotely via smartphone apps.'
    ]
  },
  {
    id: 'thermostat',
    categoryId: 'household',
    subcategoryId: 'hvac',
    name: 'Thermostat',
    shortDesc: 'A device that regulates temperature in buildings.',
    description: 'A thermostat is a control device that monitors and regulates temperature in heating and cooling systems. Modern thermostats can be programmable or smart, learning user preferences.',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1000&q=80',
    functions: ['Measuring', 'Heating', 'Cooling'],
    materials: ['Plastic', 'Metal'],
    powerSource: 'Electric',
    portability: 'Fixed',
    sizeClass: 'Small',
    experienceLevel: 'Basic',
    priceTier: 'Medium',
    riskLevel: 'Low',
    safetyWarnings: ['Electrical hazard'],
    commonVariations: ['Mechanical', 'Programmable', 'Smart WiFi', 'Learning'],
    tags: ['Smart', 'Technology', 'Modern'],
    era: 'Modern',
    funFacts: [
      'The first thermostat was invented by Cornelius L. H. W. in 1620.',
      'Smart thermostats can save up to 15% on heating and cooling costs.'
    ]
  }
];

export function getCategoryById(id: string) {
  return CATEGORIES.find(c => c.id === id);
}

export function getSubcategoriesByCategoryId(categoryId: string) {
  return SUBCATEGORIES[categoryId] || [];
}

export function getObjectById(id: string) {
  return OBJECTS.find(o => o.id === id);
}

export function getObjectsByCategoryId(categoryId: string) {
  return OBJECTS.filter(o => o.categoryId === categoryId);
}

export function getObjectsBySubcategoryId(subcategoryId: string) {
  return OBJECTS.filter(o => o.subcategoryId === subcategoryId);
}
