export interface Testimonial {
  id: string;
  name: string;
  review: string;
  rating: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: 'Drinks' | 'Mains' | 'Starters';
}
