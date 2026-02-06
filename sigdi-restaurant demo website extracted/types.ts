
export enum Category {
  APPETIZERS = 'Appetizers',
  TANDOOR = 'The Sigdi Tandoor',
  MAIN_COURSE = 'Main Course',
  BIRYANI = 'Biryani & Rice',
  DESSERTS = 'Desserts & Drinks'
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  isSignature?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface BusinessHours {
  day: string;
  hours: string;
}
