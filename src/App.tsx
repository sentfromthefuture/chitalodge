/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Utensils, 
  Bed, 
  Star, 
  ChevronRight, 
  Menu, 
  X, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  ArrowRight,
  Clock,
  ShieldCheck,
  Coffee
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-green rounded-lg flex items-center justify-center text-brand-cream font-serif text-xl font-bold">C</div>
          <span className="text-2xl font-serif font-bold tracking-tight">Chita Lodge</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#rooms" className="text-sm font-medium hover:text-brand-terracotta transition-colors">Rooms</a>
          <a href="#dining" className="text-sm font-medium hover:text-brand-terracotta transition-colors">Dining</a>
          <a href="#about" className="text-sm font-medium hover:text-brand-terracotta transition-colors">About</a>
          <a href="#contact" className="text-sm font-medium hover:text-brand-terracotta transition-colors">Contact</a>
          <button className="bg-brand-terracotta text-white px-6 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-brand-terracotta/20 hover:bg-brand-terracotta/90 transition-all active:scale-95">
            Book Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-brand-green" onClick={() => setMobileMenuOpen(true)}>
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-brand-cream z-[60] flex flex-col p-8"
          >
            <div className="flex justify-end">
              <button onClick={() => setMobileMenuOpen(false)} className="p-2">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col gap-8 mt-12 text-3xl font-serif">
              <a href="#rooms" onClick={() => setMobileMenuOpen(false)}>Rooms</a>
              <a href="#dining" onClick={() => setMobileMenuOpen(false)}>Dining</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
            </div>
            <div className="mt-auto">
              <button className="w-full bg-brand-terracotta text-white py-4 rounded-xl text-xl font-semibold">
                Book Your Stay
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background with Parallax effect simulation */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=2070")',
            filter: 'brightness(0.7)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-green/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl text-white"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-cream/20 backdrop-blur-sm text-xs font-bold uppercase tracking-widest mb-6">
            Boutique Hospitality in Lusaka
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-[1.1] mb-6">
            Your Peaceful Oasis in the Heart of Lusaka.
          </h1>
          <p className="text-lg md:text-xl text-brand-cream/90 mb-10 leading-relaxed font-light">
            Nestled in the leafy, quiet neighborhood of Olympia. Experience legendary local dining and true African hospitality, just steps away from the city's vibrant pulse.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-brand-terracotta text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-brand-terracotta/30 hover:bg-brand-terracotta/90 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
              Book Your Stay <ChevronRight size={20} />
            </button>
            <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2">
              Reserve a Table
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
};

