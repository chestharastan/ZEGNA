/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, SuitCustomization } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Österlen Trench Coat',
    category: 'mens',
    subCategory: 'Outerwear',
    price: 6800, // SEK (similar to Stroms)
    originalPrice: 8500,
    description: 'A masterpiece of classic outerwear. Crafted in Borås from premium double-weave organic cotton twill with a weather-repellent finish, horn buttons, and a removable storm flap.',
    details: [
      '100% Organic Cotton Twill',
      'Water and wind resistant weave',
      'Removable belt and storm collar',
      'Authentic horn button details',
      'Made in Sweden at our textile atelier'
    ],
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800',
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=800'
    ],
    sizes: ['46', '48', '50', '52', '54'],
    colors: [
      { name: 'Classic Sand', hex: '#d2b48c' },
      { name: 'Midnight Navy', hex: '#1a2436' }
    ],
    rating: 4.9,
    isFeatured: true,
    isNew: true
  },
  {
    id: 'p2',
    name: 'Svea Cashmere Overcoat',
    category: 'womens',
    subCategory: 'Outerwear',
    price: 8900,
    description: 'An elegant long-line overcoat in an ultra-soft cashmere and virgin wool blend. Features hand-stitched borders, a relaxed drape silhouette, and deep slip pockets for comfort.',
    details: [
      '80% Virgin Wool, 20% Mongolian Cashmere',
      'Hand-stitched tailoring lines (AMF)',
      'Relaxed wrap cut with matching belt',
      'Double face satin sleeve lining',
      'Responsibly sourced wool'
    ],
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800',
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=800'
    ],
    sizes: ['34', '36', '38', '40', '42'],
    colors: [
      { name: 'Oatmeal Melange', hex: '#ded4c8' },
      { name: 'Charcoal Black', hex: '#2c2c2c' }
    ],
    rating: 5.0,
    isFeatured: true
  },
  {
    id: 'p3',
    name: 'Visby Merino Turtleneck',
    category: 'mens',
    subCategory: 'Knitwear',
    price: 1800,
    description: 'Knitted from extrafine, 12-gauge Italian merino wool. Provides optimal thermal regulation with a silky finish, making it the perfect layering piece under our atelier blazers.',
    details: [
      '100% Extrafine Merino Wool (12 Gauge)',
      'Sourced from Zegna Baruffa, Italy',
      'Ribbed collar, cuffs and hem',
      'Hypoallergenic and breathable',
      'Fully fashioned knitting technique'
    ],
    image: 'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?q=80&w=800',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Earthy Charcoal', hex: '#444444' },
      { name: 'Soft Cream', hex: '#fbf8f3' },
      { name: 'Forest Moss', hex: '#3b4d40' }
    ],
    rating: 4.8,
    isNew: true
  },
  {
    id: 'p4',
    name: 'Skåne Mulberry Silk Blouse',
    category: 'womens',
    subCategory: 'Shirts',
    price: 2400,
    description: 'A timeless drape shirt crafted from 22-momme heavy Mulberry silk. Features a subtle pearl sheen, concealed buttons, and French cuffs for elevated elegance.',
    details: [
      '100% Mulberry Silk (22-Momme Luxury)',
      'Hypoallergenic and naturally temperature-regulating',
      'French cuffs with subtle pearl buttoning',
      'Concealed placket with genuine mother-of-pearl buttons',
      'Dry clean recommended'
    ],
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800'
    ],
    sizes: ['34', '36', '38', '40', '42'],
    colors: [
      { name: 'Pearl Bone', hex: '#fcfaf2' },
      { name: 'Midnight Charcoal', hex: '#1c1c1e' }
    ],
    rating: 4.7
  },
  {
    id: 'p5',
    name: 'Gothenburg Tweed Blazer',
    category: 'mens',
    subCategory: 'Tailoring',
    price: 5200,
    description: 'Our signature tailored jacket, detailed in beautiful rich herringbone wool. Designed with patch pockets for a relaxed Scandinavian touch on classic English tailoring.',
    details: [
      '100% British Wool Tweed',
      'Herringbone pattern with rich hazel highlights',
      'Unstructured shoulders for a natural drape',
      'Half-canvas internal construction',
      'Dual rear vents and signature bronze buttons'
    ],
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800'
    ],
    sizes: ['46', '48', '50', '52', '54', '56'],
    colors: [
      { name: 'Hazel Herringbone', hex: '#8b7d6c' },
      { name: 'Slate Herringbone', hex: '#5c636e' }
    ],
    rating: 4.9,
    isFeatured: true
  },
  {
    id: 'p6',
    name: 'Bohuslän Cable knit Sweater',
    category: 'womens',
    subCategory: 'Knitwear',
    price: 2100,
    description: 'Chunky, hand-loomed cable knit sweater inspired by the coastal heritage of the Bohuslän archipelago. Made from local Swedish organic wool, offering extreme warmth and rustic charm.',
    details: [
      '100% Locally Sourced Swedish Organic Wool',
      'Traditional heavy cable knit structure',
      'Mock neck and dropped shoulders for cozy fitting',
      'Naturally lanolin-treated for light weather repellency',
      'Undyed wool displaying natural sheep wool shade variance'
    ],
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Raw Ecru', hex: '#f3eedf' },
      { name: 'Stone Grey', hex: '#a6a29a' }
    ],
    rating: 4.8
  },
  {
    id: 'p7',
    name: 'Malmö Leather Weekender',
    category: 'accessories',
    subCategory: 'Bags',
    price: 4900,
    description: 'Designed for short travels and city escapes. Handcrafted in a small tannery in Småland using full-grain, vegetable-tanned Swedish calfskin. Ages to a gorgeous golden patina.',
    details: [
      'Full-grain, vegetable-tanned Swedish leather',
      'Solid brass heavy hardware and Japanese YKK zipper',
      'Reinforced handles and removable canvas shoulder strap',
      'Inner laptop sleeve (up to 16") and quick-access passport slot',
      'Sized strictly to premium flight carry-on specifications'
    ],
    image: 'https://images.unsplash.com/photo-1513481415017-da1135cb40b5?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1513481415017-da1135cb40b5?q=80&w=800'
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Cognac Leather', hex: '#8a4f2a' },
      { name: 'Sartorial Black', hex: '#121212' }
    ],
    rating: 5.0,
    isFeatured: true,
    isNew: true
  },
  {
    id: 'p8',
    name: 'Aura Brushed Cashmere Scarf',
    category: 'accessories',
    subCategory: 'Scarves',
    price: 1200,
    description: 'An exquisitely soft scarf constructed of pure Himalayan cashmere. Gently brushed with local organic teasel heads to create a luxurious water-ripple finish.',
    details: [
      '100% Himalayan Grade-A Cashmere',
      'Teasel-brushed ripple texture',
      'Generous sizing (180 x 35 cm) with hand-twisted fringes',
      'Whisper-weight yet immensely warm',
      'Unisex silhouette and style'
    ],
    image: 'https://images.unsplash.com/photo-1589756823855-edd104866411?q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1589756823855-edd104866411?q=80&w=800'
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Soft Camel', hex: '#c5a059' },
      { name: 'Sage Grey', hex: '#8f978e' },
      { name: 'Deep Navy', hex: '#162235' }
    ],
    rating: 4.9
  }
];

