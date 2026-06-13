import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, X, MapPin, Phone, Flame, Soup, ShoppingBag, Info, ArrowRight } from 'lucide-react';
import logo from '../../../assets/logos/anteiku-logo.png';

const AnteikuRamen = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Konnichiwa. ¿Buscas algún ingrediente específico para tu ramen o productos de importación?", isBot: true }
  ]);
  const [inputValue, setInputValue] = useState("");

  const [matchmaker, setMatchmaker] = useState({ spice: 3, base: 'Tonkotsu' });
  
  const getRecommendation = () => {
    const { spice, base } = matchmaker;
    if (spice >= 4) {
      return base === 'Tonkotsu' ? "Buldak Carbonara (Picante Extremo)" : "Shin Ramyun Red Label";
    }
    if (base === 'Miso') return "Sapporo Ichiban Miso Premium";
    if (base === 'Shoyu') return "Nissin Raoh Shoyu (Sabor Artesanal)";
    return "Nongshim Tonkotsu Bowl (Clásico Suave)";
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setMessages([...messages, { text: inputValue, isBot: false }]);
    setInputValue("");
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        text: "Arigato. He recibido tu consulta. Un especialista te contactará pronto.", 
        isBot: true 
      }]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F9F6F2] text-[#1A1A1A] font-sans selection:bg-[#BC002D] selection:text-white overflow-x-hidden">
      {/* Header / Nav */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-xl border-b border-zinc-200 z-50 px-8 py-4 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4"
        >
          <img src={logo} alt="Logo" className="h-16 w-auto" />
          <div className="h-8 w-[2px] bg-[#BC002D] hidden md:block" />
          <span className="hidden md:block font-black text-xl tracking-[0.2em] uppercase">Estelí</span>
        </motion.div>
        
        <div className="hidden md:flex gap-10 text-[10px] font-black uppercase tracking-[0.3em]">
          <a href="#about" className="hover:text-[#BC002D] transition-colors">Cultura</a>
          <a href="#matchmaker" className="hover:text-[#BC002D] transition-colors">Matchmaker</a>
          <a href="#shop" className="hover:text-[#BC002D] transition-colors">Tienda</a>
          <a href="#location" className="hover:text-[#BC002D] transition-colors">Visítanos</a>
        </div>
      </nav>

      {/* Hero Section - Industrial Modern */}
      <header className="relative pt-48 pb-32 px-8 overflow-hidden bg-black text-white">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-40 pointer-events-none">
          <img 
            src="https://loremflickr.com/800/600/ramen,japanese,food?seed=hero" 
            alt="Ramen Detail" 
            className="w-full h-full object-cover grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block border border-[#BC002D] text-[#BC002D] px-4 py-1 text-xs font-bold uppercase tracking-[0.4em] mb-8">
              Premium Import Store
            </span>
            <h1 className="text-[12vw] md:text-[8rem] font-black leading-[0.85] uppercase italic mb-8">
              Ramen <br />
              <span className="text-[#BC002D]">Culture.</span>
            </h1>
            <p className="text-xl text-zinc-400 max-w-xl mb-12 font-medium leading-relaxed">
              No somos un restaurante. Somos tu conexión directa con los sabores más auténticos de Japón. 
              Ingredientes premium, kits de ramen y cultura asiática en el corazón de Estelí.
            </p>
            <div className="flex flex-wrap gap-6">
              <button className="bg-[#BC002D] text-white px-10 py-5 font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all flex items-center gap-3">
                Explorar Catálogo <ArrowRight className="w-5 h-5" />
              </button>
              <button className="border-2 border-white/20 px-10 py-5 font-black uppercase tracking-widest hover:border-[#BC002D] hover:text-[#BC002D] transition-all">
                Nuestra Historia
              </button>
            </div>
          </motion.div>
        </div>

        {/* Vertical Text Decoration */}
        <div className="absolute right-12 bottom-12 hidden lg:block">
          <span className="text-[15vh] font-black text-white/5 uppercase select-none leading-none vertical-text tracking-tighter">
            ANTEIKU
          </span>
        </div>
      </header>

      {/* Visual Showcase - Grid */}
      <section id="about" className="py-24 px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          <motion.div 
            whileHover={{ y: -10 }}
            className="group relative h-[500px] overflow-hidden rounded-2xl bg-black"
          >
            <img src="https://loremflickr.com/800/600/ramen,japanese,food?seed=bowl" alt="Ramen" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 grayscale" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black to-transparent">
              <h3 className="text-white text-3xl font-black uppercase italic mb-2">Autenticidad</h3>
              <p className="text-zinc-400 text-sm font-bold uppercase tracking-widest">Sabores de origen</p>
            </div>
          </motion.div>
          <motion.div 
            whileHover={{ y: -10 }}
            className="group relative h-[500px] overflow-hidden rounded-2xl bg-black md:mt-12"
          >
            <img src="https://loremflickr.com/800/600/japanese,store,lanterns?seed=store" alt="Japanese Lanterns" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black to-transparent">
              <h3 className="text-white text-3xl font-black uppercase italic mb-2">Cultura</h3>
              <p className="text-zinc-400 text-sm font-bold uppercase tracking-widest">Estética minimalista</p>
            </div>
          </motion.div>
          <motion.div 
            whileHover={{ y: -10 }}
            className="group relative h-[500px] overflow-hidden rounded-2xl bg-black"
          >
            <img src="https://loremflickr.com/800/600/japanese,food,packaged?seed=ingredients" alt="Ingredients" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 grayscale" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black to-transparent">
              <h3 className="text-white text-3xl font-black uppercase italic mb-2">Exclusividad</h3>
              <p className="text-zinc-400 text-sm font-bold uppercase tracking-widest">Productos de importación</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Ramen Matchmaker Section */}
      <section id="matchmaker" className="py-32 bg-zinc-100 border-y border-zinc-200">
        <div className="max-w-5xl mx-auto px-8">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-1 space-y-8 text-center md:text-left">
              <h2 className="text-5xl md:text-7xl font-black uppercase leading-[0.9] italic">
                Ramen <br />
                <span className="text-[#BC002D]">Matchmaker.</span>
              </h2>
              <p className="text-zinc-500 font-bold uppercase tracking-widest text-sm">
                Encuentra el kit perfecto basado en tu paladar.
              </p>
            </div>
            
            <div className="flex-1 w-full bg-white p-10 shadow-2xl border-t-4 border-[#BC002D]">
              <div className="space-y-10">
                <div>
                  <label className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] mb-6">
                    <Flame className="text-[#BC002D] w-4 h-4" /> Nivel de Picante (1-5)
                  </label>
                  <div className="flex justify-between gap-3">
                    {[1,2,3,4,5].map(n => (
                      <button 
                        key={n}
                        onClick={() => setMatchmaker({...matchmaker, spice: n})}
                        className={`flex-1 aspect-square font-black transition-all border-2 ${matchmaker.spice === n ? 'bg-[#BC002D] text-white border-[#BC002D]' : 'bg-zinc-50 border-zinc-200 text-zinc-400 hover:border-zinc-400'}`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] mb-6">
                    <Soup className="text-[#BC002D] w-4 h-4" /> Tipo de Base
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {['Tonkotsu', 'Miso', 'Shoyu'].map(base => (
                      <button 
                        key={base}
                        onClick={() => setMatchmaker({...matchmaker, base})}
                        className={`py-4 text-[10px] font-black uppercase tracking-tighter border-2 transition-all ${matchmaker.base === base ? 'bg-black text-white border-black' : 'bg-zinc-50 border-zinc-200 text-zinc-400 hover:border-zinc-400'}`}
                      >
                        {base}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-8 border-t border-zinc-100 text-center">
                  <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#BC002D] block mb-4">Recomendación Anteiku</span>
                  <h3 className="text-3xl font-black uppercase italic mb-8">{getRecommendation()}</h3>
                  <button className="w-full bg-black text-white py-4 font-black uppercase tracking-[0.2em] hover:bg-[#BC002D] transition-all">
                    Consultar Stock
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info / Map Section */}
      <section id="location" className="py-32 px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1 h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 p-2 bg-white">
            <iframe 
              src="https://www.google.com/maps?q=Variedades%20Vida%20Esteli%20Nicaragua&output=embed"
              width="100%" 
              height="100%" 
              className="rounded-xl border-0" 
              allowFullScreen="" 
              loading="lazy"
            ></iframe>
          </div>
          
          <div className="order-1 md:order-2 space-y-12">
            <div className="inline-block bg-black text-white px-4 py-1 text-xs font-black uppercase tracking-[0.3em]">
              Visítanos
            </div>
            <h2 className="text-6xl md:text-8xl font-black uppercase italic leading-none">
              Estelí, <br />
              <span className="text-[#BC002D]">Nicaragua.</span>
            </h2>
            <div className="space-y-10">
              <div className="flex gap-8 items-start">
                <div className="w-16 h-16 bg-[#BC002D] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 mb-2">Dirección Exacta</p>
                  <p className="text-xl font-bold uppercase leading-tight">Variedades Vida 1c y media al oeste, Estelí.</p>
                </div>
              </div>
              <div className="flex gap-8 items-start">
                <div className="w-16 h-16 bg-black text-white flex items-center justify-center shrink-0">
                  <Phone className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 mb-2">WhatsApp Línea Directa</p>
                  <p className="text-3xl font-black">8601-4595</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Anteiku-Bot */}
      <div className="fixed bottom-10 right-10 z-[100]">
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              className="absolute bottom-24 right-0 w-80 md:w-96 h-[550px] bg-white shadow-[0_30px_100px_rgba(0,0,0,0.2)] border-2 border-black flex flex-col overflow-hidden"
            >
              <div className="bg-black p-8 text-white flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#BC002D] flex items-center justify-center font-black">A-BT</div>
                  <div>
                    <p className="font-black text-sm uppercase tracking-widest">Anteiku-Bot</p>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#BC002D] rounded-full animate-pulse" />
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-tighter">Status: Konnichiwa</p>
                    </div>
                  </div>
                </div>
                <button onClick={() => setChatOpen(false)} className="hover:text-[#BC002D] transition-colors"><X className="w-8 h-8" /></button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-[#F9F6F2]">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                    <div className={`max-w-[85%] p-5 text-[11px] font-black uppercase tracking-tight leading-relaxed ${
                      msg.isBot 
                        ? 'bg-white border-2 border-black text-black' 
                        : 'bg-[#BC002D] text-white shadow-lg'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendMessage} className="p-6 bg-white border-t-2 border-black flex gap-3">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="ESCRIBE TU MENSAJE..."
                  className="flex-1 p-4 bg-zinc-100 border-none text-[10px] font-black focus:ring-0 outline-none"
                />
                <button type="submit" className="p-4 bg-black text-white hover:bg-[#BC002D] transition-all">
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <button 
          onClick={() => setChatOpen(!chatOpen)}
          className="w-20 h-20 bg-black text-white shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all group border-2 border-white/10"
        >
          {chatOpen ? <X className="w-10 h-10 text-[#BC002D]" /> : <MessageCircle className="w-10 h-10 group-hover:rotate-12 transition-transform" />}
        </button>
      </div>

      <footer className="py-20 bg-white border-t border-zinc-200 text-center flex flex-col items-center gap-6">
        <img src={logo} alt="Footer Logo" className="h-16 w-auto grayscale opacity-50" />
        <p className="text-zinc-400 text-[10px] font-black uppercase tracking-[0.8em]">© 2026 ANTEIKU RAMEN // CULTURA JAPONESA</p>
      </footer>

      <style jsx>{`
        .vertical-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
        }
      `}</style>
    </div>
  );
};

export default AnteikuRamen;
