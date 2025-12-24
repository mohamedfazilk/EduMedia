import { Link } from "wouter";
import { User, Settings, Bell, Heart, LogOut, ChevronRight } from "lucide-react";
import logo from "@assets/generated_images/minimalist_food_app_logo_icon.png";

export default function Profile() {
  return (
    <div className="pb-24 min-h-screen bg-neutral-50">
      {/* Header Profile Card */}
      <div className="bg-white p-8 pt-16 rounded-b-[2rem] shadow-sm mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-full bg-muted p-1 border-2 border-primary">
            <img src="https://i.pravatar.cc/300" alt="User" className="w-full h-full rounded-full object-cover" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Foodie Explorer</h1>
            <p className="text-muted-foreground text-sm">New York, USA</p>
          </div>
        </div>

        <div className="flex justify-between gap-4">
          <div className="flex-1 bg-neutral-50 p-4 rounded-xl text-center border border-border">
            <p className="text-2xl font-bold text-primary">24</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Reviews</p>
          </div>
          <div className="flex-1 bg-neutral-50 p-4 rounded-xl text-center border border-border">
            <p className="text-2xl font-bold text-primary">12</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Saved</p>
          </div>
          <div className="flex-1 bg-neutral-50 p-4 rounded-xl text-center border border-border">
            <p className="text-2xl font-bold text-primary">850</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Points</p>
          </div>
        </div>
      </div>

      {/* Menu Options */}
      <div className="px-6 space-y-3">
        {[
          { icon: Bell, label: "Notifications" },
          { icon: Heart, label: "Favorite Spots" },
          { icon: Settings, label: "Settings" },
          { icon: LogOut, label: "Log Out", danger: true }
        ].map((item, idx) => (
          <button key={idx} className="w-full bg-white p-4 rounded-2xl flex items-center justify-between border border-border/50 shadow-sm active:scale-98 transition-transform">
             <div className="flex items-center gap-4">
               <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.danger ? 'bg-red-50 text-red-500' : 'bg-primary/5 text-primary'}`}>
                 <item.icon size={20} />
               </div>
               <span className={`font-semibold ${item.danger ? 'text-red-500' : 'text-foreground'}`}>{item.label}</span>
             </div>
             <ChevronRight size={18} className="text-muted-foreground" />
          </button>
        ))}
      </div>
      
      <div className="mt-12 text-center">
         <img src={logo} alt="Logo" className="w-8 h-8 mx-auto opacity-20 grayscale mb-2" />
         <p className="text-[10px] text-muted-foreground">TasteMap v1.0.0</p>
      </div>
    </div>
  );
}
