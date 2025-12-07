import React, { useState } from 'react';
import { X, CheckCircle } from 'lucide-react';
import { Button } from './Button';
import { motion, AnimatePresence } from 'framer-motion';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'form' | 'success'>('form');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setStep('success');
    }, 1000);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => setStep('form'), 300); // Reset after animation
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          />
          
          {/* Modal Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg pointer-events-auto overflow-hidden relative">
              <button 
                onClick={handleClose}
                className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {step === 'form' ? (
                <div className="p-8">
                  <h3 className="font-serif text-2xl font-bold text-primary mb-2">Book an Appointment</h3>
                  <p className="text-neutral-500 mb-6 text-sm">Fill in your details and we will confirm your slot shortly.</p>
                  
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">First Name</label>
                        <input required type="text" className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all" placeholder="John" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Last Name</label>
                        <input required type="text" className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all" placeholder="Doe" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Email Address</label>
                      <input required type="email" className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Phone Number</label>
                      <input required type="tel" className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all" placeholder="+234..." />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Department</label>
                      <select className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all">
                        <option>General Medicine</option>
                        <option>Cardiology</option>
                        <option>Paediatrics</option>
                        <option>Obstetrics & Gynaecology</option>
                        <option>Wellness Checkup</option>
                      </select>
                    </div>

                    <div className="pt-4">
                      <Button type="submit" fullWidth>Confirm Booking</Button>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="p-12 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-primary mb-2">Request Received</h3>
                  <p className="text-neutral-500 mb-6">Thank you. Our team will contact you shortly to confirm your appointment time.</p>
                  <Button onClick={handleClose} variant="outline">Close</Button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};