export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price500g: number;
  price1kg: number;
  category: 'chocolate' | 'fruit' | 'fusion' | 'classic' | 'special';
  image: string;
  popular?: boolean;
  isEggless?: boolean;
  tags?: string[];
}

export interface FeaturedCake {
  id: string;
  name: string;
  description: string;
  startingPrice: number;
  image: string;
  ribbonText?: string;
  rating: number;
}

export interface CustomService {
  id: string;
  title: string;
  description: string;
  image: string;
  iconName: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  occasion: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'all' | 'birthday' | 'wedding' | 'fondant' | 'theme';
  image: string;
  likes: number;
}

export interface InstagramPost {
  id: string;
  image: string;
  likes: string;
  comments: string;
  caption: string;
  link: string;
}
