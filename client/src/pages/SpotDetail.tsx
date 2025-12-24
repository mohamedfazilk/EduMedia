import { Link, useRoute } from "wouter";
import { ArrowLeft, Star, Heart, Share2, Clock, MapPin, ChevronRight, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import { FOOD_SPOTS, REVIEWS } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export default function SpotDetail() {
  const [match, params] = useRoute("/spot/:id");
  const spot = FOOD_SPOTS.find(s => s.id === params?.id);

  if (!spot) return <div>Spot not found</div>;

  return (
    <div className="bg-white min-h-screen pb-24 relative">
      {/* Hero Image */}
      <div className="relative h-[40vh] w-full">
        <img src={spot.image} alt={spot.name} className="w-full h-full object-cover" />
        
        {/* Header Actions */}
        <div className="absolute top-0 left-0 right-0 p-6 pt-12 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent">
          <Link href="/home">
            <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors">
              <ArrowLeft size={20} />
            </button>
          </Link>
          <div className="flex gap-3">
             <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors">
              <Share2 size={20} />
            </button>
            <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors">
              <Heart size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Content Sheet */}
      <div className="relative -mt-10 bg-white rounded-t-[2.5rem] px-8 pt-8 min-h-[60vh] shadow-2xl">
        <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mb-6 opacity-50" />

        <div className="flex justify-between items-start mb-2">
          <h1 className="text-2xl font-bold text-foreground w-3/4">{spot.name}</h1>
          <div className="flex flex-col items-end">
             <div className="flex items-center gap-1 bg-primary px-2.5 py-1 rounded-xl text-white shadow-lg shadow-primary/25">
               <Star size={14} className="fill-white" />
               <span className="text-sm font-bold">{spot.rating}</span>
             </div>
             <span className="text-[10px] text-muted-foreground mt-1">{spot.reviews} reviews</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-muted-foreground text-sm mb-6">
          <MapPin size={14} />
          <span>{spot.location}</span>
          <span>•</span>
          <span>{spot.distance}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-8">
           <button className="flex-1 bg-primary text-white font-bold py-3 rounded-2xl shadow-lg shadow-primary/25 active:scale-95 transition-transform flex items-center justify-center gap-2">
             <span>Get Directions</span>
             <ChevronRight size={18} />
           </button>
           <button className="aspect-square bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center">
             <MessageSquare size={20} />
           </button>
        </div>

        {/* Popular Dish */}
        <div className="mb-8">
          <h3 className="text-md font-bold mb-3 flex items-center gap-2">
            Popular Dish <span className="text-xs font-normal text-muted-foreground">(Must Try)</span>
          </h3>
          <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-2xl">🔥</div>
            <div>
              <p className="font-bold text-foreground">{spot.popularDish}</p>
              <p className="text-xs text-muted-foreground">Highly recommended by 85% of visitors</p>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="mb-8">
          <h3 className="text-md font-bold mb-3">About</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {spot.description}
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
             {spot.tags.map(tag => (
               <span key={tag} className="text-xs font-medium px-3 py-1.5 bg-muted rounded-lg text-muted-foreground">
                 {tag}
               </span>
             ))}
          </div>
        </div>

        {/* Reviews Preview */}
        <div className="mb-8">
           <h3 className="text-md font-bold mb-4">Reviews</h3>
           <div className="space-y-4">
             {REVIEWS.map(review => (
               <div key={review.id} className="border-b border-border pb-4 last:border-0">
                 <div className="flex items-center gap-3 mb-2">
                   <img src={review.avatar} alt={review.user} className="w-8 h-8 rounded-full bg-muted" />
                   <div>
                     <p className="text-sm font-bold">{review.user}</p>
                     <div className="flex text-yellow-400">
                       {[...Array(5)].map((_, i) => (
                         <Star key={i} size={10} className={cn("fill-current", i >= review.rating && "text-muted")} />
                       ))}
                     </div>
                   </div>
                   <span className="text-[10px] text-muted-foreground ml-auto">{review.date}</span>
                 </div>
                 <p className="text-xs text-muted-foreground leading-relaxed pl-11">{review.text}</p>
               </div>
             ))}
           </div>
           <button className="w-full mt-4 py-3 border border-border rounded-xl text-sm font-semibold hover:bg-muted/50 transition-colors">
             Read All Reviews
           </button>
        </div>
      </div>
    </div>
  );
}
