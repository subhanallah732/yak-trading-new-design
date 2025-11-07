import man_jecket from "@/assets/man_jacket.jpeg"
import jeans_pent from "@/assets/jeans_pent.jpeg"
import men_shirt from "@/assets/men_Shirt.jpeg"
import dress_pent from "@/assets/dress_pent.jpeg"
import color_shirt from "@/assets/color_shirt.jpeg"
import t_shirt from "@/assets/t_shirt.jpeg"
import white_mix from "@/assets/white_mix.jpeg"
import children_mix from "@/assets/children_mix.jpeg"
import ladies_mix from "@/assets/ladies_mix.jpeg"
import hand_bags from "@/assets/hand_bag.jpeg"


import linen_bales from "@/assets/linen_new.jpeg"
import pair_shoes from "@/assets/pair_shoes.jpeg"
import credential_bales from "@/assets/credential_new.jpeg"
import single_shoes from "@/assets/single_shoes.jpeg"
import mix_accessories from "@/assets/mix_accessories.jpeg"


import new_blanket from "@/assets/new_blanket.jpeg"
import new_curtain from "@/assets/new_certain.jpeg"
import adult_zipper_jacket from "@/assets/adult_zipper_jacket.jpeg"
import duck_down_jacket from "@/assets/duck_down_jacket.jpeg"


import mix_clothing from "@/assets/mix_clothing.jpeg"
import bedding from "@/assets/bedding.jpeg"
import bric_a_brac from "@/assets/bric_a_brac.jpeg"
import electronic from "@/assets/electronic.jpeg"


import uk_category from "@/assets/uk_category.jpeg"
import usa_category from "@/assets/usa_category.jpeg"
import china_korea_category from "@/assets/china_korea_category.jpeg"
import dubai_category from "@/assets/dubai_categoru.jpeg"
import europe from "@/assets/europe_category.jpeg"


import europe_packing from "@/assets/europe_packing.jpeg"
import china_korea_packing from "@/assets/china_korea_packing.jpeg"
import uk_packing from "@/assets/uk_packing.jpeg"
import usa_packing from "@/assets/usa_packing.jpeg"


