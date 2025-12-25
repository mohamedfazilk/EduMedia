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
    <nav className="sticky top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-b border-slate-200/50 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
               data-testid="logo-home">
              EduConnect
            </a>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-2">
            {navItems.map(item => (
              <Link key={item.path} href={item.path}>
                <a className={`px-4 py-2 font-semibold transition-all rounded-lg ${
                  isActive(item.path)
                    ? "text-teal-600 bg-teal-50"
                    : "text-slate-700 hover:text-teal-600 hover:bg-slate-100"
                }`}
                data-testid={`nav-link-${item.label.toLowerCase()}`}>
                  {item.label}
                </a>
              </Link>
            ))}
          </div>

          {/* Apply Button */}
          <Button
            onClick={onApplyClick}
            className="hidden lg:inline-flex bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-semibold px-6 py-2 rounded-lg hover:shadow-lg transition-all"
            data-testid="nav-button-apply"
          >
            Apply Now
          </Button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-slate-700 hover:text-teal-600 transition-colors"
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden mt-4 pb-4 border-t border-slate-200/50 pt-4"
            data-testid="mobile-menu"
          >
            <div className="flex flex-col gap-3">
              {navItems.map(item => (
                <Link key={item.path} href={item.path}>
                  <a 
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 font-semibold transition-all block rounded-lg ${
                      isActive(item.path)
                        ? "text-teal-600 bg-teal-50"
                        : "text-slate-700 hover:text-teal-600 hover:bg-slate-100"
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
                className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-semibold w-full py-3 rounded-lg hover:shadow-lg transition-all"
                data-testid="mobile-nav-button-apply"
              >
                Apply Now
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
}
