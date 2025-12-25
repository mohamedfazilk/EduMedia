import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

interface NavigationProps {
  onApplyClick: () => void;
}

export default function Navigation({ onApplyClick }: NavigationProps) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location === path;

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Courses", path: "/courses" },
    { label: "Contact", path: "/contact" }
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-200/50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/">
              <a className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
                 data-testid="logo-home">
                EduConnect
              </a>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map(item => (
                <Link key={item.path} href={item.path}>
                  <a className={`font-semibold transition-all ${
                    isActive(item.path)
                      ? "text-blue-600"
                      : "text-gray-700 hover:text-blue-600"
                  }`}
                  data-testid={`nav-link-${item.label.toLowerCase()}`}>
                    {item.label}
                  </a>
                </Link>
              ))}
              
              <Button
                onClick={onApplyClick}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-6 py-2 rounded-lg hover:shadow-lg transition-all"
                data-testid="nav-button-apply"
              >
                Apply Now
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700 hover:text-blue-600 transition-colors"
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden mt-4 pb-4 border-t border-gray-200/50 pt-4"
              data-testid="mobile-menu"
            >
              <div className="flex flex-col gap-4">
                {navItems.map(item => (
                  <Link key={item.path} href={item.path}>
                    <a 
                      onClick={() => setMobileMenuOpen(false)}
                      className={`font-semibold transition-all block ${
                        isActive(item.path)
                          ? "text-blue-600"
                          : "text-gray-700 hover:text-blue-600"
                      }`}
                      data-testid={`mobile-nav-link-${item.label.toLowerCase()}`}
                    >
                      {item.label}
                    </a>
                  </Link>
                ))}
                
                <Button
                  onClick={() => {
                    onApplyClick();
                    setMobileMenuOpen(false);
                  }}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold w-full py-3 rounded-lg hover:shadow-lg transition-all"
                  data-testid="mobile-nav-button-apply"
                >
                  Apply Now
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Spacer for fixed nav */}
      <div className="h-16" />
    </>
  );
}
