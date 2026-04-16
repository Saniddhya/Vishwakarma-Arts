import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Scissors,
  Layers,
  Box,
  CheckCircle,
  Shield,
  Zap,
  ArrowRight,
  Menu,
  X,
  MessageCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-30 transition-all duration-300 ${isScrolled ? 'bg-industrial-black/90 backdrop-blur-md py-4 shadow-lg border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gold flex items-center justify-center rounded-lg shadow-[0_0_15px_rgba(255,215,0,0.3)]">
            <img src="/images/VALOGO.jpeg" alt="Our Workshop" className="w-full" />
            <span className="text-black font-extrabold text-xl"></span>
          </div>
          <span className="text-2xl font-heading font-bold tracking-tighter text-white">
            VISHWAKARMA <span className="text-gold">ARTS</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium uppercase tracking-widest text-white/70 hover:text-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://wa.me/+919303703648"
            className="bg-gold text-black px-6 py-2.5 rounded-full font-bold uppercase text-sm tracking-wider hover:bg-gold-hover transition-all golden-glow"
          >
            Get Quote
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-industrial-gray border-b border-white/10 py-6 md:hidden"
          >
            <div className="flex flex-col items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-medium text-white/80 hover:text-gold transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://wa.me/+919303703648"
                onClick={() => setIsMenuOpen(false)}
                className="bg-gold text-black px-8 py-3 rounded-full font-bold uppercase tracking-wider transition-all"
              >
                Get Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section id="home" className="relative min-h-[90vh] pt-25 lg:pt-30 pb-20 overflow-hidden">
    {/* Background Image with Overlay */}
    <div className="absolute inset-0 z-0">
      <img
        src="/images/hero.png"
        alt="CNC Laser Cutting"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-industrial-black via-industrial-black/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-industrial-black to-transparent" />
    </div>

    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl"
      >
        <span className="text-gold font-bold uppercase tracking-[0.3em] mb-4 block">Precision Fabrication</span>

        <h1 className="text-5xl md:text-8xl font-black mb-6 leading-tight">
          Modern CNC & <br />
          <span className="text-gold">Laser Cutting</span> <br />
          In Bhopal
        </h1>
        <p className="text-lg md:text-xl text-white/70 mb-10 max-w-xl leading-relaxed">
          Unlock high-precision industrial cutting for interior designers, architects, and manufacturers. Since 2018, we've delivered quality that defines excellence.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="https://wa.me/+919303703648" target="_blank" rel="noopener noreferrer" className="bg-gold text-black px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-gold-hover transition-all flex items-center justify-center gap-3 group">
            Get Free Quote <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="https://wa.me/+919303703648" target="_blank" rel="noopener noreferrer" className="border border-white/20 backdrop-blur-sm px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-3">
            <MessageCircle size={20} className="text-gold" /> WhatsApp Now
          </a>
        </div>
      </motion.div>
    </div>

    {/* Scroll Indicator */}
    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
    >
      <span className="text-[10px] uppercase tracking-widest">Scroll</span>
      <div className="w-px h-12 bg-white" />
    </motion.div>
  </section>
);

const ServiceCard = ({ icon: Icon, title, description, image }) => (
  <motion.div
    whileHover={{ y: -10 }}
    className="group relative bg-industrial-gray rounded-2xl overflow-hidden border border-white/5 hover:border-gold/30 transition-all"
  >
    <div className="h-48 overflow-hidden">
      <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      <div className="absolute inset-0 bg-industrial-black/40 group-hover:bg-industrial-black/20 transition-all" />
    </div>
    <div className="p-8 relative">
      <div className="w-14 h-14 bg-gold/10 rounded-xl flex items-center justify-center mb-6 border border-gold/20">
        <Icon className="text-gold" size={28} />
      </div>
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <p className="text-white/60 leading-relaxed mb-6">{description}</p>
      <button className="text-gold font-bold uppercase text-sm tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
        Learn More <ArrowRight size={16} />
      </button>
    </div>
  </motion.div>
);

