export const INITIAL_PRODUCTS = [
  {
    productId: 'prod-1',
    name: 'Minimalist Ceramic Pour-Over Set',
    category: 'Home & Living',
    price: 68,
    originalPrice: 85,
    rating: 4.9,
    reviewCount: 124,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
    description: 'Crafted from matte porcelain with a natural walnut wood collar, this pour-over set delivers a clean, sediment-free brew while elevating your kitchen aesthetic.',
    features: [
      'Heat-resistant borosilicate glass carafe',
      'Reusable stainless steel mesh micro-filter',
      'Ergonomic, heat-insulated walnut wood grip',
      'Dishwasher safe (carafe and dripper)'
    ],
    colors: ['Matte White', 'Charcoal Black', 'Sage Green'],
    inStock: true,
    isBestSeller: true,
    reviews: [
      { id: 'rev-1', author: 'Elena Rostova', rating: 5, date: '2 days ago', comment: 'Absolute masterpiece on my kitchen counter. Brews the smoothest morning coffee.' },
      { id: 'rev-2', author: 'Marcus Chen', rating: 5, date: '1 week ago', comment: 'The walnut collar feels incredible and prevents any burns. Worth every penny.' }
    ]
  },
  {
    productId: 'prod-2',
    name: 'Acoustic Wood Wireless Speaker',
    category: 'Tech & Audio',
    price: 195,
    originalPrice: 220,
    rating: 4.8,
    reviewCount: 98,
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80',
    description: 'A harmonious blend of acoustic engineering and sustainable timber. Delivers rich, room-filling sound with deep bass and crystal-clear highs.',
    features: [
      'Hand-crafted solid walnut and ash casing',
      'Bluetooth 5.3 with lossless aptX audio codec',
      '24-hour battery life on a single charge',
      'USB-C fast charging and auxiliary input'
    ],
    colors: ['Natural Walnut', 'Light Ash', 'Ebonized Oak'],
    inStock: true,
    isNew: true,
    reviews: [
      { id: 'rev-3', author: 'Sarah Jenkins', rating: 5, date: '3 days ago', comment: 'Sound quality is breathtaking and it looks like a piece of modern art.' }
    ]
  },
  {
    productId: 'prod-3',
    name: 'Organic Cashmere Lounge Hoodie',
    category: 'Apparel',
    price: 145,
    rating: 4.9,
    reviewCount: 215,
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80',
    description: 'Spun from the finest Mongolian cashmere, this relaxed-fit hoodie offers unmatched softness, warmth, and effortless everyday luxury.',
    features: [
      '100% Grade-A Mongolian cashmere (2-ply)',
      'Relaxed drop-shoulder silhouette',
      'Ribbed cuffs and hem for shape retention',
      'Responsibly sourced and ethically certified'
    ],
    colors: ['Oatmeal', 'Heather Grey', 'Midnight Navy', 'Camel'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    inStock: true,
    isBestSeller: true,
    reviews: [
      { id: 'rev-4', author: 'Liam Vance', rating: 5, date: 'Yesterday', comment: 'The softest fabric I have ever worn. I never want to take it off.' }
    ]
  },
  {
    productId: 'prod-4',
    name: 'Architectural Brass Desk Lamp',
    category: 'Home & Living',
    price: 120,
    originalPrice: 150,
    rating: 4.7,
    reviewCount: 64,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1534349762230-10cadf05cf8e?auto=format&fit=crop&w=800&q=80',
    description: 'Inspired by mid-century industrial design, featuring brushed solid brass construction and an adjustable arm for precision task lighting.',
    features: [
      'Brushed solid brass with protective lacquer',
      'Dimmable touch sensor switch on base',
      'Energy-efficient integrated warm LED bulb',
      'Weighted base with felt scratch protection'
    ],
    colors: ['Brushed Brass', 'Matte Black', 'Polished Chrome'],
    inStock: true,
    reviews: [
      { id: 'rev-5', author: 'David K.', rating: 4, date: '2 weeks ago', comment: 'Stunning accent light for my home office desk.' }
    ]
  },
  {
    productId: 'prod-5',
    name: 'Nomad Leather Weekender Bag',
    category: 'Lifestyle',
    price: 285,
    rating: 5.0,
    reviewCount: 82,
    image: 'https://images.unsplash.com/photo-1545232979-fbf802c295ce?auto=format&fit=crop&w=800&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    description: 'Handcrafted from full-grain vegetable-tanned leather that develops a magnificent patina over time. Sized perfectly for overhead cabin bins.',
    features: [
      'Full-grain Tuscan cowhide leather',
      'Solid brass hardware and YKK Excella zippers',
      'Water-resistant canvas interior lining',
      'Includes detachable padded shoulder strap'
    ],
    colors: ['Cognac Brown', 'Espresso', 'Slate Black'],
    inStock: true,
    isBestSeller: true,
    reviews: [
      { id: 'rev-6', author: 'Claire Dupont', rating: 5, date: '3 weeks ago', comment: 'Took this on a 4-day trip to Paris. Received countless compliments at the airport.' }
    ]
  },
  {
    productId: 'prod-6',
    name: 'Ergonomic Mechanical Keyboard',
    category: 'Tech & Audio',
    price: 160,
    rating: 4.9,
    reviewCount: 143,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80',
    description: 'Precision-engineered wireless mechanical keyboard with hot-swappable switches, CNC aluminum chassis, and sublime acoustics.',
    features: [
      'Gasket-mounted plate design for cushioned typing feel',
      'Custom linear mechanical switches (factory lubricated)',
      'Tri-mode connectivity: Bluetooth 5.1, 2.4GHz wireless, USB-C',
      'PBT dye-sublimated keycaps in minimalist grey'
    ],
    colors: ['Silver Aluminum', 'Space Grey', 'Anodized Rose Gold'],
    inStock: true,
    isNew: true,
    reviews: [
      { id: 'rev-7', author: 'Alex Turner', rating: 5, date: '4 days ago', comment: 'Typing feels like typing on clouds. Sound profile is creamy and satisfying.' }
    ]
  },
  {
    productId: 'prod-7',
    name: 'Botanical Linen Duvet Cover Set',
    category: 'Home & Living',
    price: 190,
    originalPrice: 230,
    rating: 4.8,
    reviewCount: 110,
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=800&q=80',
    description: 'Woven from 100% French flax linen, stonewashed for supreme softness. Naturally breathable to keep you cool in summer and cozy in winter.',
    features: [
      '100% French flax linen grown without artificial irrigation',
      'Stonewashed for lived-in softness from night one',
      'Internal corner ties and concealed coconut shell buttons',
      'Includes duvet cover and two matching pillow shams'
    ],
    colors: ['Flax Natural', 'Olive Branch', 'Charcoal', 'Washed White'],
    sizes: ['Full / Queen', 'King / California King'],
    inStock: true,
    reviews: [
      { id: 'rev-8', author: 'Jessica Miller', rating: 5, date: '1 month ago', comment: 'Transforms the bedroom into a luxury boutique hotel.' }
    ]
  },
  {
    productId: 'prod-8',
    name: 'Matte Ceramic Plant Vessel',
    category: 'Home & Living',
    price: 45,
    rating: 4.6,
    reviewCount: 45,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=800&q=80',
    description: 'Sculptural terracotta planter finished in a tactile matte white glaze with an integrated drainage dish for healthy houseplants.',
    features: [
      'High-fired durable terracotta clay',
      'Removable catch saucer protects tabletops',
      'Minimalist ribbed textural pattern',
      'Ideal for succulents, monsteras, and herbs'
    ],
    colors: ['Matte White', 'Terracotta Clay', 'Warm Stone'],
    inStock: true,
    reviews: [
      { id: 'rev-9', author: 'Tom Hardy', rating: 5, date: '2 weeks ago', comment: 'Clean lines and heavy quality.' }
    ]
  }
];
