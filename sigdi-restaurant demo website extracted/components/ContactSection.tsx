
import React from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { ADDRESS, PHONE_NUMBER, EMAIL, BUSINESS_HOURS } from '../constants';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Contact Details */}
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8">Visit Us</h2>
            <p className="text-zinc-400 text-lg mb-12 leading-relaxed">
              We are located in the heart of Solapur. Come witness the dance of flames at Sigdi.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-orange-600/10 flex items-center justify-center group-hover:bg-orange-600 transition-all">
                  <MapPin className="text-orange-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Our Location</h4>
                  <p className="text-zinc-400 max-w-xs">{ADDRESS}</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-orange-600/10 flex items-center justify-center group-hover:bg-orange-600 transition-all">
                  <Phone className="text-orange-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Reservation & Support</h4>
                  <p className="text-zinc-400">{PHONE_NUMBER}</p>
                  <p className="text-zinc-400">{EMAIL}</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-orange-600/10 flex items-center justify-center group-hover:bg-orange-600 transition-all">
                  <Clock className="text-orange-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-4">Business Hours</h4>
                  <div className="space-y-2">
                    {BUSINESS_HOURS.map((item) => (
                      <div key={item.day} className="flex justify-between gap-8 text-sm">
                        <span className="text-zinc-300">{item.day}</span>
                        <span className="text-orange-500 font-medium">{item.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form & Map */}
          <div className="space-y-8">
            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-serif text-white mb-6">Reservation Inquiry</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    placeholder="Your Name"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                  />
                  <input 
                    type="tel" 
                    placeholder="Phone Number"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>
                <input 
                  type="email" 
                  placeholder="Email Address"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <input 
                    type="date" 
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                  />
                  <input 
                    type="number" 
                    placeholder="Guests"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>
                <textarea 
                  rows={3} 
                  placeholder="Special Requests"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors resize-none"
                ></textarea>
                <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" /> Confirm Availability
                </button>
              </form>
            </div>

            <div className="h-64 rounded-3xl overflow-hidden grayscale contrast-125 border border-zinc-800">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3801.4055279401826!2d75.9064092758807!3d17.67840139498065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc5da4f16503c75%3A0xc31248039d997a06!2sManik%20Chowk%2C%20Solapur!5e0!3m2!1sen!2sin!4v1715432000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
