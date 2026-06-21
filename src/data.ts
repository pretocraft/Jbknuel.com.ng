import { Product, Testimonial, GalleryItem } from './types';

// Let's define the exact product images generated
const HERO_IMAGE = "/src/assets/images/hero_tipper_truck_1781461918911.jpg";
const SAND_IMAGE = "/src/assets/images/sharp_sand_product_1781461935339.jpg";
const GRANITE_IMAGE = "/src/assets/images/granite_product_1781461949753.jpg";
const TIMBER_IMAGE = "/src/assets/images/timber_planks_product_1781461962057.jpg";
const BLOCKS_IMAGE = "/src/assets/images/concrete_blocks_product_1781461976721.jpg";

export const PRODUCTS: Product[] = [
  // --- Category: Sand & Granite ---
  {
    id: 'prod-sharp-sand',
    name: 'Premium Sharp Sand',
    category: 'sand_granite',
    description: 'High-quality gritty sand perfectly washed, screened and free from clay or organic matter.',
    subDescription: 'Ideal for structural concrete casting, block molding, plastering, and high-strength mortar joints.',
    price: 180000,
    image: SAND_IMAGE,
    unit: 'per 20-Ton Tipper Truck',
    features: ['Direct site delivery from Epe', 'Optimal structural grit size', 'Very low clay content', 'Accurate weight loading']
  },
  {
    id: 'prod-filling-sand',
    name: 'Epe Red/Brown Foundation Filling Sand',
    category: 'sand_granite',
    description: 'High compaction earth filling sand mined from premium sedimentary layers.',
    subDescription: 'Excellent for leveling land, filling foundations, sub-base preparation, and general earthworks.',
    price: 95000,
    image: 'https://images.unsplash.com/photo-1578345218746-50a229b3d0f8?q=80&w=600&auto=format&fit=crop',
    unit: 'per 20-Ton Tipper Truck',
    features: ['High compaction index', 'No large debris or roots', 'Expedited site deliveries', 'Ideal for low-lying Lagos terrains']
  },
  {
    id: 'prod-granite-34',
    name: 'Crushed Granite Stone (3/4 Inch)',
    category: 'sand_granite',
    description: 'Premium machine-crushed structural granite stone aggregate with optimal fracture faces.',
    subDescription: 'Crucial for high-strength reinforced concrete beams, columns, suspended slabs, and road beds.',
    price: 380000,
    image: GRANITE_IMAGE,
    unit: 'per 20-Ton Tipper Truck',
    features: ['100% machine crushed native rock', 'Clean, dust-washed aggregates', 'High compressive resistance', 'Accurate cubic weight delivery']
  },

  // --- Category: Timber & Planks ---
  {
    id: 'prod-itara',
    name: 'Itara Structural Timber Planks',
    category: 'timber',
    description: 'Extremely resilient and heavy Nigerian wood planks, naturally seasoned for durability.',
    subDescription: 'The gold standard for structural roof frameworks, ceiling purlins, heavy formwork, and load-bearing scaffolds.',
    price: 2500,
    image: TIMBER_IMAGE,
    unit: 'per Plank (2" x 4" x 12\')',
    features: ['Straight and non-warped', 'Naturally insect resistant', 'Optimal moisture content', 'Excellent load performance']
  },
  {
    id: 'prod-afara',
    name: 'Afara Framing Planks',
    category: 'timber',
    description: 'Fine-grained, medium-density versatile hardwood board with superb joinery performance.',
    subDescription: 'Highly recommended for internal panel framing, custom cabinetry, structural templates, and furniture frameworks.',
    price: 3800,
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=600&auto=format&fit=crop',
    unit: 'per Plank (2" x 3" x 12\')',
    features: ['Easy to work and saw', 'Sanded and uniform cut', 'Excellent nailing grip', 'Lightweight yet structural']
  },
  {
    id: 'prod-teak',
    name: 'Premium Seasoned Nigerian Teak',
    category: 'timber',
    description: 'Elite luxury hardwood containing active natural oils that repel water, weathering, and decay.',
    subDescription: 'Luxurious building wood preferred for outer paneling, high-end visual doors, luxury wooden ceilings, and exterior decks.',
    price: 7200,
    image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?q=80&w=600&auto=format&fit=crop',
    unit: 'per Plank (2" x 6" x 12\')',
    features: ['High-value exotic teakwood', 'Exceptional water resistance', 'Gorgeous deep-golden grain', 'Decades-long durability']
  },

  // --- Category: Concrete Blocks ---
  {
    id: 'prod-block-9-hollow',
    name: '9-Inch Load-Bearing Hollow Block',
    category: 'blocks',
    description: 'Vibrated high-strength machine-molded 9-inch concrete hollow block using absolute sharp sand mix.',
    subDescription: 'Engineered for load-bearing external walls, industrial fence borders, and multi-story structural layouts.',
    price: 650,
    image: BLOCKS_IMAGE,
    unit: 'per Block (Direct Yard Price)',
    features: ['Machine vibrated for maximum density', 'Sharp sand & cement ratio: 1:6', 'Properly cured over 14 days', 'Zero hollow core cracks']
  },
  {
    id: 'prod-block-6-hollow',
    name: '6-Inch Partitioning Hollow Block',
    category: 'blocks',
    description: 'Vibrated lightweight block molded to precise dimensional metrics for quick non-structural partitioning.',
    subDescription: 'Perfect for internal bedroom walls, kitchen dividing boards, domestic compound projects, and internal framing.',
    price: 520,
    image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?q=80&w=600&auto=format&fit=crop',
    unit: 'per Block',
    features: ['Precise dimensions', 'Reduces dead building load', 'Superior sound insulation', 'Cured under shade wetness']
  },
  {
    id: 'prod-block-9-solid',
    name: '9-Inch Heavy Solid Block',
    category: 'blocks',
    description: 'Ultra-dense 100% solid concrete structural blocks cast under high corporate compression setting.',
    subDescription: 'Designed for retaining walls, building foundations, swamp-terrain construction, and blast-shield designs.',
    price: 850,
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop',
    unit: 'per Block',
    features: ['Strict high-sand structural density', 'Unmatched impact resistance', 'Water seepage protection', 'Used in foundational columns']
  },

  // --- Category: Cement ---
  {
    id: 'prod-dangote-cement',
    name: 'Dangote Cement 3X (Grade 42.5R)',
    category: 'cement',
    description: 'Nigeria\'s foremost premium Portland cement with Rapid Hardening formulation.',
    subDescription: 'Optimized for high-yield concrete casting, solid foundation binding, plastering, and block masonry.',
    price: 11500,
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600&auto=format&fit=crop',
    unit: 'per 50kg Bag',
    features: ['Direct factory dispatch options', 'Rapid early strength setting', 'Extreme durability performance', 'Meets NIS/ISO standards']
  },
  {
    id: 'prod-bua-cement',
    name: 'BUA Premium Cement (Grade 42.5N)',
    category: 'cement',
    description: 'Extremely popular high-performance Portland cement offering fantastic workability and supreme cohesion.',
    subDescription: 'Excellent for general-purpose concrete constructions, plastering, rendering, and structural masonry.',
    price: 11000,
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600&auto=format&fit=crop',
    unit: 'per 50kg Bag',
    features: ['Superb adhesive quality', 'Reduced cracking risk', 'Smooth finishing factor', 'Highly consistent blending']
  },

  // --- Category: General Building Materials ---
  {
    id: 'prod-iron-rebars',
    name: 'High-Tensile Steel Rebar Rods (16mm)',
    category: 'general',
    description: 'Local and imported high-performance deformed steel rebars for concrete tensile reinforcement.',
    subDescription: 'Crucial structural element for beams, columns, foundational rafts, and structural ceiling slabs.',
    price: 16500,
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=600&auto=format&fit=crop',
    unit: 'per Rod (12-Meter Length)',
    features: ['Standard building gauge size', 'Excellent weldability and bending', 'Superior rib-bond performance', 'Free Lagos-wide loading assistance']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Engr. Babatunde Alabi',
    role: 'Principal Structural Engineer',
    company: 'Alabi & Partners Construction Ltd',
    text: 'JKB NUEL ENTERPRISES has been our exclusive sand and granite supplier for the last three commercial projects in Epe and Lekki. Their deliveries are always exactly the ordered capacity, and the sharp sand is completely free from silt. A rare, high-integrity supplier in Lagos State.',
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Chief Mrs. Ndidi Okafor',
    role: 'Developer & CEO',
    company: 'Golden Brick Ests',
    text: 'Getting genuine Dangote cement and well-seasoned timber planks delivered to Epe fast was a headache until I partnered with JKB NUEL. Their WhatsApp checkout is extremely helpful, and they keep their word on pricing.',
    rating: 5
  },
  {
    id: 'test-3',
    name: 'Arc. Segun Ogunlana',
    role: 'Project Architect',
    company: 'Form & Space Studios',
    text: 'Fantastic block molding standard! We ordered 8,000 components of their 9-inch load-bearing hollow blocks. The curing was pristine, with zero wastage from breakage when offloaded. Truly premium concrete block suppliers.',
    rating: 5
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Heavy Tipper Truck Offloading Sharp Sand',
    category: 'Tipper Truck & Sand',
    image: HERO_IMAGE
  },
  {
    id: 'gal-2',
    title: 'Premium Sharp Sand Pile at Epe Depot',
    category: 'Sharp Sand',
    image: SAND_IMAGE
  },
  {
    id: 'gal-3',
    title: 'Crushed Granite Stone (3/4 Inch) Bulk Stock',
    category: 'Granite',
    image: GRANITE_IMAGE
  },
  {
    id: 'gal-4',
    title: 'Seasoned Hardwood Timber Planks Stacked',
    category: 'Timber Planks',
    image: TIMBER_IMAGE
  },
  {
    id: 'gal-5',
    title: 'Freshly Molded 9-Inch Solid Concrete Blocks',
    category: 'Concrete Blocks',
    image: BLOCKS_IMAGE
  },
  {
    id: 'gal-6',
    title: 'Dangote & BUA Cement Pallet Depot Room',
    category: 'Cement Bags',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'gal-7',
    title: 'Live Commercial Development Foundation casting under way',
    category: 'Construction Sites',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'gal-8',
    title: 'High Compactor filling sand site delivery',
    category: 'Tipper Truck & Sand',
    image: 'https://images.unsplash.com/photo-1578345218746-50a229b3d0f8?q=80&w=800&auto=format&fit=crop'
  }
];

export const WHY_CHOOSE_US = [
  {
    title: 'Quality Assured Materials',
    description: 'We source sand directly from clean Epe beds, granite from premium quarry stations, and timber seasoned to structural perfection.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Reliable Fleet Delivery',
    description: 'Deploying robust 15-Ton & 20-Ton tipper trucks to ensure safe, on-schedule materials offloading directly at your construction coordinates.',
    icon: 'Truck'
  },
  {
    title: 'Highly Competitive Price',
    description: 'Direct-to-quarry rates and direct yard brick manufacturing. No middleman fees, saving heavy cost margins on massive civil builds.',
    icon: 'Naira' // Custom Gold Slashed Naira 
  },
  {
    title: 'Vibrated Block Durability',
    description: 'All concrete blocks molded in our yards are machine-vibrated and water-cured over 14 days to prevent core structural decay.',
    icon: 'Activity'
  },
  {
    title: '24/7 Professional Support',
    description: 'Our WhatsApp and hotline responders are construction-literate, ready to assist site managers with volume calculations.',
    icon: 'UserCheck'
  }
];