export const TAILORING_FABRICS = [
  {
    id: 'f1',
    name: 'Super 130s Midnight Navy',
    material: '100% Extra Fine Merino Wool',
    color: 'Midnight Navy',
    hex: '#162030',
    price: 12500,
    image: 'https://images.unsplash.com/photo-1593032465175-481ac7f401a0?q=80&w=800',
    description: 'Our most sought-after Italian fabric. Breathable, structured, and featuring a micro-texture with natural stretch for daily corporate excellence.'
  },
  {
    id: 'f2',
    name: 'Huddersfield Charcoal Flannel',
    material: '100% British Flannel Wool',
    color: 'Charcoal Herringbone',
    hex: '#2e2f33',
    price: 13900,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800',
    description: 'A robust flannel with rich depth and fuzzy hand feel. Perfect for crisp Scandinavian autumn and winter seasons, providing outstanding warmth.'
  },
  {
    id: 'f3',
    name: 'Loro Piana Camel Gold',
    material: '90% Virgin Wool, 10% Cashmere',
    color: 'Sartorial Camel',
    hex: '#bd9e7b',
    price: 15500,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800',
    description: 'Ultra-luxurious blend with a brilliant drape and unparalleled softness. Ideal for modern deconstructed blazers and winter trench suits.'
  },
  {
    id: 'f4',
    name: 'Bespoke Tuxedo Barathea Black',
    material: '100% Wool Weave',
    color: 'Absolute Black',
    hex: '#0a0a0a',
    price: 14500,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800',
    description: 'A traditional, tightly woven heavy barathea cloth with a rich matte texture that absorbs light, creating a deep obsidian shade.'
  }
];

