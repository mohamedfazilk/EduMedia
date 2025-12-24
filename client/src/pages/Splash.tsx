import { useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import logo from "@assets/generated_images/minimalist_food_app_logo_icon.png";

export default function Splash() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLocation("/home");
    }, 2500);
    return () => clearTimeout(timer);
  }, [setLocation]);

  return (
    <div className="h-screen w-full bg-primary flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center z-10"
      >
        <div className="bg-white p-6 rounded-[2rem] shadow-xl mb-6">
          <img src={logo} alt="TasteMap Logo" className="w-24 h-24 object-contain" />
        </div>
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">TasteMap</h1>
        <p className="text-white/80 text-sm font-medium tracking-wide">Find the Best Food Spots Near You</p>
      </motion.div>
    </div>
  );
}
