export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  time: string;
  type: 'Dine in' | 'Takeaway' | 'Delivery' | 'Event';
  spend?: string;
  text: string;
  highlightCategory: 'food' | 'service' | 'atmosphere' | 'general';
  tags: string[];
}

export const googleReviews: Review[] = [
  {
    id: '1',
    author: 'Jovana Ruzic',
    avatar: 'JR',
    rating: 5,
    time: 'a week ago',
    type: 'Dine in',
    spend: '€50+',
    text: 'This is without a doubt one of the best restaurants I have ever visited! I had the best rump steak ever here \u2013 perfectly prepared, juicy, full of flavor and served impeccably. The quality of the food is top notch, and every detail shows how much care is taken of the guests.\n\nThe ambiance is beautiful, cozy and elegant, the staff is extremely friendly, professional and always smiling. The service is fast, and the atmosphere is such that you want to come back again and again.\n\nEverything was perfect \u2013 from the food and drinks to the service and the overall experience. A sincere recommendation to anyone who wants a top gastronomic adventure. I can\'t wait for my next visit!',
    highlightCategory: 'food',
    tags: ['Best Rump Steak', 'Fine Dining', 'Impeccable Service', 'Elegant Ambiance']
  },
  {
    id: '2',
    author: 'Ajet Shaptafa',
    avatar: 'AS',
    rating: 5,
    time: 'a month ago',
    type: 'Dine in',
    text: 'Outstanding dining experience. Impeccable food, service and peaceful atmosphere. Quiet, easy to talk. The noise level is perfect for conversations and the restaurant is suitable for all group sizes. Highly recommended!',
    highlightCategory: 'atmosphere',
    tags: ['Quiet & Relaxing', 'Easy to Talk', 'All Group Sizes']
  },
  {
    id: '3',
    author: 'Amir Demiri',
    avatar: 'AD',
    rating: 5,
    time: 'a month ago',
    type: 'Dine in',
    text: 'Exceptional food, wonderful service, and amazing atmosphere. The outdoor patio and terrace overlooking the coastal breeze are outstanding. Plus, there is plenty of parking space, making arrival and departure completely stress-free.',
    highlightCategory: 'atmosphere',
    tags: ['Outdoor Patio', 'Terrace', 'Plenty of Parking']
  },
  {
    id: '4',
    author: 'Vjolca Resulbegu',
    avatar: 'VR',
    rating: 5,
    time: 'a month ago',
    type: 'Dine in',
    text: 'An absolute gem in Ulcinj! The food is exquisite, the presentation is beautiful, and the staff treat you like royalty. Every detail shows how much care is taken of the guests. We will definitely come back again and again.',
    highlightCategory: 'service',
    tags: ['Royal Treatment', 'Exquisite Food', 'High Quality']
  },
  {
    id: '5',
    author: 'Egzon Murati',
    avatar: 'EM',
    rating: 5,
    time: 'a month ago',
    type: 'Takeaway',
    text: 'We ordered takeaway and it was just as outstanding as dining in. The packaging was meticulous, and the food arrived hot, fresh, and full of flavor. The staff is extremely friendly and professional. Suitable for all group sizes.',
    highlightCategory: 'general',
    tags: ['Takeaway', 'Hot & Fresh', 'Friendly Staff']
  },
  {
    id: '6',
    author: 'Leart Dragiviq',
    avatar: 'LD',
    rating: 5,
    time: 'a month ago',
    type: 'Dine in',
    text: 'Food 5/5, Service 5/5, Atmosphere 5/5. The noise level is quiet and easy to talk, making it a perfect spot for group dinners and special occasions. The layout is spacious and incredibly elegant. Will return!',
    highlightCategory: 'atmosphere',
    tags: ['Quiet Ambiance', 'Group Friendly', 'Spacious Layout']
  },
  {
    id: '7',
    author: 'arijan mavric',
    avatar: 'AM',
    rating: 5,
    time: '2 days ago',
    type: 'Dine in',
    text: 'Excellent food, beautiful setting, and outstanding service. Everything was perfect. Highly recommended!',
    highlightCategory: 'food',
    tags: ['Excellent Food', 'Beautiful Setting', 'Outstanding Service']
  },
  {
    id: '8',
    author: 'Gijs van Nijnatten',
    avatar: 'GN',
    rating: 5,
    time: '18 hours ago',
    type: 'Dine in',
    text: 'Good food and very friendly staff.',
    highlightCategory: 'general',
    tags: ['Good Food', 'Friendly Staff']
  },
  {
    id: '9',
    author: 'Dining Enthusiast',
    avatar: 'DE',
    rating: 4,
    time: '2 months ago',
    type: 'Dine in',
    text: 'A wonderful dining experience with excellent Mediterranean flavors. The terrace ambiance is truly special. Would definitely recommend the seafood platter and local wines.',
    highlightCategory: 'food',
    tags: ['Mediterranean Flavors', 'Great Terrace', 'Local Wines']
  }
];

export const ratingStats = {
  aggregate: 4.6,
  totalReviews: 9,
  distribution: { 5: 7, 4: 1, 3: 0, 2: 0, 1: 0 }
};