const Services = () => (
  <section id="services" className="py-24 bg-industrial-black">
    <div className="container mx-auto px-6">
      <div className="mb-16 text-center">
        <h2 className="text-gold font-bold uppercase tracking-[0.2em] mb-4">Our Expertise</h2>
        <h2 className="text-4xl md:text-6xl font-black">High Precision Services</h2>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ServiceCard
          icon={Scissors}
          title="Laser Cutting"
          description="High-speed laser cutting for mild steel, stainless steel, and aluminum with micron-level precision."
          image="/images/hero.png"
        />
        <ServiceCard
          icon={Layers}
          title="CNC MDF & Acrylic"
          description="Intricate patterns and designs on MDF, Plywood, and Acrylic for furniture and interiors."
          image="/images/panel.png"
        />
        <ServiceCard
          icon={Box}
          title="Decorative Panels"
          description="Custom Jali patterns and 2D/3D panels for false ceilings, partitions, and wall decor."
          image="/images/signage.png"
        />
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-24 relative overflow-hidden">
    <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="lg:w-1/2 relative"
      >
        <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
          <img src="/images/VALOGO.jpeg" alt="Our Workshop" className="w-full" />
        </div>
        <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gold rounded-full blur-[80px] opacity-20 -z-0" />
      </motion.div>
      <div className="lg:w-1/2">
        <h2 className="text-gold font-bold uppercase tracking-[0.2em] mb-4">Since 2008</h2>
        <h2 className="text-4xl md:text-6xl font-black mb-8">Crafting Precision <br />With <span className="text-gold">Vishwakarma Arts</span></h2>
        <p className="text-white/70 text-lg leading-relaxed mb-8">
          Located in the heart of Bhopal, M.P. Nagar, Vishwakarma Arts is led by Mukesh Vishwakarma. We specialize in turning your creative designs into physical masterpieces using state-of-the-art CNC and Laser machinery.
        </p>
        <div className="grid grid-cols-2 gap-8 mb-10">
          <div>
            <span className="text-4xl font-black text-gold block mb-2">15+</span>
            <span className="text-sm uppercase tracking-widest text-white/50">Years Experience</span>
          </div>
          <div>
            <span className="text-4xl font-black text-gold block mb-2">1500+</span>
            <span className="text-sm uppercase tracking-widest text-white/50">Projects Done</span>
          </div>
        </div>
        <a href="#contact" className="inline-block border-b-2 border-gold pb-2 font-bold uppercase tracking-widest text-sm hover:text-gold transition-colors">
          View Our Story
        </a>
      </div>
    </div>
  </section>
);

