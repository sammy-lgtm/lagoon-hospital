import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  Search,
  Activity,
  CheckCircle2,
  Star,
  Calendar,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./Button";
import {
  CENTERS_OF_EXCELLENCE,
  SERVICES,
  DOCTORS,
  TESTIMONIALS,
  NEWS_ITEMS,
} from "./Constant";
import { BookingModal } from "./BookingModal";

// Animation Helper
const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export const QuickAccess: React.FC = () => {
  const cards = [
    {
      title: "Find a Doctor",
      icon: Search,
      desc: "Search by specialty or name",
    },
    { title: "Our Locations", icon: MapPin, desc: "Find a centre near you" },
    { title: "Emergency Care", icon: Activity, desc: "24/7 Rapid Response" },
  ];

  return (
    <div className="container mx-auto px-4 md:px-6 -mt-16 relative z-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-neutral-100 group cursor-pointer"
          >
            <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary mb-4 group-hover:bg-secondary group-hover:text-white transition-colors">
              <card.icon className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-primary mb-2">
              {card.title}
            </h3>
            <p className="text-neutral-500 text-sm">{card.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export const AboutSection: React.FC = () => {
  return (
    <section className="py-24 bg-white" id="about">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeIn}>
            <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2 block">
              Our Legacy
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight">
              Pioneering Private Healthcare Since 1986
            </h2>
            <p className="text-neutral-600 text-lg mb-6 leading-relaxed">
              Iwosan Lagoon Hospitals has been at the forefront of medical
              excellence in Nigeria for over three decades. With our acquisition
              by Iwosan Investments, we have reinforced our commitment to
              strengthening healthcare infrastructure and access.
            </p>
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center gap-2 text-primary font-medium">
                <CheckCircle2 className="w-5 h-5 text-secondary" />
                <span>JCI Accredited</span>
              </div>
              <div className="flex items-center gap-2 text-primary font-medium">
                <CheckCircle2 className="w-5 h-5 text-secondary" />
                <span>World-Class Facilities</span>
              </div>
            </div>
            <Link to="/about">
              <Button variant="outline" className="group">
                More About Us{" "}
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&q=80&w=800"
                alt="Hospital Exterior"
                className="rounded-2xl shadow-lg mt-12"
              />
              <img
                src="https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&q=80&w=800"
                alt="Doctor with Patient"
                className="rounded-2xl shadow-lg"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-secondary text-white p-6 rounded-xl shadow-xl hidden md:block">
              <p className="font-serif text-3xl font-bold">35+</p>
              <p className="text-sm font-medium">Years of Excellence</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const CentersOfExcellenceSection: React.FC = () => {
  return (
    <section className="py-24 bg-neutral-50 overflow-hidden" id="services">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-4">
            Centres of Excellence
          </h2>
          <p className="text-neutral-500">
            Our multi-site network operates distinct hubs of specialized care,
            ensuring expert treatment for every condition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CENTERS_OF_EXCELLENCE.map((center, i) => (
            <motion.div
              key={center.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg group hover:shadow-xl transition-shadow"
            >
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10" />
                <img
                  src={center.image}
                  alt={center.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-primary text-xs font-bold px-3 py-1 rounded-full z-20">
                  {center.location}
                </div>
              </div>
              <div className="p-8">
                <h3 className="font-serif text-xl font-bold text-primary mb-3">
                  {center.title}
                </h3>
                <p className="text-neutral-500 text-sm mb-6">
                  {center.description}
                </p>
                <Link
                  to="/services"
                  className="text-secondary font-medium text-sm flex items-center hover:text-secondary-dark transition-colors"
                >
                  Learn more <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const ServicesGrid: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2 block">
              Comprehensive Care
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">
              Featured Specialties
            </h2>
          </div>
          <Link to="/services" className="hidden md:block">
            <Button variant="ghost">
              View All Services <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <Link key={service.id} to={service.link} className="block h-full">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-6 rounded-2xl border border-neutral-100 bg-neutral-50 hover:bg-primary hover:border-primary transition-all duration-300 h-full"
              >
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary mb-4 group-hover:text-secondary transition-colors">
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-primary group-hover:text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-neutral-500 text-sm group-hover:text-neutral-300">
                  {service.description}
                </p>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export const DoctorSpotlight: React.FC = () => {
  const [bookingOpen, setBookingOpen] = React.useState(false);

  return (
    <section className="py-24 bg-primary text-white" id="doctors">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Meet Our Specialists
          </h2>
          <p className="text-neutral-300">
            Experts in their fields, dedicated to providing compassionate,
            world-class care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {DOCTORS.map((doctor, i) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all group"
            >
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-secondary"
                />
                <div>
                  <h3 className="font-serif text-lg font-bold">
                    {doctor.name}
                  </h3>
                  <p className="text-secondary text-sm">{doctor.specialty}</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm text-neutral-400 border-t border-white/10 pt-4 mt-4">
                <span>{doctor.availability}</span>
                <button
                  onClick={() => setBookingOpen(true)}
                  className="text-white hover:text-secondary font-medium transition-colors"
                >
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="white" onClick={() => setBookingOpen(true)}>
            Find a Doctor
          </Button>
        </div>
      </div>
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </section>
  );
};

export const WellnessSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#F0FDF4]" id="wellness">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 order-2 md:order-1">
            <div className="relative">
              <div className="absolute -inset-4 bg-secondary/20 rounded-full blur-3xl"></div>
              <img
                src="https://images.unsplash.com/photo-1544367563-12123d896889?auto=format&fit=crop&q=80&w=800"
                alt="Wellness"
                className="relative rounded-2xl shadow-xl z-10"
              />
            </div>
          </div>
          <motion.div className="flex-1 order-1 md:order-2" {...fadeIn}>
            <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2 block">
              Holistic Health
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary mb-6">
              Wellness & Preventive Care
            </h2>
            <p className="text-neutral-600 text-lg mb-8">
              Beyond curative medicine, our Wellness Centre focuses on keeping
              you healthy. We offer comprehensive health assessments, lifestyle
              management, and preventive screenings tailored to your age and
              risk profile.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                "Comprehensive Health Checks",
                "Corporate Wellness Programs",
                "Nutritional Counseling",
                "Mental Health Support",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 text-primary font-medium"
                >
                  <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <Button>Explore Packages</Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      setItemsPerView(window.innerWidth >= 768 ? 2 : 1);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + itemsPerView;
        return next >= TESTIMONIALS.length ? 0 : next;
      });
    }, 6000);
    return () => clearInterval(interval);
  }, [itemsPerView]);

  const visibleTestimonials = TESTIMONIALS.slice(
    currentIndex,
    currentIndex + itemsPerView
  );

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-4">
            Patient Stories
          </h2>
          <p className="text-neutral-500">
            Real stories from people who trusted us with their lives.
          </p>
        </div>

        <div className="min-h-[320px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="flex gap-6 justify-center w-full absolute top-0"
            >
              {visibleTestimonials.map((t) => (
                <div key={t.id} className="flex-1 w-full">
                  <div className="bg-neutral-50 p-8 rounded-2xl h-full shadow-sm relative hover:shadow-md transition-all duration-500">
                    <div className="flex items-start gap-4">
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-12 h-12 rounded-full object-cover shrink-0"
                      />
                      <div>
                        <h4 className="font-bold text-primary font-serif">
                          {t.name}
                        </h4>
                        <span className="text-xs text-secondary font-semibold uppercase tracking-wide">
                          {t.specialtyUsed}
                        </span>
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="flex text-accent mb-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <p className="text-neutral-600 italic leading-relaxed">
                        "{t.quote}"
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {Array.from({
            length: Math.ceil(TESTIMONIALS.length / itemsPerView),
          }).map((_, pageIdx) => (
            <button
              key={pageIdx}
              onClick={() => setCurrentIndex(pageIdx * itemsPerView)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                Math.floor(currentIndex / itemsPerView) === pageIdx
                  ? "bg-secondary w-6"
                  : "bg-neutral-200"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export const NewsSection: React.FC = () => {
  return (
    <section className="py-24 bg-neutral-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center mb-12">
          <h2 className="font-serif text-3xl font-bold text-primary">
            Latest News
          </h2>
          <Link to="/about">
            <Button variant="ghost">View All</Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {NEWS_ITEMS.map((news, i) => (
            <motion.div
              key={news.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-neutral-400 mb-3">
                  <Calendar className="w-3 h-3" />
                  <span>{news.date}</span>
                  <span className="w-1 h-1 bg-neutral-300 rounded-full"></span>
                  <span className="text-secondary font-medium">
                    {news.category}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold text-primary mb-2 group-hover:text-secondary transition-colors">
                  {news.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const CallToAction: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-6">
          Need Care? Our Experts Are Ready.
        </h2>
        <p className="text-neutral-300 text-lg mb-8 max-w-2xl mx-auto">
          Book an appointment today with Nigeria's leading private healthcare
          specialists.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" variant="primary" onClick={() => setIsOpen(true)}>
            Book Appointment Now
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-white border-white hover:bg-white hover:text-primary"
            onClick={() => setIsOpen(true)}
          >
            Contact Us
          </Button>
        </div>
      </div>
      <BookingModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </section>
  );
};
