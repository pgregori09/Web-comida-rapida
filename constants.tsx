
import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // PIZZAS
  {
    id: 'p1',
    name: 'Margherita Royale',
    description: 'The timeless classic: San Marzano tomatoes, fresh buffalo mozzarella, and aromatic basil leaves.',
    price: 12.99,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?auto=format&fit=crop&q=80&w=800',
    badges: ['Classic', 'Vegetarian']
  },
  {
    id: 'p2',
    name: 'Pepperoni Inferno',
    description: 'Double serving of spicy pepperoni, mozzarella, and a touch of hot honey for the perfect kick.',
    price: 14.99,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800',
    badges: ['Spicy', 'Best Seller']
  },
  {
    id: 'p3',
    name: 'BBQ Smokehouse',
    description: 'Grilled chicken breast, red onions, cilantro, and our secret recipe hickory BBQ sauce base.',
    price: 15.49,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    badges: ['Protein Packed']
  },
  {
    id: 'p4',
    name: 'Aloha Paradise',
    description: 'Caramelized pineapple slices, smoked ham, and a blend of mozzarella and provolone cheese.',
    price: 13.99,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800',
    badges: ['Sweet & Savory']
  },
  {
    id: 'p5',
    name: 'Garden Supreme',
    description: 'Fresh bell peppers, red onions, black olives, mushrooms, and zucchini. A vegetarian dream.',
    price: 13.49,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&q=80&w=800',
    badges: ['Vegetarian', 'Healthy']
  },
  // BURGERS
  {
    id: 'b1',
    name: 'Signature Gold Burger',
    description: 'Prime beef patty, aged cheddar, butter-lettuce, heirloom tomato, and our secret Gastro sauce.',
    price: 10.99,
    category: 'Burger',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
    badges: ['Classic', 'Signature']
  },
  {
    id: 'b2',
    name: 'Bacon Blast Stack',
    description: 'Double patty, triple-smoked crispy bacon, caramelized onions, and plenty of melted American cheese.',
    price: 13.99,
    category: 'Burger',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&q=80&w=800',
    badges: ['Extra Meat', 'Indulgent']
  },
  {
    id: 'b3',
    name: 'Spicy Volcano Burger',
    description: 'Angus beef patty, fried jalapeños, pepper jack cheese, and spicy habanero mayo on a brioche bun.',
    price: 11.49,
    category: 'Burger',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=800',
    badges: ['Spicy', 'Fire!']
  },
  // DRINKS
  {
    id: 'd1',
    name: 'Classic Craft Cola',
    description: 'Our house-made cola recipe using natural cane sugar and botanical extracts.',
    price: 3.49,
    category: 'Drink',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800',
    badges: ['Artisanal']
  },
  {
    id: 'd2',
    name: 'Fresh Mint Lemonade',
    description: 'Cold-pressed lemons, a touch of agave, and freshly picked garden mint.',
    price: 4.25,
    category: 'Drink',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800',
    badges: ['Refreshing', 'Vegan']
  },
  {
    id: 'd3',
    name: 'Gastro IPA',
    description: 'A balanced India Pale Ale with citrus notes that cuts perfectly through rich burgers.',
    price: 6.50,
    category: 'Drink',
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&q=80&w=800',
    badges: ['Premium', 'Local']
  },
  {
    id: 'd4',
    name: 'Sparkling Berry Soda',
    description: 'Effervescent water infused with macerated raspberries and a hint of lime.',
    price: 3.99,
    category: 'Drink',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=800',
    badges: ['Low Calorie']
  },
  // DESSERTS
  {
    id: 'des1',
    name: 'Chocolate Lava Cake',
    description: 'Warm dark chocolate cake with a molten center, served with a scoop of Madagascar vanilla bean ice cream.',
    price: 7.99,
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=800',
    badges: ['Best Seller', 'Served Warm']
  },
  {
    id: 'des2',
    name: 'Berry Cheesecake',
    description: 'New York style cheesecake topped with a vibrant medley of wild berries and strawberry coulis.',
    price: 8.49,
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=800',
    badges: ['Chef\'s Choice']
  },
  {
    id: 'des3',
    name: 'Artisanal Tiramisu',
    description: 'Espresso-soaked ladyfingers layered with rich mascarpone cream and dusted with premium cocoa.',
    price: 7.49,
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=800',
    badges: ['Classic']
  },
  {
    id: 'des4',
    name: 'Warm Apple Crumble',
    description: 'Cinnamon-spiced apples baked under a buttery oat crumble topping. Perfect with cream.',
    price: 6.99,
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1502307837336-d499954e7076?auto=format&fit=crop&q=80&w=800',
    badges: ['Comfort Food']
  }
];
