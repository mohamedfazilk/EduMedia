import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, SlidersHorizontal, Star } from "lucide-react";
import { FOOD_SPOTS, CATEGORIES } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export default function Search() {
  const [filter, setFilter] = useState("all");

  return (
    <div className="pb-24 min-h-screen bg-neutral-50">
      <div className="sticky top-0 bg-white z-20 px-6 pt-12 pb-4 shadow-sm">
        <div className="flex items-center gap-4 mb-4">
          <Link href="/home">
            <button className="text-muted-foreground hover:text-foreground">
              <ArrowLeft size={24} />
            </button>
          </Link>
          <h1 className="text-xl font-bold">Search</h1>
        </div>
        
        <div className="flex gap-2">
          <div className="flex-1 h-12 bg-muted rounded-xl flex items-center px-4">
             <input className="bg-transparent w-full text-sm font-medium focus:outline-none placeholder:text-muted-foreground" placeholder="Search for food..." autoFocus />
          </div>
          <button className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
            <SlidersHorizontal size={20} />
          </button>
        </div>
      </div>

      <div className="px-6 mt-6">
        <h2 className="text-sm font-bold text-muted-foreground mb-4 uppercase tracking-wider">Top Categories</h2>
        <div className="grid grid-cols-2 gap-3 mb-8">
           {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
             <div key={cat.id} className="bg-white p-4 rounded-xl border border-border shadow-sm flex items-center gap-3 active:scale-95 transition-transform">
               <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                 {/* Placeholder for category icon logic if needed */}
                 <span className="material-symbols-rounded">{cat.icon}</span>
               </div>
               <span className="font-bold text-sm">{cat.label}</span>
             </div>
           ))}
        </div>

        <h2 className="text-sm font-bold text-muted-foreground mb-4 uppercase tracking-wider">Nearby Spots</h2>
        <div className="space-y-4">
          {FOOD_SPOTS.map(spot => (
            <Link key={spot.id} href={`/spot/${spot.id}`}>
              <div className="bg-white p-3 rounded-2xl flex gap-4 shadow-sm border border-border/50">
                <img src={spot.image} alt={spot.name} className="w-24 h-24 rounded-xl object-cover bg-muted" />
                <div className="flex-1 py-1">
                  <h3 className="font-bold text-foreground mb-1">{spot.name}</h3>
                  <p className="text-xs text-muted-foreground mb-2">{spot.category} • {spot.distance}</p>
                  <div className="flex items-center gap-1">
                     <Star size={12} className="text-yellow-500 fill-yellow-500" />
                     <span className="text-xs font-bold">{spot.rating}</span>
                     <span className="text-[10px] text-muted-foreground">({spot.reviews})</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
