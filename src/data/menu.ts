export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  tags: ('vegan' | 'vegetarian' | 'gluten-free' | 'chefs-choice' | 'signature')[];
  image: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'starters',
    title: 'Starters & Salads',
    subtitle: 'Fresh, vibrant beginnings to awaken your appetite',
    items: [
      {
        id: 'octopus-salad',
        name: 'Octopus Salad in Avocado',
        description: 'Finely diced octopus tossed with avocado, tomatoes, and herbs, beautifully served directly inside a hollowed-out avocado shell.',
        price: 16,
        tags: ['gluten-free', 'signature'],
        image: '/gallery/portomilena.restaurant_1709648082_3317090991604087714_3740342874.jpg'
      },
      {
        id: 'tuna-tartare',
        name: 'Tuna Tartare',
        description: 'Finely diced raw yellowfin tuna molded into a neat cylinder, seasoned, and heavily sprinkled with white sesame seeds, served over an avocado or wasabi puree.',
        price: 18,
        tags: ['gluten-free', 'chefs-choice'],
        image: '/gallery/portomilena.restaurant_1724338626_3440324211778250789_3740342874.jpg'
      },
      {
        id: 'spinach-berry-salad',
        name: 'Spinach and Berry Salad',
        description: 'Fresh baby spinach, roasted cherry tomatoes, blueberries, shaved parmesan cheese, sesame seeds, and a balsamic glaze reduction.',
        price: 14,
        tags: ['vegetarian', 'gluten-free'],
        image: '/gallery/portomilena.restaurant_1690455967_3156095866422811226_3740342874.jpg'
      },
      {
        id: 'caesar-salad',
        name: 'Caesar Salad',
        description: 'A classic mix of romaine lettuce, croutons, sweet corn, and a generous coating of shaved parmesan flakes.',
        price: 12,
        tags: ['vegetarian'],
        image: '/gallery/portomilena.restaurant_1715782714_3368552019348790642_3740342874.jpg'
      }
    ]
  },
  {
    id: 'seafood',
    title: 'Ocean Catch',
    subtitle: 'Fresh seafood from the Adriatic and beyond',
    items: [
      {
        id: 'grilled-salmon',
        name: 'Grilled Salmon Steak',
        description: 'Grilled Salmon Steak, served alongside grilled vegetables, a lemon wedge, and a baked potato topped with sour cream.',
        price: 28,
        tags: ['gluten-free', 'signature'],
        image: '/gallery/portomilena.restaurant_1691753643_3166981562637424909_3740342874.jpg'
      },
      {
        id: 'seafood-linguine',
        name: 'Seafood Linguine',
        description: 'Seafood Linguine / Fettuccine, featuring a rich Mediterranean tomato sauce tossed with prawns, zucchini slices, and fresh basil leaves.',
        price: 24,
        tags: ['signature'],
        image: '/gallery/portomilena.restaurant_1721840100_3419365299569550809_3740342874.jpg'
      }
    ]
  },
  {
    id: 'mains',
    title: 'Signature Mains',
    subtitle: 'Hearty, flavourful creations crafted to satisfy',
    items: [
      {
        id: 'soft-shell-tacos',
        name: 'Soft Shell Tacos',
        description: 'A trio of tacos filled with creamy meat or poultry filling and garnished with sweet caramelized onions, finished with a rich balsamic glaze.',
        price: 16,
        tags: ['signature'],
        image: '/gallery/portomilena.restaurant_1717840800_3385816931678676045_3740342874.jpg'
      },
      {
        id: 'beef-burger',
        name: 'Beef Burger and Fries Combo',
        description: 'Juicy beef burger served on a wooden board with crispy fries and side dipping sauces.',
        price: 18,
        tags: [],
        image: '/gallery/portomilena.restaurant_1723045911_3429480130765568424_3740342874.jpg'
      },
      {
        id: 'wood-fired-pizzas',
        name: 'Wood-Fired Pizzas',
        description: 'Classic Pizza Margherita and a meat-topped pizza with prosciutto or salami, served elevated on metal wire stands. Baked to perfection in our wood-fired oven.',
        price: 16,
        tags: ['vegetarian'],
        image: '/gallery/portomilena.restaurant_1713341597_3348074440720448115_3740342874.jpg'
      }
    ]
  },
  {
    id: 'pasta',
    title: 'Pasta & Risotto',
    subtitle: 'Hand-crafted Italian classics with a coastal twist',
    items: [
      {
        id: 'spaghetti-puttanesca',
        name: 'Spaghetti alla Puttanesca',
        description: 'Spaghetti alla Puttanesca featuring cherry tomatoes, capers, fresh basil, and topped with an anchovy fillet.',
        price: 18,
        tags: ['signature'],
        image: '/gallery/portomilena.restaurant_1689791862_3150524951533720722_3740342874.jpg'
      },
      {
        id: 'saffron-risotto',
        name: 'Saffron Risotto',
        description: 'Saffron Risotto (Risotto alla Milanese), vibrant yellow rice perfectly molded and garnished with shaved parmesan flakes and roasted nuts.',
        price: 22,
        tags: ['vegetarian', 'gluten-free', 'chefs-choice'],
        image: '/gallery/portomilena.restaurant_1720009396_3404007998903182555_3740342874.jpg'
      },
      {
        id: 'gnocchi-gratin',
        name: 'Gnocchi or Potato Gratin',
        description: 'Baked in a rich, creamy mushroom or truffle cream sauce and bubbling under a layer of melted cheese.',
        price: 20,
        tags: ['vegetarian', 'chefs-choice'],
        image: '/gallery/portomilena.restaurant_1719420000_3399063827436189644_3740342874.jpg'
      }
    ]
  },
  {
    id: 'desserts',
    title: 'Desserts & Breakfast',
    subtitle: 'Sweet endings and sunlit morning indulgences',
    items: [
      {
        id: 'panna-cotta-verrine',
        name: 'Panna Cotta or Cheesecake Verrine',
        description: 'A layered dessert in a glass topped with a glossy, vibrant mixed berry compote of blueberries, currants, and raspberries.',
        price: 10,
        tags: ['vegetarian', 'gluten-free'],
        image: '/gallery/portomilena.restaurant_1714566765_3358351900846373810_3740342874.jpg'
      },
      {
        id: 'gourmet-french-toast',
        name: 'Gourmet French Toast',
        description: 'Loaded with sliced bananas, pineapple pieces, almonds, walnuts, blueberries, raspberries, a drizzle of honey, and a dusting of powdered sugar.',
        price: 12,
        tags: ['vegetarian', 'signature'],
        image: '/gallery/portomilena.restaurant_1691578545_3165512731083560374_3740342874.jpg'
      },
      {
        id: 'breakfast-granola',
        name: 'Breakfast Granola Bowl',
        description: 'A healthy Breakfast Granola Bowl featuring yogurt or chia pudding topped with sliced bananas, strawberries, blackberries, almonds, and oats, served with fresh orange juice.',
        price: 10,
        tags: ['vegetarian', 'gluten-free'],
        image: '/gallery/portomilena.restaurant_1723622010_3434312797678574228_3740342874.jpg'
      }
    ]
  }
];
