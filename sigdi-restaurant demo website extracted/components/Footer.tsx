
import React from 'react';
import { RESTAURANT_NAME, ADDRESS } from '../constants';
import { Instagram, Facebook, Twitter, UtensilsCrossed } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <UtensilsCrossed className="w-8 h-8 text-orange-600" />
              <span className="text-3xl font-serif font-bold text-white">{RESTAURANT_NAME}</span>
            </div>
            <p className="text-zinc-400 max-w-sm leading-relaxed mb-8">
              At Sigdi, we redefine the traditional charcoal cooking experience. Our chefs combine age-old techniques with contemporary presentation to bring you the true soul of Indian cuisine.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-orange-500 hover:border-orange-500 transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Discover</h4>
            <ul className="space-y-4">
              {['Home', 'About Our Story', 'Menu Highlights', 'Reservations', 'Private Dining'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-zinc-500 hover:text-orange-500 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4">
              {['Contact Us', 'Our Location', 'Gift Cards', 'Order Online', 'Careers'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-zinc-500 hover:text-orange-500 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-900 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-600 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} {RESTAURANT_NAME}. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-zinc-400">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-400">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