const Portfolio = () => {
  const works = [
    { title: "Decorative Jali", category: "Interior", image: "/images/cnc5.jpeg" },
    { title: "Metal Signage", category: "Business", image: "/images/cnc11.jpeg" },
    { title: "CNC Wall Art", category: "Home", image: "/images/cnc10.jpeg" },
    { title: "Acrylic Letters", category: "Commercial", image: "/images/cnc9.jpeg" },
    { title: "Partition Screens", category: "Office", image: "/images/cnc6.jpeg" },
    { title: "Custom Fabrication", category: "Industrial", image: "/images/cnc2.jpeg" },
  ];

  return (
    <section id="portfolio" className="py-24 bg-industrial-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-gold font-bold uppercase tracking-[0.2em] mb-4">Our Gallery</h2>
            <h2 className="text-4xl md:text-6xl font-black">Featured Projects</h2>
          </div>
          <p className="text-white/50 max-w-sm mb-2">Explore our latest work across Bhopal, from intricate interior panels to industrial fabrication.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {works.map((work, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 0.98 }}
              className="group relative aspect-square overflow-hidden rounded-2xl bg-industrial-gray"
            >
              <img src={work.image} alt={work.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-industrial-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-8 left-8">
                <span className="text-gold text-xs uppercase tracking-widest font-bold mb-2 block opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">{work.category}</span>
                <h3 className="text-2xl font-bold">{work.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Feature = ({ icon: Icon, title, desc }) => (
  <div className="flex flex-col items-center text-center p-8 glass-card">
    <div className="w-16 h-16 bg-gold text-black rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(255,215,0,0.4)]">
      <Icon size={32} />
    </div>
    <h3 className="text-xl font-bold mb-4 uppercase tracking-wider">{title}</h3>
    <p className="text-white/60 leading-relaxed text-sm">{desc}</p>
  </div>
);

const WhyChooseUs = () => (
  <section className="py-24 relative">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-gold font-bold uppercase tracking-[0.2em] mb-4">The Advantage</h2>
        <h2 className="text-4xl md:text-6xl font-black">Why Choose Us?</h2>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <Feature
          icon={CheckCircle}
          title="High Precision"
          desc="Advanced CNC & Laser tech ensuring micron-level accuracy in every cut."
        />
        <Feature
          icon={Zap}
          title="Fast Delivery"
          desc="Optimized production workflow to meet your tight project deadlines."
        />
        <Feature
          icon={Shield}
          title="Top Quality"
          desc="Premium grade materials and rigorous quality checks for lasting results."
        />
        <Feature
          icon={MapPin}
          title="Bhopal Expert"
          desc="Proudly serving local architects and designers with local support."
        />
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="py-24 bg-industrial-gray">
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-gold font-bold uppercase tracking-[0.2em] mb-4">Get In Touch</h2>
          <h2 className="text-4xl md:text-6xl font-black mb-12">Let's Discuss <br />Your Project</h2>

          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center border border-gold/20 shrink-0">
                <MapPin className="text-gold" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Our Location</h4>
                <p className="text-white/60">Plot No. 140, Opp. SBI Bank, <br />M.P. Nagar, Bhopal, India</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center border border-gold/20 shrink-0">
                <Phone className="text-gold" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Call Us</h4>
                <p className="text-white/60">+91 9303703648 <br />+91 7879858145</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center border border-gold/20 shrink-0">
                <Mail className="text-gold" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Email Address</h4>
                <p className="text-white/60">vnlukesh210@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card p-10">
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-white/40 mb-2">Full Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-white/40 mb-2">Phone Number</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors" placeholder="+91 00000 00000" />
              </div>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-white/40 mb-2">Requirement</label>
              <textarea rows="4" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors" placeholder="Tell us about your cutting needs..."></textarea>
            </div>
            <a
              href="https://wa.me/919303703648"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="w-full bg-gold text-black font-black uppercase tracking-widest py-4 rounded-lg hover:bg-gold-hover transition-all golden-glow">
                Send Enquiry
              </button>
            </a>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 border-t border-white/5">
    <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-gold flex items-center justify-center rounded-lg">
          <img src="/images/VALOGO.jpeg" alt="Logo" className="w-full h-full object-cover" />
          <span className="text-black font-extrabold text-sm"></span>
        </div>
        <span className="text-xl font-heading font-bold tracking-tighter">
          VISHWAKARMA <span className="text-gold">ARTS</span>
        </span>
      </div>
      <p align="center" className="text-white/40 text-sm italic">Designed for Precision. Made for Bhopal.</p>
      <div className="flex gap-6">
        <a href="#" className="text-white/40 hover:text-gold transition-colors"><MessageCircle size={20} /></a>
        <a href="#" className="text-white/40 hover:text-gold transition-colors"><MessageCircle size={20} /></a>
      </div>
    </div>
    <div className="mt-12 text-center text-white/20 text-xs">
      &copy; {new Date().getFullYear()} Vishwakarma Arts. All Rights Reserved.
    </div>
  </footer>
);

const WhatsAppButton = () => (
  <a
    href="https://wa.me/+919303703648?text=Hello%20Vishwakarma%20Arts,%20I%20want%20to%20enquire%20about%20CNC/Laser%20cutting%20work."
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
  >
    <MessageCircle size={32} />
    <span className="absolute right-full mr-4 bg-white text-black px-4 py-2 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
      Chat with us
    </span>
  </a>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <WhyChooseUs />
      <Portfolio />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
