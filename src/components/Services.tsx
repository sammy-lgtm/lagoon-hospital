import React from "react";
import { motion } from "framer-motion";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { SERVICES, CENTERS_OF_EXCELLENCE } from "./Constant";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "../components/Button";
import { BookingModal } from "./BookingModal";

const FadeIn: React.FC<{ children: React.ReactNode; delay?: number }> = ({
  children,
  delay = 0,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

export const Services: React.FC = () => {
  const [isBookingOpen, setIsBookingOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center pt-20 overflow-hidden bg-primary">
          <div className="absolute inset-0 opacity-20">
            <img
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=2000"
              alt="Services Hero"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6">
                Clinical Services
              </h1>
              <p className="text-lg md:text-xl text-neutral-300 max-w-2xl mx-auto">
                Comprehensive, patient-centered care across a wide range of
                medical specialties.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES.map((service, i) => (
                <FadeIn key={service.id} delay={i * 0.1}>
                  <div className="group p-8 rounded-2xl border border-neutral-100 bg-neutral-50 hover:bg-white hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                    <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary mb-6 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <service.icon className="w-7 h-7" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-primary mb-3">
                      {service.title}
                    </h3>
                    <p className="text-neutral-500 mb-6 flex-grow">
                      {service.description}
                    </p>

                    <ul className="space-y-2 mb-8">
                      {[
                        "Specialist Consultation",
                        "Advanced Diagnostics",
                        "Inpatient Care",
                      ].map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-center gap-2 text-sm text-neutral-600"
                        >
                          <CheckCircle2 className="w-4 h-4 text-secondary" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => setIsBookingOpen(true)}
                    >
                      Book Appointment
                    </Button>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Centers of Excellence Detail */}
        <section className="py-24 bg-neutral-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-4">
                Centres of Excellence
              </h2>
              <p className="text-neutral-500 max-w-2xl mx-auto">
                Our specialized centers provide cutting-edge treatment and care
                for complex medical conditions.
              </p>
            </div>

            <div className="space-y-24">
              {CENTERS_OF_EXCELLENCE.map((center, i) => (
                <FadeIn key={center.id}>
                  <div
                    className={`flex flex-col lg:flex-row gap-12 items-center ${
                      i % 2 === 1 ? "lg:flex-row-reverse" : ""
                    }`}
                  >
                    <div className="flex-1 w-full">
                      <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video">
                        <img
                          src={center.image}
                          alt={center.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-1 rounded-full text-sm font-bold text-primary">
                          {center.location} Location
                        </div>
                      </div>
                    </div>
                    <div className="flex-1 space-y-6">
                      <h3 className="font-serif text-3xl font-bold text-primary">
                        {center.title}
                      </h3>
                      <p className="text-lg text-neutral-600">
                        {center.description}
                      </p>
                      <p className="text-neutral-500 leading-relaxed">
                        Our {center.title} department is staffed by
                        internationally trained specialists and equipped with
                        the latest technology to ensure the best possible
                        outcomes for our patients.
                      </p>
                      <Button onClick={() => setIsBookingOpen(true)}>
                        Consult a Specialist
                      </Button>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <BookingModal
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
        />
      </main>
      <Footer />
    </div>
  );
};
