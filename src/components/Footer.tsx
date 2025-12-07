import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white pt-20 pb-10" id="contact">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex flex-col">
              <span className="font-serif text-3xl font-bold tracking-tight">IWOSAN</span>
              <span className="text-xs uppercase tracking-[0.2em] text-secondary font-semibold">Lagoon Hospitals</span>
            </div>
            <p className="text-neutral-300 text-sm leading-relaxed">
              Delivering patient-first, internationally accredited medical care across Nigeria since 1986.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center hover:bg-secondary transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-neutral-300">
              <li><a href="#" className="hover:text-secondary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Find a Doctor</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Specialties</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Wellness Packages</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">News & Media</a></li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">Our Locations</h4>
            <ul className="space-y-4 text-sm text-neutral-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary shrink-0" />
                <span>
                  <strong className="block text-white">Victoria Island</strong>
                  17B Bishop Kale Abayomi St, Victoria Island, Lagos
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary shrink-0" />
                <span>
                  <strong className="block text-white">Ikeja</strong>
                  97/99 Obafemi Awolowo Way, Ikeja, Lagos
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary shrink-0" />
                <span>
                  <strong className="block text-white">Ikoyi</strong>
                  11B Osborne Rd, Ikoyi, Lagos
                </span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-neutral-300">
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-secondary" />
                <span>+234 1 234 5678 (General)</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-red-500" />
                <span className="text-red-400 font-semibold">112 (Emergency)</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-secondary" />
                <span>info@iwosanlagoon.com</span>
              </li>
            </ul>
            
            <div className="mt-8">
              <h5 className="font-medium text-white mb-2">Subscribe to our newsletter</h5>
              <div className="flex gap-2">
                <input type="email" placeholder="Email address" className="bg-primary-light border-none rounded px-3 py-2 text-sm w-full focus:ring-1 focus:ring-secondary" />
                <button className="bg-secondary px-3 py-2 rounded text-sm font-medium hover:bg-secondary-light transition-colors">Go</button>
              </div>
            </div>
          </div>

        </div>
        
        <div className="border-t border-primary-light pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-400">
          <p>&copy; {new Date().getFullYear()} Iwosan Lagoon Hospitals. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Patients Rights</a>
          </div>
        </div>
      </div>
    </footer>
  );
};