import { useState } from "react";
import { Link } from "wouter";
import { Search, MapPin, Star, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { CATEGORIES, FOOD_SPOTS } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSpots = activeCategory === "all" 
    ? FOOD_SPOTS 
    : FOOD_SPOTS.filter(spot => spot.category.toLowerCase() === activeCategory.toLowerCase() || (activeCategory === 'veg' && spot.isVeg));

  return (
    <div className="pb-24">
      {/* Header */}
      <header className="px-6 pt-12 pb-4 bg-white sticky top-0 z-30 shadow-sm/50">
        <div className="flex items-center gap-2 text-muted-foreground mb-4">
          <MapPin size={16} className="text-primary" />
          <span className="text-sm font-medium">New York, USA</span>
          <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold ml-auto">Near You</span>
        </div>
        
        <h1 className="text-2xl font-bold text-foreground mb-4 w-2/3 leading-tight">
          What are you craving <span className="text-primary">today?</span>
        </h1>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
          <input 
            type="text" 
            placeholder="Search food, place, or dish" 
            className="w-full h-12 pl-12 pr-4 bg-muted/50 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/70"
          />
        </div>
      </header>

      {/* Categories */}
      <div className="mt-6 pl-6 overflow-x-auto no-scrollbar flex gap-3 pb-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-full whitespace-nowrap text-sm font-semibold transition-all border",
              activeCategory === cat.id 
                ? "bg-primary text-white border-primary shadow-lg shadow-primary/25" 
                : "bg-white text-muted-foreground border-border hover:bg-muted/50"
            )}
          >
            {/* Using Material Symbols for category icons if desired, or just text */}
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Popular Section */}
      <div className="mt-8 px-6">
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-lg font-bold">Popular Nearby</h2>
          <Link href="/search"><a className="text-primary text-sm font-semibold">See All</a></Link>
        </div>

        <div className="flex flex-col gap-6">
          {filteredSpots.map((spot) => (
            <Link key={spot.id} href={`/spot/${spot.id}`}>
              <motion.div 
                whileTap={{ scale: 0.98 }}
                className="group bg-white rounded-3xl p-3 shadow-sm border border-border/50 hover:shadow-md transition-all relative overflow-hidden"
              >
                <div className="relative h-48 w-full rounded-2xl overflow-hidden">
                  <img src={spot.image} alt={spot.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm text-muted-foreground">
                    <Heart size={18} />
                  </div>
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-foreground flex items-center gap-1 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    Open Now
                  </div>
                </div>

                <div className="pt-4 px-2 pb-2">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-bold text-foreground line-clamp-1">{spot.name}</h3>
                    <div className="flex items-center gap-1 bg-yellow-400/20 px-2 py-0.5 rounded-lg">
                      <Star size={14} className="text-yellow-600 fill-yellow-600" />
                      <span className="text-xs font-bold text-yellow-800">{spot.rating}</span>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground text-xs mb-3 flex items-center gap-2">
                    <span>{spot.distance}</span> • <span>{spot.category}</span>
                  </p>

                  <div className="flex items-center gap-2">
                     <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-1 rounded-md">
                        {spot.popularDish}
                     </span>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
