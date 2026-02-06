
import React from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import MenuSection from './components/MenuSection.tsx';
import ContactSection from './components/ContactSection.tsx';
import Footer from './components/Footer.tsx';
import { Phone, ArrowRight, Quote, Star } from 'lucide-react';
import { PHONE_NUMBER, TESTIMONIALS, GALLERY_IMAGES } from './constants.ts';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />

        {/* Story Section */}
        <section id="story" className="py-24 bg-zinc-950 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="relative group">
                <div className="absolute -inset-4 bg-orange-600/20 rounded-[2rem] blur-2xl group-hover:bg-orange-600/30 transition-all duration-700"></div>
                <div className="relative grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <img src="https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=800" className="rounded-3xl h-64 w-full object-cover" alt="Chef Cooking" />
                    <img src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800" className="rounded-3xl h-48 w-full object-cover" alt="Spice Market" />
                  </div>
                  <div className="pt-12 space-y-4">
                    <img src="https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=800" className="rounded-3xl h-48 w-full object-cover" alt="Tandoor" />
                    <img src="https://images.unsplash.com/photo-1505253716362-afaba1d3cbd3?q=80&w=800" className="rounded-3xl h-64 w-full object-cover" alt="Plated Food" />
                  </div>
                </div>
              </div>

              <div>
                <span className="text-orange-500 uppercase tracking-widest font-bold text-sm mb-4 block">Our Heritage</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8 leading-tight">
                  Crafting the Legacy of <br /> Charcoal Cooking
                </h2>
                <div className="space-y-6 text-zinc-400 text-lg leading-relaxed mb-10">
                  <p>
                    Sigdi is more than just a name; it's the heartbeat of traditional Indian kitchens. Inspired by the rustic portable stoves used for centuries across the subcontinent, our restaurant brings that primal connection with fire to the modern plate.
                  </p>
                  <p>
                    Our journey began with a simple philosophy: "Respect the ingredient, master the flame." Every morning, our chefs hand-grind spices and prepare the charcoal pits to ensure every bite carries the authentic smokiness that can only be achieved over a live Sigdi.
                  </p>
                </div>
                <button className="flex items-center gap-2 text-orange-500 font-bold group">
                  Read Full Story <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </section>

        <MenuSection />

        {/* Gallery Section */}
        <section id="gallery" className="py-24 bg-zinc-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Visions of Sigdi</h2>
              <div className="w-24 h-1 bg-orange-600 mx-auto"></div>
            </div>
            
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {GALLERY_IMAGES.map((img, idx) => (
                <div key={idx} className="relative group overflow-hidden rounded-3xl cursor-pointer">
                  <img src={img} className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700" alt="Gallery item" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Star className="text-orange-500 fill-orange-500" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-zinc-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {TESTIMONIALS.map((t) => (
                <div key={t.id} className="relative p-10 bg-zinc-900 border border-zinc-800 rounded-3xl">
                  <Quote className="absolute top-6 right-8 w-10 h-10 text-orange-600/20" />
                  <div className="flex gap-1 mb-6">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-orange-500 fill-orange-500" />
                    ))}
                  </div>
                  <p className="text-zinc-300 italic mb-8 leading-relaxed">"{t.comment}"</p>
                  <div>
                    <h4 className="text-white font-bold font-serif">{t.name}</h4>
                    <span className="text-zinc-500 text-xs uppercase tracking-widest">{t.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <Footer />

      {/* Mobile Sticky Call Button */}
      <div className="md:hidden fixed bottom-6 right-6 z-[60]">
        <a 
          href={`tel:${PHONE_NUMBER}`}
          className="bg-orange-600 text-white p-5 rounded-full shadow-[0_10px_30px_rgba(234,88,12,0.4)] flex items-center justify-center active:scale-90 transition-transform"
        >
          <Phone className="w-8 h-8" />
        </a>
      </div>
    </div>
  );
};

export default App;
