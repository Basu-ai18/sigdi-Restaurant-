
import React from 'react';
import { ChevronRight, Calendar, Star } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen w-full flex items-center pt-20 overflow-hidden bg-zinc-950">
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1642821373181-696a54913e93?q=80&w=2000" 
          alt="Authentic Veg Biryani Background"
          className="w-full h-full object-cover opacity-60"
        />
        {/* Deep Gradient Overlays for Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/30"></div>
      </div>

      {/* Subtle Background Texture/Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none z-[1]">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      </div>
      
      {/* Decorative Glows (Embers Effect) */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-orange-900/30 rounded-full blur-[120px] z-[1]"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-orange-600/10 rounded-full blur-[120px] z-[1]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="text-left lg:pr-8 animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="inline-flex items-center gap-2 bg-orange-600/20 border border-orange-500/30 backdrop-blur-md px-4 py-2 rounded-full mb-6">
              <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
              <span className="text-orange-500 uppercase tracking-[0.2em] text-[10px] font-bold">Solapur's Premier Dining</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-[1.1]">
              Authentic <br />
              <span className="text-orange-500 italic">Veg Biryani</span> <br />
              & Sigdi Grills
            </h1>
            
            <p className="text-zinc-300 text-lg md:text-xl max-w-xl mb-10 font-light leading-relaxed">
              Savor the fragrance of slow-cooked perfection. Our signature Veg Biryani is layered with premium basmati, hand-picked spices, and fresh garden vegetables.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a 
                href="#menu" 
                className="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 text-white px-10 py-5 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 group shadow-lg shadow-orange-900/40"
              >
                Explore Menu <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#contact" 
                className="w-full sm:w-auto border border-zinc-700 hover:bg-zinc-900/50 text-white px-10 py-5 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
              >
                <Calendar className="w-5 h-5 text-orange-500" /> Book a Table
              </a>
            </div>

            {/* Social Proof Mini Section */}
            <div className="mt-12 flex items-center gap-6 border-t border-zinc-800 pt-8">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i} 
                    src={`https://i.pravatar.cc/100?img=${i + 15}`} 
                    className="w-10 h-10 rounded-full border-2 border-zinc-950" 
                    alt="Happy Guest" 
                  />
                ))}
              </div>
              <div>
                <div className="flex gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-3 h-3 text-orange-500 fill-orange-500" />)}
                </div>
                <p className="text-zinc-400 text-xs uppercase tracking-widest font-medium">5-Star Rated for Hygiene & Taste</p>
              </div>
            </div>
          </div>

          {/* Featured Right-Side Element */}
          <div className="relative lg:h-[600px] flex items-center justify-center animate-in fade-in slide-in-from-right-12 duration-1000 delay-200">
            {/* Artistic Frame/Ring */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] border border-orange-500/10 rounded-full animate-[spin_30s_linear_infinite]"></div>
              <div className="absolute w-[320px] h-[320px] md:w-[520px] md:h-[520px] border border-zinc-800/50 rounded-full"></div>
            </div>
            
            {/* Dish Floating Highlight */}
            <div className="relative z-20 w-full max-w-[450px] group">
              <div className="absolute -inset-4 bg-orange-600/20 blur-3xl rounded-full opacity-30 group-hover:opacity-60 transition-opacity"></div>
              <img 
                src="https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?q=80&w=800" 
                alt="Signature Sigdi Veg Biryani"
                className="relative z-10 w-full h-auto rounded-full aspect-square object-cover drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] border-8 border-zinc-900/50 transform transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Floating Badge */}
              <div className="absolute -bottom-4 -left-4 md:-left-8 z-30 bg-zinc-900 border border-zinc-800 p-5 rounded-2xl shadow-2xl backdrop-blur-md animate-bounce-slow">
                <p className="text-orange-500 font-serif text-2xl font-bold">₹349</p>
                <p className="text-zinc-500 text-[10px] uppercase tracking-widest font-bold">Special Veg Biryani</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Side Label */}
      <div className="hidden xl:block absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 origin-left px-12 py-2 border-l border-zinc-800">
        <span className="text-zinc-600 text-xs uppercase tracking-[0.5em] font-bold">Fire • Spice • Heritage</span>
      </div>

      {/* Scroll Down Label */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <span className="text-zinc-600 text-[10px] uppercase tracking-[0.3em] font-bold">Scroll to Explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-orange-500 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