export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  price: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
}
export const products: Product[] = [
  // ==================== EUROPE ====================
  {
    id: '1',
    name: 'Jeans Pants',
    category: 'europe',
    description: 'Durable denim jeans for everyday wear',
    image: jeans_pent.src,
    price: '$60/kg'
  },
  {
    id: '2',
    name: 'Dress Pants',
    category: 'europe',
    description: 'Stylish formal pants for men and women',
    image: dress_pent.src,
    price: '$55/kg'
  },
  {
    id: '3',
    name: 'Shirt',
    category: 'europe',
    description: 'Premium quality shirts in various styles',
    image: men_shirt.src,
    price: '$50/kg'
  },
  {
    id: '4',
    name: 'Color Shirt',
    category: 'europe',
    description: 'Mixed color casual shirts for men and women',
    image: color_shirt.src,
    price: '$52/kg'
  },
  {
    id: '5',
    name: 'T Shirt',
    category: 'europe',
    description: 'Soft and comfortable cotton T-shirts',
    image: t_shirt.src,
    price: '$45/kg'
  },
  {
    id: '6',
    name: 'White Mix',
    category: 'europe',
    description: 'Assorted white clothing mix',
    image: white_mix.src,
    price: '$48/kg'
  },
  {
    id: '7',
    name: 'Children Mix',
    category: 'europe',
    description: 'Mixed children clothing and outfits',
    image: children_mix.src,
    price: '$40/kg'
  },
  {
    id: '8',
    name: 'Ladies Mix',
    category: 'europe',
    description: 'Mixed ladies clothing items and styles',
    image: ladies_mix.src,
    price: '$55/kg'
  },
  {
    id: '9',
    name: 'Hand Bags',
    category: 'europe',
    description: 'Stylish handbags for all occasions',
    image: hand_bags.src,
    price: '$85/kg'
  },
  {
    id: '24',
    name: 'Europe Packing',
    category: 'europe',
    description: 'Special packing services for Europe-bound products',
    image: europe_packing.src,
    price: '$15/kg'
  },

  // ==================== USA ====================
  {
    id: '10',
    name: 'Linen Bales',
    category: 'usa',
    description: 'Bulk linen bales for multiple uses',
    image: linen_bales.src,
    price: '$30/kg'
  },
  {
    id: '11',
    name: 'Pair Shoes',
    category: 'usa',
    description: 'Quality paired shoes in assorted styles',
    image: pair_shoes.src,
    price: '$90/kg'
  },
  {
    id: '12',
    name: 'Single Shoes',
    category: 'usa',
    description: 'Single shoe mix from various brands',
    image: single_shoes.src,
    price: '$40/kg'
  },
  {
    id: '13',
    name: 'Credential Bales',
    category: 'usa',
    description: 'Original credential clothing bales',
    image: credential_bales.src,
    price: '$70/kg'
  },
  {
    id: '14',
    name: 'Mix Accessories',
    category: 'usa',
    description: 'Assorted accessories including belts, caps, and scarves',
    image: mix_accessories.src,
    price: '$35/kg'
  },
  {
    id: '27',
    name: 'USA Packing',
    category: 'usa',  
    description: 'Special packing services for USA-bound products',
    image: usa_packing.src,
    price: '$15/kg'
  },

  // ==================== CHINA & KOREA ====================
  {
    id: '15',
    name: 'New Blanket',
    category: 'china-korea',
    description: 'Brand new high-quality blankets',
    image: new_blanket.src,
    price: '$60/kg'
  },
  {
    id: '16',
    name: 'New Curtain',
    category: 'china-korea',
    description: 'Fresh and stylish curtain sets',
    image: new_curtain.src,
    price: '$50/kg'
  },
  // {
  //   id: '17',
  //   name: 'HHR',
  //   category: 'china-korea',
  //   description: 'High-quality household reusable items',
  //   image: "hhr.src",
  //   price: '$25/kg'
  // },
  
  {
    id: '18',
    name: 'Adult Zipper Jacket',
    category: 'china-korea',
    description: 'Warm zipper jackets for adults',
    image: adult_zipper_jacket.src,
    price: '$65/kg'
  },
  {
    id: '19',
    name: 'Duck Down Jacket',
    category: 'china-korea',
    description: 'Premium duck down jackets',
    image: duck_down_jacket.src,
    price: '$85/kg'
  },
  {
    id: '25',
    name: 'China & Korea Packing',
    category: 'china-korea',
    description: 'Special packing services for China & Korea-bound products',
    image: china_korea_packing.src,
    price: '$15/kg'
  },

  // ==================== UK ====================
  {
    id: '20',
    name: 'Mix Clothing (Full Loads)',
    category: 'uk',
    description: 'Full load of assorted mixed clothing items',
    image: mix_clothing.src,
    price: '$50/kg'
  },
  {
    id: '21',
    name: 'Bedding (Full Loads)',
    category: 'uk',
    description: 'Complete bedding sets in full load packages',
    image: bedding.src,
    price: '$45/kg'
  },
  {
    id: '22',
    name: 'Bric a Brac (House Hold Stuff)',
    category: 'uk',
    description: 'Various household bric-a-brac items',
    image: bric_a_brac.src,
    price: '$35/kg'
  },
  {
    id: '23',
    name: 'Electronic',
    category: 'uk',
    description: 'Assorted electronic items and gadgets',
    image: electronic.src,
    price: '$80/kg'
  },
  {
    id: '26',
    name: 'UK Packing',
    category: 'uk',
    description: 'Special packing services for UK-bound products',
    image: uk_packing.src,
    price: '$15/kg'
  }
  
];


export const categories: Category[] = [
  {
    id: 'europe',
    name: 'Europe',
    slug: 'europe',
    description: 'Products sourced from Europe',
    image: europe.src
  },
  {
    id: 'usa',
    name: 'USA',
    slug: 'usa',
    description: 'Products sourced from the USA',
    image: usa_category.src
  },
  {
    id: 'china-korea',
    name: 'China & Korea',
    slug: 'china-korea',
    description: 'Products from China and Korea',
    image: china_korea_category.src
  },
  {
    id: 'uk',
    name: 'UK',
    slug: 'uk',
    description: 'Products sourced from the UK',
    image: uk_category.src
  },
  {
    id: 'dubai',
    name: 'Dubai',
    slug: 'dubai',
    description: 'Products sourced from Dubai',
    image: dubai_category.src
  }
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(cat => cat.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter(product => product.category === categorySlug);
}

export function getProductById(id: string): Product | undefined {
  return products.find(product => product.id === id);
}
