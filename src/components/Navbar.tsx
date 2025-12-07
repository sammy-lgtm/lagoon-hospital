import React, { useState, useEffect } from "react";
import { Menu, X, Phone, Calendar, Plus } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS } from "./Constant";
import { Button } from "./Button";
import { BookingModal } from "./BookingModal";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle scroll to hash when location changes
  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-md shadow-md py-3"
            : "bg-white py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
              <Plus className="w-7 h-7 text-white stroke-[3]" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold text-primary tracking-tight leading-none group-hover:text-secondary transition-colors">
                IWOSAN
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-secondary font-semibold leading-tight">
                Lagoon Hospitals
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="text-sm font-medium text-primary hover:text-secondary transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => setIsEmergencyOpen(true)}
              className="flex items-center gap-2 text-primary hover:text-secondary transition-colors text-sm font-medium"
            >
              <Phone className="w-4 h-4" />
              <span>Emergency</span>
            </button>
            <Button onClick={() => setIsBookingOpen(true)} size="sm">
              <Calendar className="w-4 h-4 mr-2" />
              Book Appointment
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-neutral-100 shadow-xl p-4 flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="text-base font-medium text-primary py-2 border-b border-neutral-50 last:border-0"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={() => {
                setIsEmergencyOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="text-base font-medium text-red-600 py-2 border-b border-neutral-50 flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Emergency
            </button>
            <div className="pt-2 flex flex-col gap-3">
              <Button
                fullWidth
                onClick={() => {
                  setIsBookingOpen(true);
                  setIsMobileMenuOpen(false);
                }}
              >
                Book Appointment
              </Button>
            </div>
          </div>
        )}
      </header>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />

      {/* Emergency Popup Modal */}
      <AnimatePresence>
        {isEmergencyOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
              onClick={() => setIsEmergencyOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 z-[60] flex items-center justify-center p-4 pointer-events-none"
            >
              <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm pointer-events-auto overflow-hidden relative p-6 text-center">
                <button
                  onClick={() => setIsEmergencyOpen(false)}
                  className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-red-600" />
                </div>

                <h3 className="font-serif text-2xl font-bold text-primary mb-2">
                  Emergency Contact
                </h3>
                <p className="text-neutral-500 text-sm mb-6">
                  For immediate medical assistance, please call our 24/7
                  emergency lines.
                </p>

                <div className="space-y-3">
                  <a
                    href="tel:112"
                    className="flex items-center justify-center gap-3 w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-xl transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                    Call 112 (Emergency)
                  </a>

                  <a
                    href="tel:+23412345678"
                    className="flex items-center justify-center gap-3 w-full bg-neutral-100 hover:bg-neutral-200 text-primary font-medium py-3 px-4 rounded-xl transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                    Call +234 1 234 5678
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
