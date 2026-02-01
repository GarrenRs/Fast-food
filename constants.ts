import { MenuItem, Category } from './types';
import { Pizza, Sandwich, Ham, Utensils, Coffee } from 'lucide-react';

export const CATEGORIES: { id: Category; label: string; icon: any }[] = [
  { id: 'pizza', label: 'بيتزا', icon: Pizza },
  { id: 'burger', label: 'برغر', icon: Ham },
  { id: 'sandwich', label: 'سندويتشات', icon: Sandwich },
  { id: 'plate', label: 'أطباق', icon: Utensils },
  { id: 'drinks', label: 'مشروبات', icon: Coffee },
];

export const MENU_ITEMS: MenuItem[] = [
  // Pizza
  {
    id: 1,
    name: 'بيتزا سوبريم',
    description: 'صلصة طماطم، جبنة موزاريلا، فلفل، زيتون، بصل، بيبروني',
    price: 1200,
    category: 'pizza',
    image: 'https://picsum.photos/400/300?random=1',
    calories: 1200
  },
  {
    id: 2,
    name: 'بيتزا مارغريتا',
    description: 'صلصة طماطم إيطالية أصلية مع طبقة غنية من جبنة الموزاريلا',
    price: 900,
    category: 'pizza',
    image: 'https://picsum.photos/400/300?random=2',
    calories: 900
  },
  {
    id: 3,
    name: 'بيتزا دجاج باربيكيو',
    description: 'قطع دجاج مشوية، صلصة باربيكيو، بصل أحمر',
    price: 1350,
    category: 'pizza',
    image: 'https://picsum.photos/400/300?random=3',
    calories: 1100
  },
  
  // Burgers
  {
    id: 4,
    name: 'كلاسيك برغر',
    description: 'قطعة لحم بقري صافي، خس، طماطم، جبنة شيدر',
    price: 650,
    category: 'burger',
    image: 'https://picsum.photos/400/300?random=4',
    calories: 750
  },
  {
    id: 5,
    name: 'دبل تشيز برغر',
    description: 'قطعتين لحم، شريحتين جبنة، صوص خاص',
    price: 950,
    category: 'burger',
    image: 'https://picsum.photos/400/300?random=5',
    calories: 1050
  },
  {
    id: 6,
    name: 'كريسبي تشيكن',
    description: 'دجاج مقرمش حار، مايونيز، خس',
    price: 600,
    category: 'burger',
    image: 'https://picsum.photos/400/300?random=6',
    calories: 800
  },

  // Sandwiches
  {
    id: 7,
    name: 'فاهيتا دجاج',
    description: 'دجاج متبل، فلفل ألوان، بصل، جبنة في خبز باجيت',
    price: 550,
    category: 'sandwich',
    image: 'https://picsum.photos/400/300?random=7',
    calories: 600
  },
  {
    id: 8,
    name: 'فيليه ستيك',
    description: 'شرائح لحم ستيك، مشروم، صوص ديمي جلاس',
    price: 700,
    category: 'sandwich',
    image: 'https://picsum.photos/400/300?random=8',
    calories: 650
  },

  // Plates
  {
    id: 9,
    name: 'طبق شاورما عربي',
    description: 'شاورما دجاج، بطاطس، ثومية، مخلل، خبز عربي',
    price: 1100,
    category: 'plate',
    image: 'https://picsum.photos/400/300?random=9',
    calories: 950
  },
  {
    id: 10,
    name: 'كريسبي ستربس',
    description: '5 قطع دجاج مقرمش، بطاطس، كول سلو',
    price: 1000,
    category: 'plate',
    image: 'https://picsum.photos/400/300?random=10',
    calories: 900
  },

  // Drinks
  {
    id: 11,
    name: 'بيبسي',
    description: 'علبة 330 مل',
    price: 150,
    category: 'drinks',
    image: 'https://picsum.photos/400/300?random=11',
    calories: 140
  },
  {
    id: 12,
    name: 'عصير برتقال طازج',
    description: 'بدون سكر مضاف',
    price: 300,
    category: 'drinks',
    image: 'https://picsum.photos/400/300?random=12',
    calories: 120
  }
];