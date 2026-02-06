
import { Category, MenuItem, BusinessHours, Testimonial } from './types';

export const RESTAURANT_NAME = "Sigdi Restaurant";
export const PHONE_NUMBER = "08421522205";
export const ADDRESS = "Manik Chowkh, Heaven Galaxy, Vijapur Ves, Main Rd, near Vijapur Ves Road, Solapur, Maharashtra 413002";
export const EMAIL = "hello@sigdirestaurant.com";

export const BUSINESS_HOURS: BusinessHours[] = [
  { day: "Monday - Thursday", hours: "11:00 AM - 11:00 PM" },
  { day: "Friday - Sunday", hours: "11:00 AM - 12:00 AM" }
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "1",
    name: "Murgh Malai Kebab",
    description: "Tender chicken morsels marinated in cream, cheese, and hints of cardamom, grilled over charcoal.",
    price: 380,
    category: Category.TANDOOR,
    image: "https://images.unsplash.com/photo-1599481238640-4c1288750d7a?q=80&w=800",
    isSignature: true
  },
  {
    id: "2",
    name: "Paneer Sigdi Special",
    description: "Slow-cooked cottage cheese in a rich, smoky tomato gravy with secret house spices.",
    price: 320,
    category: Category.MAIN_COURSE,
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=800",
    isSignature: true
  },
  {
    id: "3",
    name: "Lucknowi Mutton Biryani",
    description: "Fragrant long-grain basmati rice layered with succulent mutton and aromatic saffron.",
    price: 550,
    category: Category.BIRYANI,
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=800",
    isSignature: true
  },
  {
    id: "4",
    name: "Galouti Kebab",
    description: "Melt-in-your-mouth minced meat kebabs with 160 aromatic spices.",
    price: 450,
    category: Category.APPETIZERS,
    image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=800"
  },
  {
    id: "5",
    name: "Dal Sigdi",
    description: "Our signature black lentils, slow-cooked for 24 hours on a gentle Sigdi flame.",
    price: 280,
    category: Category.MAIN_COURSE,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800",
    isSignature: true
  },
  {
    id: "6",
    name: "Shahi Tukda",
    description: "Deep-fried bread soaked in cardamom-infused milk, topped with rabri and silver leaf.",
    price: 220,
    category: Category.DESSERTS,
    image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=800"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Rahul Sharma",
    rating: 5,
    comment: "The Murgh Malai Kebab is easily the best in Solapur. Authentic smoky flavor!",
    date: "2 weeks ago"
  },
  {
    id: "2",
    name: "Priya Deshmukh",
    rating: 5,
    comment: "Excellent ambiance and the service is top-notch. Truly a premium dining experience.",
    date: "1 month ago"
  },
  {
    id: "3",
    name: "Amit Patel",
    rating: 4,
    comment: "The Dal Sigdi is legendary. You can taste the slow-cooked goodness.",
    date: "3 weeks ago"
  }
];

export const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800",
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=800",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800",
  "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800"
];
