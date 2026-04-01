/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { GoogleGenAI } from "@google/genai";
import { 
  Menu, 
  X, 
  ChevronRight, 
  Leaf, 
  ShieldCheck, 
  Users, 
  DollarSign, 
  Truck,
  Mail,
  Phone,
  MapPin,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const products = [
  {
    category: "Tea Products",
    items: ["Black Tea", "Green Tea"],
    description: "Premium leaves sourced from the finest gardens.",
    image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&q=80&w=800"
  },
  {
    category: "Dry Fruits",
    items: ["Almonds", "Cashew", "Raisins", "Pistachios", "Walnuts", "Dates"],
    description: "Nutritious and naturally sun-dried premium fruits.",
    image: "https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?auto=format&fit=crop&q=80&w=800"
  },
  {
    category: "Nuts & Seeds",
    items: ["Peanuts", "Cumin Seeds", "Pumpkin Seeds"],
    description: "High-quality seeds and nuts for every need.",
    image: "https://images.unsplash.com/photo-1511067007398-7e4b90cfa4bc?auto=format&fit=crop&q=80&w=800"
  },
  {
    category: "Spices",
    items: ["Black Pepper"],
    description: "Authentic spices to enhance every culinary creation.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800"
  },
  {
    category: "Dairy & Coconut",
    items: ["Dry Milk Powder", "Dry Copra"],
    description: "Essential commodities for the food industry.",
    image: "https://images.unsplash.com/photo-1594914785222-fe882f61b448?auto=format&fit=crop&q=80&w=800"
  }
];

const featuredProducts = [
  { name: "Premium Black Tea", price: "Bulk Only", img: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&q=80&w=400" },
  { name: "Shelled Almonds", price: "Bulk Only", img: "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?auto=format&fit=crop&q=80&w=400" },
  { name: "Green Raisins", price: "Bulk Only", img: "https://images.unsplash.com/photo-1599599810694-b5b37304c041?auto=format&fit=crop&q=80&w=400" },
  { name: "Cumin Seeds", price: "Bulk Only", img: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=400" },
];

function HeroBackground() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function generateHeroImage() {
      try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
          console.warn("GEMINI_API_KEY not found, using fallback image.");
          setImageUrl("https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&q=80&w=1920");
          setLoading(false);
          return;
        }

        const genAI = new GoogleGenAI({ apiKey });
        const response = await genAI.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: {
            parts: [
              {
                text: "A professional, high-quality, and attractive product arrangement for 'Tirah Food Industry'. The image should showcase a diverse collection of premium agricultural products: various types of tea (loose leaves and in bowls), an assortment of dry fruits (almonds, cashews, raisins, pistachios, dates), various seeds (cumin, pumpkin), and spices (black pepper). Include a subtle representation of dairy products like a small bowl of milk powder. The arrangement should be artistic, with warm earthy tones, professional studio lighting, and a clean, premium feel. High resolution, 4k.",
              },
            ],
          },
          config: {
            imageConfig: {
              aspectRatio: "16:9",
            },
          },
        });

        for (const part of response.candidates?.[0]?.content?.parts || []) {
          if (part.inlineData) {
            const base64EncodeString = part.inlineData.data;
            setImageUrl(`data:image/png;base64,${base64EncodeString}`);
            setLoading(false);
            return;
          }
        }
        
        // Fallback if no image part found
        setImageUrl("https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&q=80&w=1920");
      } catch (error) {
        console.error("Error generating image:", error);
        setImageUrl("https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&q=80&w=1920");
      } finally {
        setLoading(false);
      }
    }

    generateHeroImage();
  }, []);

  return (
    <div className="absolute inset-0 z-0">
      {loading ? (
        <div className="flex h-full w-full items-center justify-center bg-gray-900">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-accent border-t-transparent"></div>
        </div>
      ) : (
        <motion.img 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          src={imageUrl || "https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&q=80&w=1920"} 
          alt="Hero Background" 
          className="h-full w-full object-cover brightness-[0.4]"
          referrerPolicy="no-referrer"
        />
      )}
    </div>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-primary selection:text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'bg-white py-3 shadow-md' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto flex items-center justify-between px-6 lg:px-12">
          <a href="#" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
              <Leaf size={24} />
            </div>
            <span className={`text-xl font-bold tracking-tight ${scrolled ? 'text-primary' : 'text-white'}`}>
              Tirah Food Industry
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-8 lg:flex">
            {['Home', 'About Us', 'Products', 'Services', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className={`text-sm font-medium transition-colors hover:text-accent ${scrolled ? 'text-gray-700' : 'text-white/90'}`}
              >
                {item}
              </a>
            ))}
            <button className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105 active:scale-95">
              Request a Quote
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className={`lg:hidden ${scrolled ? 'text-primary' : 'text-white'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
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
              className="absolute left-0 top-full w-full bg-white p-6 shadow-xl lg:hidden"
            >
              <div className="flex flex-col gap-4">
                {['Home', 'About Us', 'Products', 'Services', 'Contact'].map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className="text-lg font-medium text-gray-800 hover:text-primary"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </a>
                ))}
                <button className="mt-2 w-full rounded-lg bg-primary py-3 font-semibold text-white">
                  Request a Quote
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
        <HeroBackground />
        
        <div className="container relative z-10 mx-auto px-6 text-center lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="mb-4 inline-block rounded-full bg-accent/20 px-4 py-1 text-sm font-bold tracking-wider text-accent uppercase">
              Global Sourcing & Quality Assurance
            </span>
            <h1 className="mx-auto mb-6 max-w-4xl text-4xl font-extrabold leading-tight text-white md:text-6xl lg:text-7xl">
              Reliable Importers of Premium Quality <span className="text-accent">Dry Fruits</span>, Tea & Commodities
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-white/80 md:text-xl">
              Connecting global harvests with local markets. We specialize in the import and supply of high-grade agricultural products with a commitment to excellence.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href="#products" className="group flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-bold text-white transition-all hover:bg-secondary">
                View Products
                <ChevronRight size={20} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#contact" className="rounded-full border-2 border-white/30 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-primary">
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
          <div className="h-10 w-6 rounded-full border-2 border-white/30 p-1">
            <div className="mx-auto h-2 w-1 rounded-full bg-white"></div>
          </div>
        </div>
      </section>

      {/* Stats/Trust Bar */}
      <div className="bg-earth py-12">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { label: "Years Experience", value: "15+" },
              { label: "Global Partners", value: "50+" },
              { label: "Product Categories", value: "12+" },
              { label: "Quality Certified", value: "100%" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-bold text-primary md:text-4xl">{stat.value}</div>
                <div className="text-sm font-medium text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Product Categories */}
      <section id="products" className="py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-primary md:text-4xl">Our Product Categories</h2>
            <div className="mx-auto mb-6 h-1.5 w-20 rounded-full bg-accent"></div>
            <p className="mx-auto max-w-2xl text-gray-600">
              We source only the finest agricultural products from trusted growers worldwide, ensuring consistent quality and freshness in every shipment.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all hover:shadow-2xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.category} 
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <h3 className="absolute bottom-6 left-6 text-2xl font-bold text-white">{product.category}</h3>
                </div>
                <div className="p-8">
                  <p className="mb-6 text-gray-600">{product.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {product.items.map((item, idx) => (
                      <span key={idx} className="rounded-full bg-earth px-3 py-1 text-xs font-semibold text-secondary">
                        {item}
                      </span>
                    ))}
                  </div>
                  <button className="mt-8 flex items-center gap-2 font-bold text-primary transition-colors hover:text-accent">
                    Explore More <ArrowRight size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about-us" className="bg-earth py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col items-center gap-16 lg:flex-row">
            <div className="relative lg:w-1/2">
              <div className="absolute -top-4 -left-4 h-full w-full rounded-2xl border-2 border-accent"></div>
              <img 
                src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=800" 
                alt="About Tirah Food" 
                className="relative z-10 rounded-2xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -right-8 z-20 hidden rounded-2xl bg-white p-8 shadow-xl md:block">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-primary">Certified Quality</div>
                    <div className="text-sm text-gray-500">Global Standards</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <span className="mb-4 inline-block font-bold tracking-widest text-accent uppercase">Our Story</span>
              <h2 className="mb-6 text-4xl font-bold text-primary">Pioneering the Future of Food Import & Supply</h2>
              <p className="mb-6 text-lg leading-relaxed text-gray-700">
                Tirah Food Industry has established itself as a cornerstone in the agricultural trade sector. We are more than just importers; we are curators of quality, bridging the gap between the world's best producers and your business.
              </p>
              <p className="mb-8 text-gray-600">
                Our journey began with a simple mission: to provide reliable, high-quality food commodities that meet the rigorous demands of modern industry. Today, we supply everything from premium teas to essential nuts and seeds, all while maintaining the highest standards of reliability and sourcing ethics.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="mt-1 text-accent"><Leaf size={20} /></div>
                  <div>
                    <h4 className="font-bold text-primary">Direct Sourcing</h4>
                    <p className="text-sm text-gray-500">Farm to warehouse</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 text-accent"><Truck size={20} /></div>
                  <div>
                    <h4 className="font-bold text-primary">Efficient Logistics</h4>
                    <p className="text-sm text-gray-500">Timely bulk delivery</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-primary md:text-4xl">Why Choose Us</h2>
            <div className="mx-auto mb-6 h-1.5 w-20 rounded-full bg-accent"></div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <ShieldCheck size={32} />, title: "Quality Assurance", desc: "Rigorous testing and inspection of every batch." },
              { icon: <Users size={32} />, title: "Trusted Suppliers", desc: "Long-term relationships with global agricultural leaders." },
              { icon: <DollarSign size={32} />, title: "Competitive Pricing", desc: "Direct imports allow us to offer the best market rates." },
              { icon: <Truck size={32} />, title: "Bulk Supply", desc: "Capable of handling large-scale industrial requirements." }
            ].map((feature, i) => (
              <div key={i} className="rounded-2xl border border-gray-100 bg-white p-8 text-center transition-all hover:border-accent hover:shadow-xl">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-earth text-primary">
                  {feature.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold text-primary">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-primary py-24 text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="mb-16 flex flex-col items-end justify-between gap-6 md:flex-row">
            <div className="text-left">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">Featured Products</h2>
              <p className="max-w-xl text-white/70">
                A glimpse into our most sought-after commodities. Contact us for detailed specifications and bulk quotes.
              </p>
            </div>
            <button className="rounded-full border border-white/30 px-8 py-3 font-bold transition-all hover:bg-white hover:text-primary">
              View All Products
            </button>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product, i) => (
              <div key={i} className="group overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm transition-all hover:bg-white/10">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    className="h-full w-full object-cover transition-transform group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-2 text-xl font-bold">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-accent font-semibold">{product.price}</span>
                    <button className="text-white/50 hover:text-white">
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col gap-16 lg:flex-row">
            <div className="lg:w-1/3">
              <h2 className="mb-6 text-4xl font-bold text-primary">Get In Touch</h2>
              <p className="mb-10 text-gray-600">
                Have questions about our products or need a custom bulk quote? Our team is here to assist you with all your agricultural supply needs.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-earth text-primary">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Call Us</div>
                    <div className="font-bold text-primary">+92 300 1234567</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-earth text-primary">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Email Us</div>
                    <div className="font-bold text-primary">info@tirahfood.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-earth text-primary">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Visit Us</div>
                    <div className="font-bold text-primary">Industrial Area, Peshawar, PK</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-2/3">
              <div className="rounded-3xl bg-white p-8 shadow-2xl md:p-12">
                <form className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition-all focus:border-primary focus:bg-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com" 
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition-all focus:border-primary focus:bg-white"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-bold text-gray-700">Product of Interest</label>
                    <select className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition-all focus:border-primary focus:bg-white">
                      <option>Select a category</option>
                      <option>Tea Products</option>
                      <option>Dry Fruits</option>
                      <option>Nuts & Seeds</option>
                      <option>Spices</option>
                      <option>Dairy & Coconut</option>
                    </select>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-bold text-gray-700">Message</label>
                    <textarea 
                      rows={4} 
                      placeholder="Tell us about your requirements..." 
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition-all focus:border-primary focus:bg-white"
                    ></textarea>
                  </div>
                  <button className="rounded-xl bg-primary py-4 font-bold text-white transition-all hover:bg-secondary md:col-span-2">
                    Send Inquiry
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 pt-24 pb-12 text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="mb-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-6">
              <a href="#" className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
                  <Leaf size={24} />
                </div>
                <span className="text-xl font-bold tracking-tight">Tirah Food Industry</span>
              </a>
              <p className="text-gray-400">
                Leading the way in premium agricultural imports. Quality, reliability, and global sourcing at the heart of everything we do.
              </p>
            </div>
            
            <div>
              <h4 className="mb-6 text-lg font-bold">Quick Links</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#home" className="hover:text-accent">Home</a></li>
                <li><a href="#about-us" className="hover:text-accent">About Us</a></li>
                <li><a href="#products" className="hover:text-accent">Products</a></li>
                <li><a href="#services" className="hover:text-accent">Services</a></li>
                <li><a href="#contact" className="hover:text-accent">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-6 text-lg font-bold">Product Categories</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-accent">Tea Products</a></li>
                <li><a href="#" className="hover:text-accent">Dry Fruits</a></li>
                <li><a href="#" className="hover:text-accent">Nuts & Seeds</a></li>
                <li><a href="#" className="hover:text-accent">Spices</a></li>
                <li><a href="#" className="hover:text-accent">Dairy & Coconut</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-6 text-lg font-bold">Contact Details</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-accent" />
                  <span>+92 300 1234567</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-accent" />
                  <span>info@tirahfood.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin size={18} className="text-accent" />
                  <span>Industrial Area, Peshawar, PK</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-12 text-center text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} Tirah Food Industry. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
