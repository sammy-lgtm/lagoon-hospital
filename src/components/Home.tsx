import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import { BookingModal } from '../components/BookingModal';
import { 
  QuickAccess, 
  AboutSection, 
  CentersOfExcellenceSection, 
  ServicesGrid, 
  DoctorSpotlight, 
  WellnessSection,
  TestimonialsSection,
  NewsSection,
  CallToAction
} from '../components/HomeSections';

const Hero: React.FC = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden" id="home">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-hero-pattern bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/40 lg:to-transparent" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white text-sm font-medium mb-6 border border-white/20">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                JCI Accredited Facility
              </div>
              
              <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
                World-Class Healthcare, <br/>
                <span className="text-secondary-light">Close to Home.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-neutral-200 mb-8 max-w-xl leading-relaxed">
                Delivering patient-first, internationally accredited medical care across Lagos. 
                We are committed to your wellness journey.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" onClick={() => setIsBookingOpen(true)}>Book Appointment</Button>
                <Link to="/#doctors">
                  <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary">
                    Find a Doctor
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative mt-12 lg:mt-0"
          >
             <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 transform rotate-2 hover:rotate-0 transition-transform duration-500 max-w-xs md:max-w-sm mx-auto">
               <img 
                 src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop" 
                 alt="Doctor" 
                 className="w-full h-[350px] md:h-[450px] object-cover"
               />
               <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/90 to-transparent p-6 text-white pt-20">
                  <p className="font-serif font-bold text-lg">Dr. Adebayo Okafor</p>
                  <p className="text-secondary text-sm">Head of Cardiology</p>
               </div>
             </div>
             
             {/* Decorative blob behind */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-secondary/20 rounded-full blur-[100px] -z-10"></div>
          </motion.div>
        </div>
      </div>
      
      {/* Floating decorative element */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        className="absolute bottom-8 right-10 hidden md:block z-20"
      >
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 max-w-xs text-white">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
              <Play className="w-4 h-4 fill-white" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider opacity-70">Watch Story</p>
              <p className="font-bold font-serif">A Legacy of Care</p>
            </div>
          </div>
        </div>
      </motion.div>

      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </section>
  );
};

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900 selection:bg-secondary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <QuickAccess />
        <CentersOfExcellenceSection />
        <AboutSection />
        <ServicesGrid />
        <DoctorSpotlight />
        <WellnessSection />
        <TestimonialsSection />
        <NewsSection />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};
