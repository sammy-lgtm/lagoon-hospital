import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Award, Users, Globe, Building2, Heart } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import { CallToAction } from '../components/HomeSections';

const FadeIn: React.FC<{ children: React.ReactNode; delay?: number }> = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

export const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center pt-20 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-primary/80 z-10" />
            <img 
              src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?q=80&w=2647&auto=format&fit=crop" 
              alt="Medical Team" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="container mx-auto px-4 md:px-6 relative z-20 text-center text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">About Us</h1>
              <p className="text-lg md:text-xl text-neutral-200 max-w-2xl mx-auto">
                A legacy of clinical excellence, dedicated to world-class patient care in Nigeria since 1986.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Our Story / Introduction */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <FadeIn>
                <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2 block">Our Story</span>
                <h2 className="font-serif text-4xl font-bold text-primary mb-6">Pioneering Private Healthcare</h2>
                <div className="space-y-4 text-neutral-600 leading-relaxed">
                  <p>
                    Lagoon Hospitals was founded in 1986 with its first facility in Apapa, Lagos. Over the decades, 
                    we have grown into one of the largest private tertiary-care providers in Nigeria, known for setting 
                    standards in medical service delivery.
                  </p>
                  <p>
                    In 2021, the group was acquired by <strong>Iwosan Investments Limited</strong>, a forward-thinking healthcare 
                    investment company. Following this acquisition, we repositioned as <strong>Iwosan Lagoon Hospitals</strong>, 
                    renewing our commitment to strengthening healthcare infrastructure and reducing medical tourism in Nigeria.
                  </p>
                </div>
              </FadeIn>
              <FadeIn delay={0.2}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4 mt-8">
                    <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600" className="rounded-2xl shadow-lg w-full h-64 object-cover" alt="History 1" />
                    <div className="bg-primary p-6 rounded-2xl text-white">
                      <p className="font-serif text-4xl font-bold mb-1">1986</p>
                      <p className="text-sm opacity-80">Established our first hospital in Apapa</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-secondary/10 p-6 rounded-2xl text-primary">
                      <p className="font-serif text-4xl font-bold mb-1">35+</p>
                      <p className="text-sm font-medium">Years of Medical Excellence</p>
                    </div>
                    <img src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=600" className="rounded-2xl shadow-lg w-full h-64 object-cover" alt="History 2" />
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="py-24 bg-neutral-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-4">Our Brand Promise</h2>
              <p className="text-neutral-500">
                "We will look after you." This motto drives every interaction, ensuring patient-first, world-class care.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Heart,
                  title: "Patient-First Care",
                  desc: "We prioritize the comfort, safety, and dignity of every patient, offering a holistic approach to healing."
                },
                {
                  icon: Globe,
                  title: "Global Standards",
                  desc: "We benchmark our services against international best practices to minimize the need for medical tourism."
                },
                {
                  icon: Building2,
                  title: "Capacity Building",
                  desc: "We are committed to training medical professionals and improving the overall healthcare infrastructure in Nigeria."
                }
              ].map((item, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100 h-full hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary mb-6">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-primary mb-3">{item.title}</h3>
                    <p className="text-neutral-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Accreditation Section */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="bg-primary rounded-3xl p-8 md:p-16 relative overflow-hidden">
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"></div>
              
              <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1 text-center md:text-left">
                  <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 px-4 py-1.5 rounded-full text-white text-xs font-bold uppercase tracking-wider mb-6">
                    <Award className="w-4 h-4 text-accent" />
                    Gold Seal Approval
                  </div>
                  <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-6">JCI Accredited</h2>
                  <p className="text-neutral-200 text-lg mb-8 leading-relaxed">
                    Iwosan Lagoon Hospitals is accredited by the Joint Commission International (JCI), the gold standard in global healthcare. 
                    This accreditation validates our unwavering commitment to patient safety and quality of care.
                  </p>
                  <Button variant="white">Learn About Quality & Safety</Button>
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="bg-white p-8 rounded-full shadow-2xl w-64 h-64 flex items-center justify-center">
                     {/* Placeholder for JCI Logo */}
                     <div className="text-center">
                       <Award className="w-20 h-20 text-accent mx-auto mb-2" />
                       <span className="block font-serif font-bold text-primary text-xl">JCI</span>
                       <span className="text-xs text-neutral-500 uppercase tracking-widest">Accredited</span>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline / Expansion */}
        <section className="py-24 bg-neutral-50">
           <div className="container mx-auto px-4 md:px-6">
             <div className="max-w-4xl mx-auto">
               <div className="text-center mb-16">
                 <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">Our Journey of Expansion</h2>
               </div>
               
               <div className="space-y-12 relative before:content-[''] before:absolute before:left-4 md:before:left-1/2 before:top-0 before:bottom-0 before:w-0.5 before:bg-neutral-200">
                  {[
                    { year: '1986', title: 'Foundation', desc: 'First facility opened in Apapa, Lagos.' },
                    { year: '2000', title: 'Expansion to Ikeja', desc: 'Launch of the Ikeja branch, now a Centre of Excellence for Mother & Child care.' },
                    { year: '2002', title: 'Victoria Island Launch', desc: 'Opened the VI branch, focusing on Cardiology and specialist care.' },
                    { year: '2011', title: 'JCI Accreditation', desc: 'Became one of the first hospitals in Sub-Saharan Africa to receive the JCI Gold Seal.' },
                    { year: '2021', title: 'Iwosan Acquisition', desc: 'Acquired by Iwosan Investments, rebranding to Iwosan Lagoon Hospitals with a renewed vision.' }
                  ].map((item, index) => (
                    <FadeIn key={index}>
                      <div className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                        <div className="flex-1 md:text-right">
                          <div className={`${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                             <span className="text-secondary font-bold text-xl">{item.year}</span>
                             <h3 className="font-serif text-xl font-bold text-primary">{item.title}</h3>
                             <p className="text-neutral-500 text-sm mt-2">{item.desc}</p>
                          </div>
                        </div>
                        <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-secondary rounded-full border-4 border-white shadow-sm z-10 mt-1.5 md:mt-0"></div>
                        <div className="flex-1 hidden md:block"></div>
                      </div>
                    </FadeIn>
                  ))}
               </div>
             </div>
           </div>
        </section>

        <CallToAction />
      </main>
      
      <Footer />
    </div>
  );
};