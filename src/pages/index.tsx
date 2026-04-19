import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Head from 'next/head';
import { 
  Leaf, Phone, ArrowRight, Minus, Plus, X, MessageCircle
} from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';

// --- Data ---
const products = [
  { id: 1, name: 'Banginapalli', desc: 'The royal delicacy of the South. Fiberless and honey-sweet.', tag: 'Bestseller' },
  { id: 2, name: 'Suranreka', desc: 'Exquisite flavor with a unique golden-red hue and rich aroma.', tag: 'National' },
  { id: 3, name: 'Chinna Rasalu', desc: 'The juice lover\'s dream. Small but bursting with flavor.', tag: 'Sweetest' },
  { id: 4, name: 'Pedharasalu', desc: 'Traditional large juice variety with deep, authentic notes.', tag: 'Authentic' },
  { id: 5, name: 'Kalter Kayala', desc: 'Rare variety known for firm texture and premium taste.', tag: 'Premium' },
  { id: 6, name: 'Kolan Goa', desc: 'Coastal specialty with refreshing tropical floral notes.', tag: 'Special' },
  { id: 7, name: 'Paraya', desc: 'Classic heritage variety. Reliable, balanced, and sweet.', tag: 'Heritage' },
];

const weightSizes = ['1 KG', '5 KG', '10 KG', '25 KG'];

const SectionTitle = ({ subtitle, title, light = false }: { subtitle: string, title: string, light?: boolean }) => (
  <div className="space-y-4 md:space-y-6 text-center mb-16 md:mb-24 px-6">
    <span className={`${light ? 'text-[#ffdcc1]' : 'text-[#8e4e00]'} font-bold uppercase tracking-[0.4em] text-[9px] md:text-[11px]`}>{subtitle}</span>
    <h2 className={`text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter uppercase italic leading-[0.9] ${light ? 'text-white' : 'text-[#1b1c1c]'}`}>{title}</h2>
  </div>
);

