import React, { useState } from 'react';
import Sidebar from './Sidebar';
import './Dashboard.css';

interface AppItem {
  id: string;
  name: string;
  originalPrice: string;
  discountPrice: string;
  couponPrice?: string;
  hasCoupon?: boolean;
  provider: string; 
  address: string;
  image: string;
  category: string;
  tab: string; 
}

interface DashboardProps {
  userEmail: string;
  isPremiumUser: boolean;
  onLogout: () => void;
  onSubscriptionComplete: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ userEmail, isPremiumUser, onLogout, onSubscriptionComplete }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState<AppItem[]>([]);
  const [currentAdIndex, setCurrentAdIndex] = useState(0);
  const [isSubscriberMode, setIsSubscriberMode] = useState(false);
  const [expandedQrCode, setExpandedQrCode] = useState<string | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<any | null>(null);
  const [showRecipes, setShowRecipes] = useState(false);
  
  // Subscription States
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [error, setError] = useState('');

  const ads = [
    { id: 1, title: 'Summer Splash Sale!', discount: '50% OFF', category: 'Drinks', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=80', color: '#4299e1' },
    { id: 2, title: 'Fresh Organic Week', discount: 'BOGO FREE', category: 'Fruit', image: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=800&q=80', color: '#48bb78' },
    { id: 3, title: 'Tech Extravaganza', discount: 'UP TO R200 OFF', category: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=80', color: '#6b46c1' },
    { id: 4, title: 'Back to School', discount: '30% OFF ALL BOOKS', category: 'Books', image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80', color: '#ed8936' },
  ];

  const recipes = [
    { id: 'rec1', name: 'Quick Banana Delight', extraItems: ['Bananas'], extraCount: 1 },
    { id: 'rec2', name: 'Veggie Breakfast Bowl', extraItems: ['Tomatoes', 'Baked Beans', 'Spinach'], extraCount: 3 },
    { id: 'rec3', name: 'Savory Pork & Pepper Stew', extraItems: ['Peppers', 'Spinach', 'Tomatoes', 'Pork'], extraCount: 4 },
  ];

  React.useEffect(() => {
    if (activeTab === 'home') {
      const interval = setInterval(() => {
        setCurrentAdIndex((prevIndex) => (prevIndex + 1) % ads.length);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [activeTab, ads.length]);

  const tabConfigs: Record<string, { title: string; subtitle: string; categories: string[]; searchPlaceholder: string }> = {
    groceries: {
      title: 'Grocery Deals',
      subtitle: 'Find the best discounts at your local supermarkets.',
      categories: ['All', 'Fruit', 'Vegetables', 'Dairy', 'Drinks', 'Canned', 'Frozen', 'Meat', 'Fish', 'Baked'],
      searchPlaceholder: 'Search for groceries...'
    },
    restaurants: {
      title: 'Restaurant Specials',
      subtitle: 'Delicious meals at discounted prices.',
      categories: ['All', 'Chicken', 'Pizza', 'Burger', 'Indian', 'Sushi', 'Dessert', 'Asian'],
      searchPlaceholder: 'Search for restaurants or dishes...'
    },
    electronics: {
      title: 'Electronics & Tech',
      subtitle: 'Get the latest gadgets for less.',
      categories: ['All', 'Music', 'Television', 'Gaming', 'Kitchen', 'Display'],
      searchPlaceholder: 'Search for electronics...'
    },
    clothing: {
      title: 'Fashion & Apparel',
      subtitle: 'Update your wardrobe with seasonal sales.',
      categories: ['All', 'Pants', 'Dresses', 'T-shirts', 'Formal Wear'],
      searchPlaceholder: 'Search for clothing items...'
    },
    books: {
      title: 'Books & Stationary',
      subtitle: 'Resources for school, work, and leisure.',
      categories: ['All', 'Paper', 'Pencils/Pens', 'Notebooks', 'Reading'],
      searchPlaceholder: 'Search for books or stationary...'
    },
    entertainment: {
      title: 'Entertainment & Fun',
      subtitle: 'Exciting activities and events in your area.',
      categories: ['All', 'Movies', 'Theatre', 'Active', 'Gaming', 'Music Events'],
      searchPlaceholder: 'Search for movies, events or activities...'
    },
    wellness: {
      title: 'Wellness & Relaxation',
      subtitle: 'Pamper yourself and maintain your well-being.',
      categories: ['All', 'Spa', 'Massage', 'Yoga', 'Skincare', 'Fitness'],
      searchPlaceholder: 'Search for wellness services...'
    },
    coupons: {
      title: 'My Coupons',
      subtitle: 'Exclusive discounts for our premium subscribers.',
      categories: ['All'],
      searchPlaceholder: 'Search coupons...'
    }
  };

  const allItems: AppItem[] = [
    // GROCERIES
    { id: 'g1', name: 'Organic Bananas (1kg)', originalPrice: 'R24.99', discountPrice: 'R18.50', couponPrice: 'R12.00', hasCoupon: true, provider: 'FreshMart', address: 'V&A Waterfront, Cape Town', image: '/images/banana.png', category: 'Fruit', tab: 'groceries' },
    { id: 'g4', name: 'Fresh Red Apples (1.5kg)', originalPrice: 'R38.00', discountPrice: 'R29.99', provider: 'NaturePick', address: 'Gardens Shopping Centre, Gardens', image: '/images/apples.png', category: 'Fruit', tab: 'groceries' },
    { id: 'g10', name: 'Baby Spinach (200g)', originalPrice: 'R22.00', discountPrice: 'R18.50', couponPrice: 'R12.00', hasCoupon: true, provider: 'GreenGrow', address: 'Main Rd, Newlands', image: '/images/spinach.png', category: 'Vegetables', tab: 'groceries' },
    { id: 'g11', name: 'Mixed Peppers (3pk)', originalPrice: 'R32.00', discountPrice: 'R26.99', provider: 'VeggieHub', address: 'Lower Main Rd, Observatory', image: '/images/peppers.png', category: 'Vegetables', tab: 'groceries' },
    { id: 'g2', name: 'Whole Milk (2L)', originalPrice: 'R36.99', discountPrice: 'R31.50', provider: 'DailyDairy', address: 'Regent Rd, Sea Point', image: '/images/milk.png', category: 'Dairy', tab: 'groceries' },
    { id: 'g3', name: 'Greek Yogurt (1kg)', originalPrice: 'R52.00', discountPrice: 'R44.99', provider: 'HealthyHabits', address: 'Constantia Village, Constantia', image: '/images/yogurt.png', category: 'Dairy', tab: 'groceries' },
    { id: 'g16', name: 'Sparkling Water (6x500ml)', originalPrice: 'R48.00', discountPrice: 'R39.99', couponPrice: 'R30.00', hasCoupon: true, provider: 'PureFlow', address: 'Dock Rd, Waterfront', image: '/images/water.png', category: 'Drinks', tab: 'groceries' },
    { id: 'g17', name: 'Fresh Orange Juice (2L)', originalPrice: 'R42.00', discountPrice: 'R35.50', provider: 'JuiceBox', address: 'Orange St, Gardens', image: '/images/orange juice.png', category: 'Drinks', tab: 'groceries' },
    { id: 'g20', name: 'Chopped Tomatoes (400g)', originalPrice: 'R18.00', discountPrice: 'R14.50', couponPrice: 'R10.00', hasCoupon: true, provider: 'PantryPro', address: 'Durham Ave, Salt River', image: '/images/tomatoes.png', category: 'Canned', tab: 'groceries' },
    { id: 'g21', name: 'Baked Beans', originalPrice: 'R16.00', discountPrice: 'R12.99', provider: 'QuickMeal', address: 'Main Rd, Mowbray', image: '/images/beans.png', category: 'Canned', tab: 'groceries' },
    { id: 'g23', name: 'Mixed Berries (500g)', originalPrice: 'R68.00', discountPrice: 'R54.95', couponPrice: 'R40.00', hasCoupon: true, provider: 'IceTreats', address: 'Koeberg Rd, Milnerton', image: '/images/berries.png', category: 'Frozen', tab: 'groceries' },
    { id: 'g24', name: 'Fish Fingers (12pk)', originalPrice: 'R55.00', discountPrice: 'R45.00', provider: 'SeaSide', address: 'Main Rd, Hout Bay', image: '/images/fish fingers.png', category: 'Frozen', tab: 'groceries' },
    { id: 'g26', name: 'Lean Beef Mince (500g)', originalPrice: 'R72.00', discountPrice: 'R59.99', couponPrice: 'R45.00', hasCoupon: true, provider: 'PrimeCuts', address: 'Voortrekker Rd, Bellville', image: '/images/mince.png', category: 'Meat', tab: 'groceries' },
    { id: 'g27', name: 'Pork Chops (4pk)', originalPrice: 'R85.00', discountPrice: 'R72.50', provider: 'MeatMaster', address: 'Main Rd, Somerset West', image: '/images/pork.png', category: 'Meat', tab: 'groceries' },
    { id: 'g29', name: 'Fresh Hake Fillets', originalPrice: 'R95.00', discountPrice: 'R79.99', couponPrice: 'R60.00', hasCoupon: true, provider: 'HarbourNet', address: 'Main Rd, Kalk Bay', image: '/images/hake.png', category: 'Fish', tab: 'groceries' },
    { id: 'g30', name: 'Smoked Salmon (100g)', originalPrice: 'R120.00', discountPrice: 'R99.00', provider: 'LuxurySea', address: 'Victoria Wharf, Waterfront', image: '/images/salmon.png', category: 'Fish', tab: 'groceries' },
    { id: 'g33', name: 'Sourdough Bread', originalPrice: 'R45.00', discountPrice: 'R36.00', couponPrice: 'R25.00', hasCoupon: true, provider: 'ArtisanOven', address: 'Albert Rd, Woodstock', image: '/images/sourdough.png', category: 'Baked', tab: 'groceries' },
    { id: 'g34', name: 'Chocolate Croissants (2pk)', originalPrice: 'R38.00', discountPrice: 'R29.99', provider: 'FrenchBake', address: 'Kloof St, Gardens', image: '/images/croisants.png', category: 'Baked', tab: 'groceries' },

    // RESTAURANTS
    { id: 'r1', name: 'Flame-Grilled Chicken', originalPrice: 'R189.00', discountPrice: 'R145.00', provider: 'PeriPoint', address: '77 Bree St, Cape Town City Centre', image: '/images/flamegrilledchicken.png', category: 'Chicken', tab: 'restaurants' },
    { id: 'r7', name: 'Southern Fried Wings (12pc)', originalPrice: 'R120.00', discountPrice: 'R95.00', couponPrice: 'R75.00', hasCoupon: true, provider: 'WingWay', address: 'Lower Main Rd, Observatory', image: '/images/wings.png', category: 'Chicken', tab: 'restaurants' },
    { id: 'r2', name: 'Large Pepperoni Pizza', originalPrice: 'R145.00', discountPrice: 'R110.00', couponPrice: 'R85.00', hasCoupon: true, provider: 'BellaItalia', address: 'Victoria Rd, Camps Bay', image: '/images/largepepperonipizza.png', category: 'Pizza', tab: 'restaurants' },
    { id: 'r10', name: 'Margherita Pizza (Large)', originalPrice: 'R110.00', discountPrice: 'R85.00', couponPrice: 'R65.00', hasCoupon: true, provider: 'WoodFire', address: 'Victoria Rd, Camps Bay', image: '/images/margherita.png', category: 'Pizza', tab: 'restaurants' },
    { id: 'r3', name: 'Gourmet Beef Burger', originalPrice: 'R125.00', discountPrice: 'R95.00', provider: 'BurgerBarn', address: 'Lower Main Rd, Observatory', image: '/images/gourmetbeefburger.png', category: 'Burger', tab: 'restaurants' },
    { id: 'r13', name: 'Double Cheese Burger', originalPrice: 'R115.00', discountPrice: 'R89.00', couponPrice: 'R65.00', hasCoupon: true, provider: 'Stacked', address: 'Bree St, City Centre', image: '/images/doublecheeseburger.png', category: 'Burger', tab: 'restaurants' },
    { id: 'r4', name: 'Butter Chicken Curry', originalPrice: 'R135.00', discountPrice: 'R105.00', provider: 'SpiceGarden', address: 'Main Rd, Sea Point', image: '/images/butterchickencurry.png', category: 'Indian', tab: 'restaurants' },
    { id: 'r16', name: 'Lamb Rogan Josh', originalPrice: 'R155.00', discountPrice: 'R125.00', couponPrice: 'R95.00', hasCoupon: true, provider: 'CurryHouse', address: 'Main Rd, Kenilworth', image: '/images/lambroganjosh.png', category: 'Indian', tab: 'restaurants' },
    { id: 'r5', name: 'Dragon Roll Sushi (8pc)', originalPrice: 'R155.00', discountPrice: 'R120.00', provider: 'SushiZen', address: 'V&A Waterfront, Cape Town', image: '/images/sushi.png', category: 'Sushi', tab: 'restaurants' },
    { id: 'r19', name: 'Salmon Roses (4pc)', originalPrice: 'R95.00', discountPrice: 'R75.00', couponPrice: 'R55.00', hasCoupon: true, provider: 'WasabiBay', address: 'Quay 5, Waterfront', image: '/images/salmonroses.png', category: 'Sushi', tab: 'restaurants' },
    { id: 'r6', name: 'Chocolate Lava Cake', originalPrice: 'R75.00', discountPrice: 'R55.00', provider: 'SweetFix', address: 'St Georges Mall, Cape Town', image: '/images/chocolatelavacake.png', category: 'Dessert', tab: 'restaurants' },
    { id: 'r22', name: 'Belgian Waffles', originalPrice: 'R85.00', discountPrice: 'R65.00', couponPrice: 'R45.00', hasCoupon: true, provider: 'WaffleWorks', address: 'Canal Walk, Century City', image: '/images/belgianwaffels.png', category: 'Dessert', tab: 'restaurants' },
    { id: 'r25', name: 'Pad Thai Noodles', originalPrice: 'R110.00', discountPrice: 'R88.00', couponPrice: 'R65.00', hasCoupon: true, provider: 'ThaiTaste', address: 'Orange St, Gardens', image: '/images/padthai.png', category: 'Asian', tab: 'restaurants' },
    { id: 'r26', name: 'Sweet and Sour Pork', originalPrice: 'R115.00', discountPrice: 'R92.00', provider: 'CantonKitchen', address: 'Main Rd, Sea Point', image: '/images/sweetandsourpork.png', category: 'Asian', tab: 'restaurants' },

    // ELECTRONICS
    { id: 'e1', name: 'Bluetooth Headphones', originalPrice: 'R1499.00', discountPrice: 'R999.00', provider: 'TechHub', address: 'Canal Walk Shopping Centre', image: '/images/headphones.png', category: 'Music', tab: 'electronics' },
    { id: 'e6', name: 'Noise Cancelling Earbuds', originalPrice: 'R1899.00', discountPrice: 'R1499.00', couponPrice: 'R1200.00', hasCoupon: true, provider: 'AudioPro', address: 'Cavendish Square, Claremont', image: '/images/earbuds.png', category: 'Music', tab: 'electronics' },
    { id: 'e2', name: '55" 4K Smart TV', originalPrice: 'R8999.00', discountPrice: 'R7499.00', provider: 'ElectroWorld', address: 'Kenilworth Centre, Kenilworth', image: '/images/tv.png', category: 'Television', tab: 'electronics' },
    { id: 'e9', name: 'Soundbar with Subwoofer', originalPrice: 'R2499.00', discountPrice: 'R1899.00', couponPrice: 'R1500.00', hasCoupon: true, provider: 'HomeCinema', address: 'Bill Bezuidenhout Ave, Tygervalley', image: '/images/soundbar.png', category: 'Television', tab: 'electronics' },
    { id: 'e3', name: 'Wireless Gaming Mouse', originalPrice: 'R850.00', discountPrice: 'R650.00', provider: 'ProGamer', address: 'N1 City Mall, Goodwood', image: '/images/mouse.png', category: 'Gaming', tab: 'electronics' },
    { id: 'e12', name: 'Mechanical Keyboard', originalPrice: 'R1200.00', discountPrice: 'R899.00', couponPrice: 'R700.00', hasCoupon: true, provider: 'ClickKey', address: 'Doncaster Rd, Kenilworth', image: '/images/keyboard.png', category: 'Gaming', tab: 'electronics' },
    { id: 'e4', name: 'Air Fryer (4.5L)', originalPrice: 'R1899.00', discountPrice: 'R1499.00', provider: 'KitchenPros', address: 'Somerset Mall, Somerset West', image: '/images/airfryer.png', category: 'Kitchen', tab: 'electronics' },
    { id: 'e15', name: 'Nespresso Coffee Machine', originalPrice: 'R2800.00', discountPrice: 'R2100.00', couponPrice: 'R1700.00', hasCoupon: true, provider: 'BrewMaster', address: 'Orange St, Gardens', image: '/images/coffeemachine.png', category: 'Kitchen', tab: 'electronics' },
    { id: 'e5', name: '27" Curved Monitor', originalPrice: 'R3500.00', discountPrice: 'R2800.00', couponPrice: 'R2100.00', hasCoupon: true, provider: 'DisplayDepot', address: 'Tyger Valley Centre, Bellville', image: '/images/curved monitor.png', category: 'Display', tab: 'electronics' },
    { id: 'e18', name: 'UltraWide 34" Monitor', originalPrice: 'R7500.00', discountPrice: 'R5999.00', couponPrice: 'R4999.00', hasCoupon: true, provider: 'VisionPlus', address: 'Dock Rd, Waterfront', image: '/images/ultrawide.png', category: 'Display', tab: 'electronics' },

    // CLOTHING
    { id: 'c1', name: 'Denim Jeans', originalPrice: 'R599.00', discountPrice: 'R399.00', provider: 'StyleCo', address: 'Cavendish Square, Claremont', image: '/images/denimjeans.png', category: 'Pants', tab: 'clothing' },
    { id: 'c5', name: 'Chino Trousers', originalPrice: 'R499.00', discountPrice: 'R349.00', couponPrice: 'R250.00', hasCoupon: true, provider: 'UrbanFit', address: 'Cavendish Square, Claremont', image: '/images/chinos.png', category: 'Pants', tab: 'clothing' },
    { id: 'c2', name: 'Summer Floral Dress', originalPrice: 'R450.00', discountPrice: 'R299.00', couponPrice: 'R199.00', hasCoupon: true, provider: 'VogueStore', address: 'V&A Waterfront, Cape Town', image: '/images/summerdress.png', category: 'Dresses', tab: 'clothing' },
    { id: 'c8', name: 'Little Black Dress', originalPrice: 'R799.00', discountPrice: 'R599.00', couponPrice: 'R450.00', hasCoupon: true, provider: 'EveningEdge', address: 'Bree St, City Centre', image: '/images/lbd.png', category: 'Dresses', tab: 'clothing' },
    { id: 'c3', name: 'Cotton T-Shirt (3pk)', originalPrice: 'R299.00', discountPrice: 'R199.00', provider: 'BasicBits', address: 'Blue Route Mall, Tokai', image: '/images/cottont-shirt.png', category: 'T-shirts', tab: 'clothing' },
    { id: 'c11', name: 'Graphic Print Tee', originalPrice: 'R250.00', discountPrice: 'R175.00', couponPrice: 'R120.00', hasCoupon: true, provider: 'ArtWear', address: 'Albert Rd, Woodstock', image: '/images/graphicprinttee.png', category: 'T-shirts', tab: 'clothing' },
    { id: 'c4', name: 'Slim Fit Blazer', originalPrice: 'R1200.00', discountPrice: 'R850.00', provider: 'GentlemanJack', address: 'Kloof St, Gardens', image: '/images/slimfitblazer.png', category: 'Formal Wear', tab: 'clothing' },
    { id: 'c14', name: 'White Dress Shirt', originalPrice: 'R450.00', discountPrice: 'R320.00', couponPrice: 'R240.00', hasCoupon: true, provider: 'SharpSuits', address: 'St Georges Mall, City Centre', image: '/images/whitedressshirt.png', category: 'Formal Wear', tab: 'clothing' },

    // BOOKS & STATIONARY
    { id: 'b1', name: 'A4 Printing Paper (500s)', originalPrice: 'R110.00', discountPrice: 'R85.00', provider: 'StationaryStop', address: '12 Long St, Cape Town CBD', image: '/images/paper.png', category: 'Paper', tab: 'books' },
    { id: 'b5', name: 'Coloured Cardstock (50pk)', originalPrice: 'R85.00', discountPrice: 'R65.00', couponPrice: 'R45.00', hasCoupon: true, provider: 'CraftCorner', address: 'Albert Rd, Woodstock', image: '/images/cardstock.png', category: 'Paper', tab: 'books' },
    { id: 'b2', name: 'Luxury Pen Set', originalPrice: 'R350.00', discountPrice: 'R250.00', couponPrice: 'R150.00', hasCoupon: true, provider: 'WriteRight', address: 'Main Rd, Rondebosch', image: '/images/luxurypenset.png', category: 'Pencils/Pens', tab: 'books' },
    { id: 'b8', name: 'Gel Pen Set (12pk)', originalPrice: 'R120.00', discountPrice: 'R85.00', couponPrice: 'R60.00', hasCoupon: true, provider: 'InkFlow', address: 'Main Rd, Rondebosch', image: '/images/gelpenset.png', category: 'Pencils/Pens', tab: 'books' },
    { id: 'b3', name: 'Hardcover Notebook', originalPrice: 'R180.00', discountPrice: 'R120.00', provider: 'NoteIt', address: 'Mill St, Gardens', image: '/images/hardcovernotebook.png', category: 'Notebooks', tab: 'books' },
    { id: 'b11', name: 'Leather Journal', originalPrice: 'R350.00', discountPrice: 'R260.00', couponPrice: 'R180.00', hasCoupon: true, provider: 'Boundless', address: 'Breakwater Blvd, Waterfront', image: '/images/leatherjournal.png', category: 'Notebooks', tab: 'books' },
    { id: 'b4', name: 'Best-Seller Novel', originalPrice: 'R299.00', discountPrice: 'R220.00', provider: 'BookWorm', address: 'Station Rd, Mowbray', image: '/images/bestsellernovel.png', category: 'Reading', tab: 'books' },
    { id: 'b14', name: 'Sci-Fi Paperback', originalPrice: 'R195.00', discountPrice: 'R145.00', couponPrice: 'R100.00', hasCoupon: true, provider: 'GalaxyBooks', address: 'Lower Main Rd, Observatory', image: '/images/sci-fipaperback.png', category: 'Reading', tab: 'books' },

    // ENTERTAINMENT
    { id: 'en1', name: '2x Movie Tickets', originalPrice: 'R240.00', discountPrice: 'R180.00', couponPrice: 'R140.00', hasCoupon: true, provider: 'Cineplex', address: 'Cavendish Square, Claremont', image: '/images/movietickets.png', category: 'Movies', tab: 'entertainment' },
    { id: 'en5', name: 'Cinema Combo (Large)', originalPrice: 'R150.00', discountPrice: 'R110.00', couponPrice: 'R80.00', hasCoupon: true, provider: 'SnackBar', address: 'Cavendish Square, Claremont', image: '/images/cinemacombo.png', category: 'Movies', tab: 'entertainment' },
    { id: 'en3', name: 'Theatre Play Entry', originalPrice: 'R350.00', discountPrice: 'R280.00', provider: 'Fugard Theatre', address: 'Caledon St, District Six', image: '/images/theatreplayentry.png', category: 'Theatre', tab: 'entertainment' },
    { id: 'en8', name: 'Comedy Show Tickets', originalPrice: 'R250.00', discountPrice: 'R190.00', couponPrice: 'R140.00', hasCoupon: true, provider: 'LaughOutLoud', address: 'Bree St, City Centre', image: '/images/comedyshowtickets.png', category: 'Theatre', tab: 'entertainment' },
    { id: 'en2', name: 'Rock Climbing (2h)', originalPrice: 'R200.00', discountPrice: 'R150.00', provider: 'UrbanRocks', address: 'Paarden Eiland Rd, Cape Town', image: '/images/rockclimbing.png', category: 'Active', tab: 'entertainment' },
    { id: 'en11', name: 'Trampoline Park (1h)', originalPrice: 'R140.00', discountPrice: 'R105.00', couponPrice: 'R75.00', hasCoupon: true, provider: 'JumpJoy', address: 'Canal Walk, Century City', image: '/images/trampolinepark.png', category: 'Active', tab: 'entertainment' },
    { id: 'en4', name: 'Arcade Pass (2h)', originalPrice: 'R150.00', discountPrice: 'R100.00', provider: 'LevelUp', address: 'Sea Point Main Rd', image: '/images/arcadepass.png', category: 'Gaming', tab: 'entertainment' },
    { id: 'en14', name: 'VR Experience (30min)', originalPrice: 'R250.00', discountPrice: 'R190.00', couponPrice: 'R140.00', hasCoupon: true, provider: 'VirtualWorld', address: 'Dock Rd, Waterfront', image: '/images/vrexperience.png', category: 'Gaming', tab: 'entertainment' },
    { id: 'en17', name: 'Jazz Night Tickets', originalPrice: 'R200.00', discountPrice: 'R150.00', couponPrice: 'R110.00', hasCoupon: true, provider: 'BlueNote', address: 'Bree St, City Centre', image: '/images/jazznighttickets.png', category: 'Music Events', tab: 'entertainment' },
    { id: 'en18', name: 'Rock Concert Entry', originalPrice: 'R550.00', discountPrice: 'R420.00', provider: 'StadiumSound', address: 'Fritz Sonnenberg Rd, Green Point', image: '/images/rockconcert.png', category: 'Music Events', tab: 'entertainment' },

    // WELLNESS
    { id: 'w2', name: 'Day Spa Access', originalPrice: 'R500.00', discountPrice: 'R350.00', provider: 'CloudNine', address: 'Camps Bay Dr, Camps Bay', image: '/images/dayspaaccess.png', category: 'Spa', tab: 'wellness' },
    { id: 'w5', name: 'Hydrotherapy Session', originalPrice: 'R450.00', discountPrice: 'R320.00', couponPrice: 'R220.00', hasCoupon: true, provider: 'WaterWay', address: 'Breakwater Blvd, Waterfront', image: '/images/hydrotherapy.png', category: 'Spa', tab: 'wellness' },
    { id: 'w1', name: 'Full Body Massage', originalPrice: 'R850.00', discountPrice: 'R600.00', couponPrice: 'R450.00', hasCoupon: true, provider: 'ZenSpa', address: 'Kloof St, Gardens', image: '/images/fullbodymassage.png', category: 'Massage', tab: 'wellness' },
    { id: 'w8', name: 'Foot Reflexology', originalPrice: 'R350.00', discountPrice: 'R250.00', couponPrice: 'R180.00', hasCoupon: true, provider: 'SoleEase', address: 'Main Rd, Claremont', image: '/images/footreflexology.png', category: 'Massage', tab: 'wellness' },
    { id: 'w3', name: '10-Session Yoga Pass', originalPrice: 'R1200.00', discountPrice: 'R900.00', provider: 'SoulFlow', address: 'Bree St, Cape Town City Centre', image: '/images/10-sessionyoga.png', category: 'Yoga', tab: 'wellness' },
    { id: 'w11', name: 'Hot Yoga Class', originalPrice: 'R180.00', discountPrice: 'R135.00', couponPrice: 'R90.00', hasCoupon: true, provider: 'FlameFit', address: 'Albert Rd, Woodstock', image: '/images/hotyogaclass.png', category: 'Yoga', tab: 'wellness' },
    { id: 'w14', name: 'Deep Cleansing Facial', originalPrice: 'R650.00', discountPrice: 'R480.00', couponPrice: 'R350.00', hasCoupon: true, provider: 'GlowStudio', address: 'Cavendish Square, Claremont', image: '/images/deepcleansing.png', category: 'Skincare', tab: 'wellness' },
    { id: 'w15', name: 'Chemical Peel', originalPrice: 'R850.00', discountPrice: 'R650.00', provider: 'SkinPro', address: 'Beach Rd, Sea Point', image: '/images/chemicalpeel.png', category: 'Skincare', tab: 'wellness' },
    { id: 'w4', name: 'Personal Training (3 sessions)', originalPrice: 'R1500.00', discountPrice: 'R1100.00', provider: 'FitZone', address: 'High Level Rd, Green Point', image: '/images/persoanltraining.png', category: 'Fitness', tab: 'wellness' },
    { id: 'w18', name: 'Gym Day Pass', originalPrice: 'R150.00', discountPrice: 'R110.00', couponPrice: 'R75.00', hasCoupon: true, provider: 'PowerPulse', address: 'St Georges Mall, City Centre', image: '/images/gympass.png', category: 'Fitness', tab: 'wellness' },
  ];


  const addToCart = (item: AppItem) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index: number) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const filteredItems = allItems.filter(item => {
    if (activeTab === 'coupons') {
      return isSubscriberMode && item.hasCoupon;
    }
    if (item.tab !== activeTab) return false;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.provider.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Sort items to prioritize:
  // 1. Items with Coupons (if in subscriber mode)
  // 2. Items closest to Waterfront/Dock Rd
  const sortedItems = [...filteredItems].sort((a, b) => {
    // Subscriber Mode: Coupons first
    if (isSubscriberMode) {
      if (a.hasCoupon && !b.hasCoupon) return -1;
      if (!a.hasCoupon && b.hasCoupon) return 1;
    }

    // Location: Waterfront/Dock Rd first
    const aIsNear = a.address.includes('Waterfront') || a.address.includes('Dock Rd');
    const bIsNear = b.address.includes('Waterfront') || b.address.includes('Dock Rd');
    
    if (aIsNear && !bIsNear) return -1;
    if (!aIsNear && bIsNear) return 1;
    
    return 0;
  });

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setSelectedCategory('All');
    setSearchQuery('');
    setSelectedTier(null);
    setIsComplete(false);
    setSelectedRecipe(null);
    setShowRecipes(false);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsComplete(true);
      onSubscriptionComplete();
    }, 2000);
  };

  const renderContent = () => {
    if (activeTab === 'subscription') {
      return (
        <div className="content-page subscription-page">
          <header className="page-header">
            <h1>Premium Membership</h1>
            <p>Unlock exclusive deals and early access to sales across Cape Town.</p>
          </header>

          {!selectedTier && !isComplete && (
            <div className="subscription-benefits-container">
              <div className="benefits-card">
                <div className="benefits-header">
                  <h2>Premium Subscription</h2>
                  <div className="price-highlight">
                    <span className="price-label">Get Started Today:</span>
                    <span className="price-value">Only R49,99/month</span>
                  </div>
                  <p className="tagline">Unlock a smarter, more rewarding way to shop.</p>
                </div>

                <div className="benefits-body">
                  <section className="benefits-section">
                    <h3>Why Upgrade?</h3>
                    <p>With Premium, you’re not just shopping—you’re saving smarter and discovering more. From extra savings to effortless meal ideas, every feature is designed to make your experience easier, more enjoyable, and more valuable.</p>
                  </section>

                  <section className="benefits-section">
                    <h3>Premium Features</h3>
                    <ul className="benefits-list">
                      <li>
                        <div className="benefit-icon">🎟️</div>
                        <div className="benefit-text">
                          <strong>Exclusive Coupons</strong>
                          <span>Enjoy additional discounts on top of existing deals</span>
                        </div>
                      </li>
                      <li>
                        <div className="benefit-icon">🍳</div>
                        <div className="benefit-text">
                          <strong>Smart Recipe Builder</strong>
                          <span>Turn your cart into inspiration. Get personalised recipe suggestions based on the items you select.</span>
                        </div>
                      </li>
                      <li>
                        <div className="benefit-icon">🎯</div>
                        <div className="benefit-text">
                          <strong>Smart Deal Recommendations</strong>
                          <span>Skip the noise with deals tailored just for you. Based on your activity, we surface the most relevant discounts so you spend less time searching and more time saving.</span>
                        </div>
                      </li>
                    </ul>
                  </section>
                </div>

                <button className="subscribe-now-btn" onClick={() => setSelectedTier('Premium')}>
                  Subscribe & Start Saving
                </button>
                
                <button className="maybe-later-link" onClick={() => handleTabChange('home')}>
                  Maybe Later, Back to Home
                </button>
              </div>
            </div>
          )}

          {selectedTier && !isComplete && (
            <div className="payment-container">
              <button className="back-link" onClick={() => setSelectedTier(null)}>← Back to Benefits</button>
              <div className="payment-card">
                <h2>Complete your {selectedTier} Subscription</h2>
                <form onSubmit={handleSubscribe} className="payment-form">
                  <div className="form-group">
                    <label>Card Number</label>
                    <input type="text" placeholder="xxxx xxxx xxxx xxxx" required />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Expiry Date</label>
                      <input type="text" placeholder="MM/YY" required />
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <input type="password" placeholder="***" required />
                    </div>
                  </div>
                  <button type="submit" className="subscribe-btn" disabled={isSubmitting}>
                    {isSubmitting ? 'Processing...' : `Pay & Subscribe`}
                  </button>
                </form>
              </div>
            </div>
          )}

          {isComplete && (
            <div className="success-container">
              <div className="success-icon">🎉</div>
              <h2>Subscription Complete!</h2>
              <p>Thank you for subscribing to our {selectedTier} tier. Please check your email inbox for further details and your membership card.</p>
              <button className="add-btn" onClick={() => handleTabChange('home')}>Back to Home</button>
            </div>
          )}
        </div>
      );
    }

    if (activeTab === 'home') {
      return (
        <div className="content-page home-page">
          <header className="page-header">
            <h1>Welcome to DealSprout</h1>
            <p>Your one-stop shop for the best deals in your neighborhood.</p>
          </header>

          <div className="advertising-bar">
            <div 
              className="ad-slide" 
              style={{ 
                backgroundColor: ads[currentAdIndex].color,
                backgroundImage: `linear-gradient(90deg, ${ads[currentAdIndex].color} 30%, transparent 100%), url(${ads[currentAdIndex].image})`
              }}
            >
              <div className="ad-content">
                <span className="ad-badge">HOT NEW DEAL</span>
                <h2>{ads[currentAdIndex].title}</h2>
                <p className="ad-discount">{ads[currentAdIndex].discount}</p>
                <button className="ad-cta" onClick={() => handleTabChange(ads[currentAdIndex].category.toLowerCase() === 'electronics' ? 'electronics' : ads[currentAdIndex].category.toLowerCase() === 'books' ? 'books' : 'groceries')}>
                  Shop {ads[currentAdIndex].category}
                </button>
              </div>
              <div className="ad-indicators">
                {ads.map((_, index) => (
                  <div 
                    key={index} 
                    className={`ad-dot ${index === currentAdIndex ? 'active' : ''}`}
                    onClick={() => setCurrentAdIndex(index)}
                  />
                ))}
              </div>
            </div>
          </div>
          
          <div className="home-stats">
            <div className="stat-card">
              <span className="stat-icon">🔥</span>
              <div className="stat-info">
                <h3>Trending Deals</h3>
                <p>124 items updated today</p>
              </div>
            </div>
            <div className="stat-card">
              <span className="stat-icon">🏪</span>
              <div className="stat-info">
                <h3>Local Stores</h3>
                <p>45 stores near you</p>
              </div>
            </div>
            <div className="stat-card">
              <span className="stat-icon">🛒</span>
              <div className="stat-info">
                <h3>My Cart</h3>
                <p>{cart.length} items ready to buy</p>
              </div>
            </div>
          </div>

          <section className="featured-section">
            <h2 className="section-title">Featured Categories</h2>
            <div className="feature-grid">
              <div className="feature-card" onClick={() => handleTabChange('groceries')}>
                <span className="feature-emoji">🍎</span>
                <h3>Groceries</h3>
                <p>Fresh produce and daily essentials</p>
              </div>
              <div className="feature-card" onClick={() => handleTabChange('restaurants')}>
                <span className="feature-emoji">🍴</span>
                <h3>Restaurants</h3>
                <p>Top-rated local eateries</p>
              </div>
              <div className="feature-card" onClick={() => handleTabChange('electronics')}>
                <span className="feature-emoji">💻</span>
                <h3>Electronics</h3>
                <p>Latest gadgets and tech deals</p>
              </div>
            </div>
          </section>

          <section className="recent-activity">
            <h2 className="section-title">Quick Actions</h2>
            <div className="action-buttons">
              <button className="add-btn" onClick={() => handleTabChange('groceries')}>Start Shopping</button>
              <button className="logout-btn" style={{ marginLeft: '1rem' }} onClick={onLogout}>Sign Out</button>
            </div>
          </section>
        </div>
      );
    }

    if (activeTab === 'cart') {
      if (selectedRecipe) {
        return (
          <div className="content-page">
            <header className="page-header">
              <button className="back-link" onClick={() => setSelectedRecipe(null)}>← Back to Recipes</button>
              <h1>{selectedRecipe.name}</h1>
              <p>AI-Generated Recipe based on your cart</p>
            </header>
            <div className="recipe-detail-container">
              <div className="recipe-card-detail">
                <h3>Ingredients from your Cart:</h3>
                <ul className="cart-ingredients">
                  {cart.filter(i => i.tab === 'groceries').map((item, idx) => (
                    <li key={idx}>{item.name}</li>
                  ))}
                  {cart.filter(i => i.tab === 'groceries').length === 0 && <li>No groceries in cart</li>}
                </ul>
                
                <h3>Additional Items You Might Need:</h3>
                <ul className="extra-ingredients">
                  {selectedRecipe.extraItems.map((item: string, idx: number) => (
                    <li key={idx} className="extra-item">➕ {item}</li>
                  ))}
                </ul>

                <div className="recipe-instructions">
                  <h3>Instructions:</h3>
                  <p><strong>The recipe will be displayed here</strong></p>
                </div>
              </div>
            </div>
          </div>
        );
      }

      return (
        <div className="content-page">
          <header className="page-header">
            <h1>My Shopping Cart</h1>
            <p>You have {cart.length} items in your cart.</p>
          </header>
          <div className="cart-container">
            {cart.length === 0 ? (
              <div className="empty-cart">
                <p>Your cart is empty.</p>
                <button className="add-btn" onClick={() => handleTabChange('groceries')}>Go Shopping</button>
              </div>
            ) : (
              <div className="cart-list">
                {cart.map((item, index) => (
                  <div key={`${item.id}-${index}`} className="cart-item">
                    <img src={item.image} alt={item.name} className="cart-item-image" />
                    <div className="cart-item-info">
                      <h3>{item.name}</h3>
                      <p>{item.provider}</p>
                      <p className="item-address">📍 {item.address}</p>
                    </div>
                    <div className="cart-item-price-container">
                      <span className="cart-original-price">{item.originalPrice}</span>
                      <span className="cart-discount-price">{item.discountPrice}</span>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(index)}>Remove</button>
                  </div>
                ))}
                
                <div className="cart-footer-actions">
                  <div className="cart-total">
                    <h3>Total Items: {cart.length}</h3>
                  </div>
                  
                  {isSubscriberMode && !showRecipes && (
                    <button 
                      className="ai-recipe-btn" 
                      onClick={() => {
                        if (cart.filter(i => i.tab === 'groceries').length >= 1) {
                          setShowRecipes(true);
                          setError('');
                        } else {
                          setError('Need at least 1 grocery in cart to suggest recipes');
                        }
                      }}
                    >
                      ✨ Suggest Recipes (AI)
                    </button>
                  )}
                </div>

                {isSubscriberMode && error && <div className="error-message cart-error">{error}</div>}

                {showRecipes && (
                  <div className="recipe-suggestions">
                    <div className="recipe-header-row">
                      <h2>Suggested Recipes</h2>
                      <button className="close-recipes" onClick={() => setShowRecipes(false)}>Hide</button>
                    </div>
                    <div className="recipe-grid-small">
                      {recipes.map(recipe => (
                        <div key={recipe.id} className="recipe-item-card" onClick={() => setSelectedRecipe(recipe)}>
                          <h4>{recipe.name}</h4>
                          <p>{recipe.extraCount} more items needed</p>
                          <button className="view-recipe-link">View Recipe →</button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      );
    }

    const config = tabConfigs[activeTab];
    if (!config) return (
      <div className="content-page">
        <h1>Coming Soon</h1>
        <p>This section is under construction.</p>
      </div>
    );

    return (
      <div className="content-page">
        <header className="page-header">
          <h1>{config.title}</h1>
          <p>{config.subtitle}</p>
          <div className="search-container">
            <input
              type="text"
              placeholder={config.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-bar"
            />
          </div>
          <div className="category-filter">
            {config.categories.map(cat => (
              <label key={cat} className={`category-radio ${selectedCategory === cat ? 'active' : ''}`}>
                <input
                  type="radio"
                  name="category"
                  value={cat}
                  checked={selectedCategory === cat}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                />
                {cat}
              </label>
            ))}
          </div>
        </header>
        <div className="grocery-grid">
          {sortedItems.map((item) => (
            <div key={item.id} className={`grocery-card ${item.hasCoupon && isSubscriberMode ? 'coupon-active' : ''}`}>
              <div className="grocery-image">
                <img src={item.image} alt={item.name} />
                {item.hasCoupon && isSubscriberMode && (
                  <div className="coupon-overlay">
                    <span className="coupon-tag">COUPON APPLIED</span>
                  </div>
                )}
              </div>
              <div className="grocery-info">
                <span className="grocery-store">{item.provider}</span>
                <h3>{item.name}</h3>
                <p className="item-address">📍 {item.address}</p>
                
                {item.hasCoupon && isSubscriberMode && (
                  <div className="barcode-container small" onClick={() => setExpandedQrCode(`Coupon for ${item.name}`)}>
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Coupon-123" alt="QR Code" className="qr-code" />
                    <span className="barcode-text">Tap to expand</span>
                  </div>
                )}

                <div className="grocery-footer-row">
                  <div className="grocery-price-container">
                    <span className="original-price">{item.originalPrice}</span>
                    {item.hasCoupon && isSubscriberMode ? (
                      <>
                        <span className="discount-price strike-through">{item.discountPrice}</span>
                        <span className="coupon-price">{item.couponPrice}</span>
                      </>
                    ) : (
                      <span className="discount-price">{item.discountPrice}</span>
                    )}
                  </div>
                  <button className="add-btn" onClick={() => addToCart(item)}>Add</button>
                </div>
              </div>
            </div>
          ))}
          {sortedItems.length === 0 && (
            <div className="no-results">
              <p>{activeTab === 'coupons' && !isSubscriberMode ? 'Please enable Subscriber View to see coupons.' : 'No items found for this category or search query.'}</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="dashboard-layout">
      <Sidebar activeTab={activeTab} onTabChange={handleTabChange} showCoupons={isSubscriberMode} />
      <main className="main-content">
        {expandedQrCode && (
          <div className="modal-overlay" onClick={() => setExpandedQrCode(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setExpandedQrCode(null)}>×</button>
              <div className="expanded-barcode">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=Coupon-123" alt="Expanded QR Code" />
                <h2>{expandedQrCode}</h2>
                <p>Present this code at the till to claim your discount.</p>
              </div>
            </div>
          </div>
        )}
        <nav className="top-nav">
          <div className="user-info">
            <div className="user-profile-meta">
              <img src="/images/logo2.png" alt="DealSprout Logo" className="nav-logo" />
              <img src="https://placehold.co/100x100/6b46c1/white?text=DP" alt="Profile" className="profile-pic" />
              <div className="user-text-meta">
                <span className="user-name">{userEmail}</span>
                <span className="current-location">📍 Current Location: Dock Rd, Waterfront</span>
                {isPremiumUser && <span className="premium-badge">PREMIUM</span>}
              </div>
            </div>
            
            <div className="top-nav-actions">
              <label className="view-toggle">
                <input 
                  type="checkbox" 
                  checked={isSubscriberMode} 
                  onChange={(e) => {
                    setIsSubscriberMode(e.target.checked);
                    handleTabChange('home');
                  }} 
                />
                <span className="toggle-label">Subscriber View</span>
              </label>

              {!isPremiumUser && activeTab !== 'subscription' && (
                <button className="premium-nav-btn" onClick={() => handleTabChange('subscription')}>
                  ⭐ Premium Subscription
                </button>
              )}
              <button className={`cart-icon-btn ${activeTab === 'cart' ? 'active' : ''}`} onClick={() => handleTabChange('cart')}>
                <span className="cart-icon">🛒</span>
                {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
              </button>
              <button className="logout-btn" onClick={onLogout}>Logout</button>
            </div>
          </div>
        </nav>
        <div className="page-container">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