const SocialProof = () => {
  const reviews = [
    {
      text: "True African hospitality. The staff made me feel like family from the moment I arrived.",
      author: "Sarah M.",
      role: "Business Traveler"
    },
    {
      text: "A hidden gem with the best steak in Lusaka. The garden bar is the perfect place to unwind.",
      author: "David K.",
      role: "Local Foodie"
    },
    {
      text: "Perfect balance of business convenience and a relaxing atmosphere. Walking distance to Manda Hill is a huge plus.",
      author: "Elena R.",
      role: "International Consultant"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold mb-4">What Our Guests Say</h2>
          <div className="flex justify-center gap-1 text-brand-gold">
            {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-2xl bg-brand-cream border border-brand-green/5 relative"
            >
              <div className="absolute -top-4 left-8 text-6xl font-serif text-brand-terracotta/20">“</div>
              <p className="text-lg italic mb-6 text-brand-green/80 leading-relaxed">
                {review.text}
              </p>
              <div>
                <p className="font-bold text-brand-green">{review.author}</p>
                <p className="text-sm text-brand-green/60">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="rooms" className="py-24 bg-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-brand-terracotta font-bold tracking-widest text-xs uppercase mb-4 block">Our Offerings</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold">Refined Comfort, Authentic Flavors.</h2>
          </div>
          <p className="text-brand-green/60 max-w-sm">
            Every detail at Chita Lodge is crafted to provide an intimate, boutique experience that celebrates Zambian warmth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Rooms Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-7 group relative h-[500px] rounded-3xl overflow-hidden shadow-xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1974" 
              alt="Luxury Room" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-green/90 via-brand-green/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-10 text-white">
              <div className="flex items-center gap-2 mb-4">
                <Bed className="text-brand-gold" size={24} />
                <span className="text-sm font-bold uppercase tracking-widest">Accommodation</span>
              </div>
              <h3 className="text-3xl font-serif font-bold mb-4">Spacious Comfort</h3>
              <p className="text-white/80 mb-6 max-w-md">
                Retreat to large, comfortable rooms featuring private patios and oversized bathtubs. Our dedicated rest zones ensure a peaceful night's sleep away from the city's bustle.
              </p>
              <button className="flex items-center gap-2 font-bold text-brand-gold hover:gap-4 transition-all">
                View Rooms <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>

          {/* Dining Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-5 group relative h-[500px] rounded-3xl overflow-hidden shadow-xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=2069" 
              alt="Gourmet Dining" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-green/90 via-brand-green/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-10 text-white">
              <div className="flex items-center gap-2 mb-4">
                <Utensils className="text-brand-gold" size={24} />
                <span className="text-sm font-bold uppercase tracking-widest">Restaurant & Bar</span>
              </div>
              <h3 className="text-3xl font-serif font-bold mb-4">Authentic Culinary Excellence</h3>
              <p className="text-white/80 mb-6">
                Famed for our steaks, pork chops, and hand-cut fries. Enjoy fresh, local ingredients in our lush outdoor garden bar.
              </p>
              <button className="flex items-center gap-2 font-bold text-brand-gold hover:gap-4 transition-all">
                Explore Menu <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>

          {/* Location Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-12 group relative h-[350px] rounded-3xl overflow-hidden shadow-xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=2070" 
              alt="Lusaka City" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-green/40 group-hover:bg-brand-green/30 transition-colors" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <MapPin className="text-brand-gold mb-4" size={40} />
              <h3 className="text-4xl font-serif font-bold text-white mb-4">Unmatched City Access</h3>
              <p className="text-white/90 max-w-xl text-lg">
                Located in the leafy Olympia neighborhood, we are just a short, pleasant walk to Manda Hill Mall and minutes from the central business district.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=2070" 
              alt="Chita Lodge Garden" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-brand-terracotta rounded-2xl -z-0" />
          <div className="absolute -top-8 -left-8 w-32 h-32 border-8 border-brand-gold/20 rounded-full" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-brand-terracotta font-bold tracking-widest text-xs uppercase mb-4 block">Our Story</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">Zambian Warmth Meets Modern Convenience.</h2>
          <p className="text-lg text-brand-green/70 mb-6 leading-relaxed">
            Chita Lodge is more than just a place to stay; it's a hidden gem designed to be your relaxing oasis in the city. We've created a space that caters equally to the busy professional needing a quiet night and the traveler looking to soak up authentic local culture.
          </p>
          <p className="text-lg text-brand-green/70 mb-10 leading-relaxed">
            From our lush, vibrant outdoor garden bar to our peaceful, dedicated rest zones, we offer a unique blend of mature entertainment and serene privacy. Experience "True African Hospitality" in an intimate, boutique setting that values exclusivity and personal care.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-4xl font-serif font-bold text-brand-green mb-1">15+</p>
              <p className="text-sm text-brand-green/50 uppercase tracking-widest font-bold">Years of Excellence</p>
            </div>
            <div>
              <p className="text-4xl font-serif font-bold text-brand-green mb-1">10k+</p>
              <p className="text-sm text-brand-green/50 uppercase tracking-widest font-bold">Happy Guests</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const features = [
    {
      icon: <MapPin size={32} />,
      title: "Prime Location",
      desc: "Walk to Manda Hill Mall and major business hubs within minutes from our quiet Olympia base."
    },
    {
      icon: <Utensils size={32} />,
      title: "Legendary Dining",
      desc: "Savor the best steaks and authentic Zambian cuisine in Lusaka, prepared with fresh local ingredients."
    },
    {
      icon: <ShieldCheck size={32} />,
      title: "Authentic Hospitality",
      desc: "Experience the genuine warmth and personalized service that only a boutique lodge can provide."
    }
  ];

  return (
    <section className="py-24 bg-brand-green text-brand-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Why Chita Lodge?</h2>
          <p className="text-brand-cream/70 text-lg">
            We offer an intimate scale that ensures exclusivity and a level of attention you won't find in larger hotels.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 rounded-full bg-brand-cream/10 flex items-center justify-center text-brand-gold mb-8 border border-brand-cream/20">
                {f.icon}
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">{f.title}</h3>
              <p className="text-brand-cream/60 leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-white pt-24 pb-12 border-t border-brand-green/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-16 mb-20">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-brand-green rounded-lg flex items-center justify-center text-brand-cream font-serif text-xl font-bold">C</div>
              <span className="text-2xl font-serif font-bold tracking-tight">Chita Lodge</span>
            </div>
            <p className="text-brand-green/60 text-lg mb-10 leading-relaxed max-w-md">
              Your peaceful oasis in the heart of Lusaka. Experience true African hospitality and legendary dining in the leafy neighborhood of Olympia.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center text-brand-green hover:bg-brand-green hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center text-brand-green hover:bg-brand-green hover:text-white transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-bold text-brand-green mb-8 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="flex flex-col gap-4 text-brand-green/70">
              <li><a href="#rooms" className="hover:text-brand-terracotta transition-colors">Our Rooms</a></li>
              <li><a href="#dining" className="hover:text-brand-terracotta transition-colors">Dining & Bar</a></li>
              <li><a href="#about" className="hover:text-brand-terracotta transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-terracotta transition-colors">Gallery</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-bold text-brand-green mb-8 uppercase tracking-widest text-xs">Get in Touch</h4>
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-brand-terracotta shrink-0" size={24} />
                <p className="text-brand-green/70">
                  Olympia Park, Lusaka, Zambia<br />
                  Walking distance to Manda Hill Mall
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="text-brand-terracotta shrink-0" size={24} />
                <p className="text-brand-green/70">+260 211 290 000</p>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="text-brand-terracotta shrink-0" size={24} />
                <p className="text-brand-green/70">reservations@chitalodge.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-brand-green/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-brand-green/40">
          <p>© 2026 Chita Lodge & Restaurant. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-brand-green transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-green transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <SocialProof />
      <Services />
      <About />
      <WhyChooseUs />
      
      {/* Booking CTA Section */}
      <section className="py-24 bg-brand-cream">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-brand-green rounded-[3rem] p-12 md:p-20 text-center text-brand-cream relative overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-terracotta/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
            
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 relative z-10">Ready to Experience True African Hospitality?</h2>
            <p className="text-xl text-brand-cream/70 mb-12 max-w-2xl mx-auto relative z-10">
              Whether it's for business or leisure, Chita Lodge offers the perfect balance of city access and peaceful relaxation.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
              <button className="bg-brand-terracotta text-white px-10 py-5 rounded-full font-bold text-xl shadow-xl shadow-brand-terracotta/20 hover:bg-brand-terracotta/90 transition-all hover:scale-105 active:scale-95">
                Book Your Stay Now
              </button>
              <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-white/20 transition-all">
                Contact Our Team
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
