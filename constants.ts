import { Product, RegionCuisine } from './types';

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Vitality Whey Protein (Chocolate)',
    category: 'Supplement',
    price: 2500,
    image: 'https://picsum.photos/200/200?random=1',
    recommendedFor: ['low-protein']
  },
  {
    id: 'p2',
    name: 'Plant Protein Isolate (Unflavored)',
    category: 'Supplement',
    price: 2800,
    image: 'https://picsum.photos/200/200?random=2',
    recommendedFor: ['low-protein', 'vegan']
  },
  {
    id: 'p3',
    name: 'Non-Slip Yoga Mat',
    category: 'Gear',
    price: 1200,
    image: 'https://picsum.photos/200/200?random=3',
    recommendedFor: ['active']
  },
  {
    id: 'p4',
    name: 'Streak Freeze (7 Days)',
    category: 'Digital',
    price: 299,
    image: 'https://picsum.photos/200/200?random=4',
    recommendedFor: ['streak-risk']
  },
  {
    id: 'p5',
    name: 'Resistance Bands Set',
    category: 'Gear',
    price: 800,
    image: 'https://picsum.photos/200/200?random=5',
    recommendedFor: ['strength']
  }
];

export const CUISINE_DEFAULTS: Record<RegionCuisine, string[]> = {
  [RegionCuisine.NorthIndian]: ['Paneer Butter Masala', 'Dal Tadka', 'Roti', 'Rajma Chawal'],
  [RegionCuisine.SouthIndian]: ['Sambar', 'Rasam', 'Idli', 'Dosa', 'Curd Rice'],
  [RegionCuisine.Mediterranean]: ['Greek Salad', 'Hummus Wrap', 'Grilled Chicken', 'Olive Oil Pasta'],
  [RegionCuisine.Continental]: ['Grilled Fish', 'Mashed Potatoes', 'Caesar Salad', 'Oatmeal']
};

export const COMMON_UNITS = [
  { label: 'Grams (g)', value: 'g' },
  { label: 'Small Katori (150ml)', value: 'katori_sm' },
  { label: 'Medium Katori (200ml)', value: 'katori_md' },
  { label: 'Large Katori (250ml)', value: 'katori_lg' },
  { label: 'Piece', value: 'pc' },
  { label: 'Tablespoon', value: 'tbsp' },
];