export const JACKET_STYLES = [
  { id: 'j1', name: 'Single-Breasted 2-Button', description: 'The modern elegant standard. Flatters all physiques with a high, structured button stance.', price: 0 },
  { id: 'j2', name: 'Double-Breasted 6-Button', description: 'Bold architectural tailoring. Peak lapel stance with 6 hand-wound horn buttons for true visual depth.', price: 1200 }
];

export const LAPEL_STYLES = [
  { id: 'l1', name: 'Notch Lapel', description: 'The timeless standard. Refined 8.5cm width, suitable for any business or casual occasion.' },
  { id: 'l2', name: 'Peak Lapel', description: 'Tailoring statement. Sweeping upward angles that expand shoulders and add dramatic flair.' },
  { id: 'l3', name: 'Shawl Lapel', description: 'Continuous flowing collar in soft satin. Uncompromising standard for gala dinners and black-tie evenings.' }
];

export const LININGS = [
  { id: 'li1', name: 'Amber Copper Bemberg', hex: '#b36d3e', price: 0 },
  { id: 'li2', name: 'Midnight Jacquard', hex: '#11223e', price: 400 },
  { id: 'li3', name: 'Nordic Forest Green', hex: '#1e3328', price: 0 },
  { id: 'li4', name: 'Royal Crimson Silk', hex: '#8a0f12', price: 800 }
];

export const BUTTONS = [
  { id: 'b1', name: 'Genuine Italian Horn (Dark Tan)', price: 0 },
  { id: 'b2', name: 'Mother of Pearl (Smoky Silver)', price: 600 },
  { id: 'b3', name: 'Hand-burnished Brass Crest', price: 800 }
];

export const HERITAGE_TIMELINE = [
  {
    year: '1910',
    title: 'The Inception',
    description: 'Ermenegildo Zegna founds his wool mill (Lanificio Zegna) in Trivero, Piedmont, with the dream of creating the finest quality luxury fabrics in the world.'
  },
  {
    year: '1938',
    title: 'The Global Expansion',
    description: 'Zegna begins exporting its world-renowned premium fabrics to international markets, establishing a worldwide standard of elite menswear textiles.'
  },
  {
    year: '1968',
    title: 'The Sartorial Evolution',
    description: 'Launching the first fully finished luxury ready-to-wear collections, establishing Zegna’s signature silhouette of unstructured Italian elegance.'
  },
  {
    year: 'Present Day',
    title: 'The Digital Atelier',
    description: 'Zegna enters the modern digital era, merging interactive custom tailoring with over a century of fabric mastery for discerning eyes globally.'
  }
];

export const SAMPLE_LOOKBOOK = [
  {
    id: 'lb1',
    title: 'Archipelago Mist',
    subtitle: 'Fall/Winter 2026',
    description: 'Earthy charcoal knits and heavy sand twill coats. Capturing the cold ocean mist, raw winds, and majestic granite cliffs of Sweden’s west coast.',
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=1200',
    products: ['p1', 'p3', 'p8']
  },
  {
    id: 'lb2',
    title: 'Sartorial Dawn',
    subtitle: 'The Tailor Library',
    description: 'Precision-cut double breasted wools, custom-woven silks, and textured hazel tweeds for the modern metropolitan gentleman.',
    image: 'https://images.unsplash.com/photo-1593032465175-481ac7f401a0?q=80&w=1200',
    products: ['p5', 'p7']
  },
  {
    id: 'lb3',
    title: 'Nordic Cashmere Haven',
    subtitle: 'Womenswear Core',
    description: 'Enveloping, drape-cut coats in thick cashmere oatmeal, paired with fluid Mulberry silk. Simple modern shapes representing silent luxury.',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1200',
    products: ['p2', 'p4', 'p6']
  }
];