export default function LandingPage() {
  const [cart, setCart] = useState<{name: string, weight: string, boxes: number}[]>([]);
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' });

  const addToCart = (productName: string, weight: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.name === productName && item.weight === weight);
      if (existing) {
        return prev.map(item => (item.name === productName && item.weight === weight) ? { ...item, boxes: item.boxes + 1 } : item);
      }
      return [...prev, { name: productName, weight, boxes: 1 }];
    });
    toast.success(`${productName} added to selection`);
  };

  const updateQty = (name: string, weight: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.name === name && item.weight === weight) {
        return { ...item, boxes: Math.max(0, item.boxes + delta) };
      }
      return item;
    }).filter(item => item.boxes > 0));
  };

  const handleWhatsAppRedirect = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      toast.error('Select at least one variety.');
      return;
    }

    const details = cart.map(item => `- ${item.name}: ${item.boxes} Box(es) [${item.weight}]`).join('%0A');
    const message = `*SKANDA RAMA AGRO - NEW ORDER*%0A%0A*Client:* ${formData.name}%0A*Contact:* ${formData.phone}%0A%0A*Order Details:*%0A${details}%0A%0A*Address:* ${formData.address}`;
    window.open(`https://wa.me/918985962626?text=${message}`, '_blank');
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#fcf9f8] text-[#1b1c1c] selection:bg-[#ffa958] min-h-screen font-sans overflow-x-hidden antialiased">
      <Toaster position="top-right" />
      <Head>
        <title>SRI SKANDA RAMA AGRO PRODUCTS | Premium Mangoes</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </Head>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#fcf9f8]/90 backdrop-blur-2xl border-b border-black/[0.03]">
        <div className="flex justify-between items-center px-6 md:px-12 py-6 max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => scrollTo('hero')}>
             <div className="w-10 h-10 bg-[#8e4e00] rounded-2xl rotate-12 flex items-center justify-center shadow-xl">
               <span className="text-white font-black text-xl italic leading-none">S</span>
             </div>
             <div className="hidden sm:block font-extrabold uppercase tracking-tighter leading-none italic text-left">
               <span className="text-lg">Skanda Rama</span> <br />
               <span className="text-[9px] text-[#8e4e00] tracking-[0.3em]">Agro Products</span>
             </div>
          </div>
          <a href="tel:8985962626" className="flex items-center gap-3 text-[#8e4e00] text-sm font-black tracking-widest">
             <Phone className="w-4 h-4" /> 8985962626
          </a>
        </div>
      </nav>

      <main>
        {/* Section: Hero */}
        <section id="hero" className="relative min-h-[95vh] flex items-center pt-24 overflow-hidden bg-white">
          <div className="max-w-screen-2xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              className="space-y-10 text-center lg:text-left"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center px-6 py-2 bg-[#ffdcc1] rounded-full text-[#6c3a00] text-[10px] font-black uppercase tracking-[0.4em]">Proprietor: Jayanth • 8985962626</div>
              <h1 className="text-5xl md:text-7xl lg:text-[7.5rem] font-black tracking-tighter text-[#1b1c1c] leading-[0.85] uppercase">
                SRI SKANDA <br />
                RAMA AGRO <br />
                <span className="text-[#8e4e00] italic font-light lowercase">Products.</span>
              </h1>
              <p className="text-lg md:text-xl text-[#524433] max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
                Naturally Ripened. Farm Direct • Best Quality. Order fresh Banginapalli, Chinna Rasalu, and other premium varieties directly from our groves.
              </p>
              <button 
                onClick={() => scrollTo('varieties')} 
                className="bg-[#8e4e00] text-white px-12 py-8 rounded-full font-black uppercase tracking-[0.4em] text-[11px] shadow-2xl hover:scale-105 transition-all"
              >
                SELECT VARIETIES
              </button>
            </motion.div>
            <div className="relative group hidden lg:block overflow-hidden rounded-[5rem]">
               <img 
                 src="https://images.unsplash.com/photo-1591073113125-e46713c829ed?q=80&w=1000" 
                 className="w-full h-auto object-cover aspect-[4/5] shadow-2xl"
                 alt="Premium Mangoes"
               />
            </div>
          </div>
        </section>

        {/* Section: Feature Row */}
        <section className="py-24 bg-[#fcf9f8] border-y border-black/[0.03]">
           <div className="max-w-screen-2xl mx-auto px-12 grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
              {[
                { title: 'Naturally Ripened', desc: 'Harvested with patience, ripened without any chemicals.' },
                { title: 'Farm Direct', desc: 'Straight from our fields to your home. No middlemen.' },
                { title: 'Best Quality', desc: 'Hand-picked and sorted to ensure only the finest selection.' }
              ].map((f, i) => (
                <div key={i} className="space-y-4">
                   <h3 className="text-2xl font-black uppercase tracking-tighter italic">{f.title}</h3>
                   <p className="text-sm font-light text-[#524433]/60 px-10">{f.desc}</p>
                </div>
              ))}
           </div>
        </section>

        {/* Section: Varieties */}
        <section id="varieties" className="py-32 px-6">
           <div className="max-w-screen-2xl mx-auto">
              <SectionTitle subtitle="Heritage Collection" title="Our Varieties" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {products.map((p, idx) => (
                  <motion.div 
                    key={p.name}
                    className="bg-white p-12 rounded-[4rem] border border-black/[0.03] shadow-xl space-y-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <div className="flex justify-between items-start">
                       <span className="text-[9px] font-black uppercase tracking-widest text-[#8e4e00]">{p.tag}</span>
                       <Leaf className="w-6 h-6 text-[#8e4e00]" />
                    </div>
                    <div className="space-y-3">
                       <h3 className="text-3xl font-black tracking-tighter uppercase italic leading-none">{p.name}</h3>
                       <p className="text-sm font-light text-[#524433]/70 leading-relaxed">{p.desc}</p>
                    </div>

                    <div className="space-y-6 pt-4">
                       <p className="text-[10px] font-black uppercase tracking-widest opacity-20 text-center">Select Weight & Box Count</p>
                       <div className="grid grid-cols-2 gap-4">
                          {weightSizes.map(size => {
                            const inCart = cart.find(item => item.name === p.name && item.weight === size);
                            return (
                              <div key={size} className="space-y-2">
                                 <button 
                                   onClick={() => !inCart && addToCart(p.name, size)}
                                   className={`w-full py-4 rounded-[2rem] text-[9px] font-black uppercase tracking-widest transition-all ${inCart ? 'bg-[#8e4e00] text-white shadow-lg' : 'bg-[#fcf9f8] text-black/40 hover:bg-black/5'}`}
                                 >
                                   {size}
                                 </button>
                                 {inCart && (
                                   <div className="flex items-center justify-between px-3 py-2 bg-white rounded-full border border-black/5 shadow-sm">
                                      <button onClick={() => updateQty(p.name, size, -1)} className="hover:text-[#8e4e00]"><Minus className="w-3 h-3" /></button>
                                      <span className="text-xs font-black">{inCart.boxes}</span>
                                      <button onClick={() => updateQty(p.name, size, 1)} className="hover:text-[#8e4e00]"><Plus className="w-3 h-3" /></button>
                                   </div>
                                 )}
                              </div>
                            );
                          })}
                       </div>
                    </div>
                  </motion.div>
                ))}
              </div>
           </div>
        </section>

        {/* Section: Order Hub */}
        <section id="order" className="py-32 bg-[#1b1c1c] text-white">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
             <div className="lg:col-span-5 space-y-10">
                <div className="space-y-4">
                  <span className="text-[#ffdcc1] font-black uppercase tracking-[0.4em] text-[10px]">Crate Summary</span>
                  <h2 className="text-6xl font-black uppercase tracking-tighter italic leading-none">Order <br />Manifest</h2>
                </div>
                <div className="bg-white/5 p-10 rounded-[4rem] border border-white/10 space-y-6">
                   {cart.length === 0 ? (
                     <p className="text-center py-16 text-white/20 italic font-light lowercase tracking-widest">Your harvest list is empty. Explore our Varieties above.</p>
                   ) : (
                     <div className="space-y-6">
                       <div className="max-h-[300px] overflow-y-auto pr-4 custom-scrollbar space-y-4">
                         {cart.map((item, i) => (
                           <div key={i} className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] border-b border-white/5 pb-4 group">
                              <div className="flex flex-col gap-1">
                                <span>{item.name}</span>
                                <span className="text-[#ffdcc1]/30">Size: {item.weight}</span>
                              </div>
                              <div className="flex items-center gap-6">
                                 <span className="text-[#ffdcc1] italic text-base">{item.boxes} Boxes</span>
                                 <button onClick={() => updateQty(item.name, item.weight, -item.boxes)} className="text-white/10 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"><X className="w-4 h-4" /></button>
                              </div>
                           </div>
                         ))}
                       </div>
                       <div className="pt-6 border-t border-white/10 text-center">
                          <p className="text-[9px] font-black uppercase tracking-widest text-white/20">Proprietor Direct Connection</p>
                          <p className="text-3xl font-black text-[#ffdcc1] tracking-tighter mt-1 italic uppercase">Jayanth: 8985962626</p>
                       </div>
                     </div>
                   )}
                </div>
             </div>

             <div className="lg:col-span-7">
                <form onSubmit={handleWhatsAppRedirect} className="bg-white p-12 md:p-20 rounded-[5rem] text-[#1b1c1c] space-y-10 shadow-2xl">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-2">
                        <label className="text-[9px] font-black ml-6 uppercase tracking-widest opacity-20">Full Name</label>
                        <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-[#fcf9f8] px-8 py-5 rounded-full outline-none font-bold text-sm" placeholder="Ex: Rahul Sharma" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[9px] font-black ml-6 uppercase tracking-widest opacity-20">Phone Number</label>
                        <input required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-[#fcf9f8] px-8 py-5 rounded-full outline-none font-bold text-sm text-[11px]" placeholder="8985962626" />
                     </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[9px] font-black ml-6 uppercase tracking-widest opacity-20">Full Delivery Address</label>
                      <textarea required value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full bg-[#fcf9f8] px-8 py-8 rounded-[3rem] outline-none font-medium leading-relaxed resize-none text-sm" rows={4} placeholder="Street, Apartment, City, Pincode"></textarea>
                   </div>
                   <button type="submit" className="w-full bg-[#1b1c1c] text-white py-10 rounded-full font-black uppercase tracking-[0.6em] text-[12px] hover:bg-[#8e4e00] transition-all flex items-center justify-center gap-4 shadow-2xl group">
                      Confirm via WhatsApp
                      <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
                   </button>
                </form>
             </div>
          </div>
        </section>

        {/* Section: Footer */}
        <footer className="py-24 border-t border-black/5 text-center px-12 space-y-12 bg-white">
           <div className="font-black text-5xl uppercase tracking-tighter italic leading-none">Skanda <br /><span className="text-[#8e4e00] font-light lowercase">Rama Agro.</span></div>
           <div className="space-y-4">
              <p className="text-[10px] font-black uppercase tracking-[0.8em] text-black/20 max-w-2xl mx-auto leading-relaxed">Hand-Picked & Organic • Naturally Ripened. Farm Direct • Best Quality</p>
              <p className="text-[9px] font-black uppercase tracking-[0.5em] text-black/10">© 2024 SRI SKANDA RAMA AGRO PRODUCTS • 8985962626</p>
           </div>
        </footer>
      </main>
    </div>
  );
}
