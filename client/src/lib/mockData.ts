import mitImg from "@assets/stock_images/mit_campus_building__f08e3166.jpg";
import stanfordImg from "@assets/stock_images/stanford_university__7a61b7ca.jpg";
import harvardImg from "@assets/stock_images/harvard_university_h_2e6ca2ff.jpg";
import berkeleyImg from "@assets/stock_images/uc_berkeley_campus_b_3ed87949.jpg";
import heroBgImg from "@assets/stock_images/modern_university_ca_6a91d798.jpg";

export const COLLEGES = [
  {
    id: "1",
    name: "MIT",
    image: mitImg,
    ranking: "1st",
    students: "1,024"
  },
  {
    id: "2",
    name: "Stanford",
    image: stanfordImg,
    ranking: "2nd",
    students: "856"
  },
  {
    id: "3",
    name: "Harvard",
    image: harvardImg,
    ranking: "3rd",
    students: "742"
  },
  {
    id: "4",
    name: "Berkeley",
    image: berkeleyImg,
    ranking: "4th",
    students: "634"
  }
];

export const COURSES = [
  {
    id: "1",
    name: "Computer Science",
    description: "Master programming, algorithms, and software development with industry experts.",
    college: "MIT",
    duration: "4 years",
    students: "2,400",
    image: "💻",
    color: "from-teal-500 to-cyan-500",
    rating: 4.9
  },
  {
    id: "2",
    name: "Business Administration",
    description: "Develop leadership skills and business acumen for the modern corporate world.",
    college: "Stanford",
    duration: "2 years",
    students: "1,850",
    image: "📊",
    color: "from-amber-500 to-orange-500",
    rating: 4.8
  },
  {
    id: "3",
    name: "Mechanical Engineering",
    description: "Learn to design and build innovative machines and systems.",
    college: "MIT",
    duration: "4 years",
    students: "1,200",
    image: "⚙️",
    color: "from-slate-600 to-slate-500",
    rating: 4.7
  },
  {
    id: "4",
    name: "Data Science",
    description: "Unlock insights from data with cutting-edge analytics and AI techniques.",
    college: "Stanford",
    duration: "1 year",
    students: "3,100",
    image: "📈",
    color: "from-teal-600 to-teal-500",
    rating: 4.9
  }
];

export const ACHIEVEMENTS = [
  {
    number: "15K+",
    label: "Students Onboarded",
    icon: "👨‍🎓"
  },
  {
    number: "200+",
    label: "Courses Available",
    icon: "📚"
  },
  {
    number: "50+",
    label: "Top Colleges",
    icon: "🎓"
  },
  {
    number: "92%",
    label: "Success Rate",
    icon: "✅"
  }
];

export const REVIEWS = [
  {
    id: 1,
    user: "Alex M.",
    avatar: "https://i.pravatar.cc/150?u=1",
    rating: 5,
    text: "Got admission to MIT with their platform's help. Great support throughout!",
    date: "2 weeks ago"
  },
  {
    id: 2,
    user: "Sarah K.",
    avatar: "https://i.pravatar.cc/150?u=2",
    rating: 5,
    text: "Easiest application process ever. Received 3 offers in just 2 months!",
    date: "1 month ago"
  }
];

export const HERO_BG = heroBgImg;

export const CATEGORIES = [];
export const FOOD_SPOTS = [];
export const SPLASH_ITEMS = [];
