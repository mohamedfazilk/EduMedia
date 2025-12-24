import tacoImg from "@assets/stock_images/delicious_street_foo_8c6700bb.jpg";
import cafeImg from "@assets/stock_images/cozy_cafe_latte_art__58ff7d12.jpg";
import burgerImg from "@assets/stock_images/gourmet_burger_and_f_48a0ef97.jpg";
import bowlImg from "@assets/stock_images/healthy_buddha_bowl__a3c53cae.jpg";

export const CATEGORIES = [
  { id: "all", label: "All", icon: "restaurant" },
  { id: "street", label: "Street Food", icon: "kebab_dining" },
  { id: "cafe", label: "Cafe", icon: "coffee" },
  { id: "restaurant", label: "Restaurant", icon: "dinner_dining" },
  { id: "veg", label: "Veg", icon: "eco" },
];

export const FOOD_SPOTS = [
  {
    id: "1",
    name: "Taco Street Corner",
    image: tacoImg,
    rating: 4.8,
    reviews: 124,
    distance: "0.5 km",
    category: "Street Food",
    tags: ["Spicy", "Quick Bite", "Cheap"],
    popularDish: "Spicy Beef Tacos",
    description: "The best authentic street tacos in the city. Freshly made tortillas and fiery salsas.",
    isVeg: false,
    location: "Downtown Market, St. 4",
    coordinates: { lat: 40.7128, lng: -74.0060 }
  },
  {
    id: "2",
    name: "Bean & Leaf Cafe",
    image: cafeImg,
    rating: 4.5,
    reviews: 89,
    distance: "1.2 km",
    category: "Cafe",
    tags: ["Cozy", "WiFi", "Pastries"],
    popularDish: "Caramel Latte",
    description: "A cozy spot for digital nomads and coffee lovers. Try our signature almond croissants.",
    isVeg: true,
    location: "Greenwood Avenue, Block B",
    coordinates: { lat: 40.7138, lng: -74.0070 }
  },
  {
    id: "3",
    name: "The Gourmet Burger",
    image: burgerImg,
    rating: 4.2,
    reviews: 210,
    distance: "2.5 km",
    category: "Restaurant",
    tags: ["Premium", "Outdoor Seating"],
    popularDish: "Truffle Mushroom Burger",
    description: "Experience the art of burger making with our premium wagyu beef patties.",
    isVeg: false,
    location: "Westside Mall, Floor 2",
    coordinates: { lat: 40.7148, lng: -74.0080 }
  },
  {
    id: "4",
    name: "Green Bowl Hub",
    image: bowlImg,
    rating: 4.9,
    reviews: 56,
    distance: "0.8 km",
    category: "Veg",
    tags: ["Healthy", "Organic", "Vegan"],
    popularDish: "Quinoa Buddha Bowl",
    description: "Nutritious and delicious plant-based meals that fuel your body.",
    isVeg: true,
    location: "Fitness District, Lane 7",
    coordinates: { lat: 40.7158, lng: -74.0090 }
  }
];

export const REVIEWS = [
  {
    id: 1,
    user: "Alex M.",
    avatar: "https://i.pravatar.cc/150?u=1",
    rating: 5,
    text: "Absolutely loved the vibe! The food was served hot and the staff was super friendly.",
    date: "2 days ago"
  },
  {
    id: 2,
    user: "Sarah K.",
    avatar: "https://i.pravatar.cc/150?u=2",
    rating: 4,
    text: "Great taste, but the waiting time was a bit long on weekends.",
    date: "1 week ago"
  }
];
