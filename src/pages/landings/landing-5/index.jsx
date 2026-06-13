import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, X, MapPin, Phone, Utensils, Zap, Star, ChevronRight, Flame } from 'lucide-react';
import logo from '../../../assets/logos/totitojr-logo.png';

const TotitoJr = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "¡Hola! Soy Totito-Bot. ¿Te gustaría ordenar algo delicioso de nuestro menú hoy?", isBot: true }
  ]);
  const [inputValue, setInputValue] = useState("");

  const [combo, setMatchmaker] = useState({ base: 'Taco', meat: 'Cerdo', side: 'Papas' });
  
  const getComboPrice = () => {
    const prices = { Taco: 45, Burrito: 95, Quesadilla: 85, Cerdo: 10, Pollo: 10, Res: 20, Mixto: 25, Papas: 30, Chilaquiles: 40 };
    return prices[combo.base] + prices[combo.meat] + prices[combo.side];
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setMessages([...messages, { text: inputValue, isBot: false }]);
    setInputValue("");
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        text: "¡Órale! He recibido tu mensaje. Un taquero experto te contactará por WhatsApp para confirmar tu pedido.", 
        isBot: true 
      }]);
    }, 1000);
  };

  const menuSections = [
    { title: "Tacos", items: ["Harina (Gringa)", "Tortilla de Pan"], price: "$45 - $60" },
    { title: "Especialidades", items: ["Hamburguesas", "Tortas del Chavo", "Hot-Dogs"], price: "$70 - $120" },
    { title: "Para Compartir", items: ["Nachos Totito", "Chilaquiles"], price: "$110 - $180" },
    { title: "Complementos", items: ["Papas Locas", "Quesadillas"], price: "$35 - $90" }
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#FFD700] selection:text-black">
      {/* Header */}
      <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md border-b border-[#FFD700]/20 z-50 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <img 
            src={logo} 
            alt="Totito Jr Logo" 
            className="h-16 w-auto" 
            onError={(e) => { e.target.src = "https://via.placeholder.com/150/FFD700/000000?text=TOTITO+JR"; }}
          />
        </div>
        <div className="hidden md:flex gap-10 text-[10px] font-black uppercase tracking-[0.3em]">
          <a href="#menu" className="hover:text-[#FFD700] transition-colors">Menú</a>
          <a href="#combo" className="hover:text-[#FFD700] transition-colors">Arma Tu Combo</a>
          <a href="#ubicacion" className="hover:text-[#FFD700] transition-colors">Contacto</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-40 pb-20 px-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 space-y-8"
        >
          <div className="inline-flex items-center gap-3 px-4 py-1 border border-[#006847] bg-[#006847]/10 text-[#006847] text-[10px] font-bold uppercase tracking-widest rounded-full">
            <span className="w-2 h-2 bg-[#006847] rounded-full" /> Genuino Sabor Mexicano
          </div>
          <h1 className="text-7xl md:text-9xl font-black leading-[0.8] uppercase italic">
            MEXICAN <br />
            <span className="text-[#FFD700]">FOOD.</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-lg font-medium leading-relaxed">
            Los mejores Tacos, Burritos y Nachos de Estelí. 
            Sabor callejero con calidad premium.
          </p>
          <div className="flex gap-4">
            <button className="bg-[#D52B1E] text-white px-10 py-5 text-sm font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all shadow-[0_0_30px_rgba(213,43,30,0.3)]">
              Ver Menú Digital
            </button>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 relative"
        >
          <div className="absolute -inset-4 bg-gradient-to-tr from-[#FFD700]/20 to-transparent blur-3xl rounded-full" />
          <img 
            src="https://loremflickr.com/800/600/tacos,mexican,food?seed=hero" 
            alt="Mexican Feast" 
            className="rounded-3xl relative z-10 shadow-2xl border-2 border-white/5"
          />
          <div className="absolute top-6 -right-6 z-20 bg-[#FFC107] text-black p-6 rounded-2xl shadow-xl rotate-12 font-black text-center">
            <p className="text-xs uppercase">Desde</p>
            <p className="text-4xl">C$45</p>
          </div>
        </motion.div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-32 px-8 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-black uppercase italic mb-4">Nuestro <span className="text-[#FFD700]">Menú</span></h2>
            <p className="text-zinc-500 uppercase tracking-[0.4em] text-xs">Pura sabrosura mexicana</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {menuSections.map((section, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 bg-black border border-white/5 rounded-2xl group hover:border-[#FFD700]/50 transition-all shadow-xl"
              >
                <h3 className="text-[#FFD700] text-2xl font-black uppercase italic mb-6 border-b border-[#FFD700]/20 pb-4">{section.title}</h3>
                <ul className="space-y-4 mb-8">
                  {section.items.map(item => (
                    <li key={item} className="flex items-center gap-3 text-zinc-300 text-sm font-bold">
                      <Zap className="w-3 h-3 text-[#006847]" /> {item}
                    </li>
                  ))}
                </ul>
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{section.price}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Combo Calculator */}
      <section id="combo" className="py-32 bg-black overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#D52B1E]/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-6xl mx-auto px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-6xl font-black uppercase italic leading-none">
                Arma Tu <br />
                <span className="text-[#FFD700]">Combo.</span>
              </h2>
              <p className="text-zinc-400 font-medium text-lg leading-relaxed">
                Personaliza tu experiencia Totito Jr. Elige tu plato, tu proteína y tu complemento favorito.
              </p>
              
              <div className="space-y-8 pt-8 text-sm font-black uppercase tracking-widest">
                <div className="space-y-4">
                  <p className="text-[#006847] flex items-center gap-2">1. Base <ChevronRight className="w-4 h-4" /></p>
                  <div className="flex flex-wrap gap-3">
                    {['Taco', 'Burrito', 'Quesadilla'].map(b => (
                      <button key={b} onClick={() => setMatchmaker({...combo, base: b})} className={`px-6 py-3 border-2 transition-all ${combo.base === b ? 'bg-[#FFD700] text-black border-[#FFD700]' : 'border-white/10 hover:border-white/30'}`}>{b}</button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-[#D52B1E] flex items-center gap-2">2. Proteína <ChevronRight className="w-4 h-4" /></p>
                  <div className="flex flex-wrap gap-3">
                    {['Cerdo', 'Pollo', 'Res', 'Mixto'].map(m => (
                      <button key={m} onClick={() => setMatchmaker({...combo, meat: m})} className={`px-6 py-3 border-2 transition-all ${combo.meat === m ? 'bg-[#D52B1E] text-white border-[#D52B1E]' : 'border-white/10 hover:border-white/30'}`}>{m}</button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-[#FFD700] flex items-center gap-2">3. Guarnición <ChevronRight className="w-4 h-4" /></p>
                  <div className="flex flex-wrap gap-3">
                    {['Papas', 'Chilaquiles'].map(s => (
                      <button key={s} onClick={() => setMatchmaker({...combo, side: s})} className={`px-6 py-3 border-2 transition-all ${combo.side === s ? 'bg-white text-black border-white' : 'border-white/10 hover:border-white/30'}`}>{s}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#111] p-12 rounded-[3rem] border border-[#FFD700]/20 shadow-2xl text-center flex flex-col items-center">
              <div className="w-24 h-24 bg-[#FFD700]/10 rounded-full flex items-center justify-center mb-8 border border-[#FFD700]/20">
                <Utensils className="w-10 h-10 text-[#FFD700]" />
              </div>
              <h3 className="text-3xl font-black uppercase italic mb-2">Tu Selección</h3>
              <p className="text-zinc-500 uppercase tracking-widest text-xs mb-8">{combo.base} de {combo.meat} + {combo.side}</p>
              
              <div className="w-full h-40 bg-black rounded-3xl mb-8 flex items-center justify-center overflow-hidden border border-white/5">
                <img src={`https://loremflickr.com/800/600/tacos,mexican,food?seed=${combo.base}${combo.meat}`} alt="Combo Preview" className="w-full h-full object-cover opacity-60" />
              </div>

              <div className="space-y-2 mb-10">
                <p className="text-zinc-500 uppercase font-black text-[10px] tracking-[0.4em]">Precio Estimado</p>
                <p className="text-6xl font-black text-[#FFD700]">C${getComboPrice()}</p>
              </div>

              <button className="w-full bg-[#006847] text-white py-5 font-black uppercase tracking-[0.2em] hover:bg-[#008f5d] transition-all flex items-center justify-center gap-3">
                Pedir por WhatsApp <Zap className="w-4 h-4 fill-white" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Info / Map Section */}
      <section id="ubicacion" className="py-32 px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <h2 className="text-6xl md:text-8xl font-black uppercase italic leading-none">
              Ven y <br />
              <span className="text-[#FFD700]">Pruébanos.</span>
            </h2>
            <div className="space-y-10">
              <div className="flex gap-8 items-start group">
                <div className="w-16 h-16 bg-[#006847] text-white flex items-center justify-center shrink-0 rounded-2xl group-hover:rotate-6 transition-transform">
                  <MapPin className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-2 text-[#006847]">Dirección</p>
                  <p className="text-2xl font-black uppercase leading-tight">Paylass Estelí, 2 cuadras y media al este.</p>
                </div>
              </div>
              <div className="flex gap-8 items-start group">
                <div className="w-16 h-16 bg-[#D52B1E] text-white flex items-center justify-center shrink-0 rounded-2xl group-hover:-rotate-6 transition-transform">
                  <Phone className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-2 text-[#D52B1E]">Pedidos</p>
                  <p className="text-4xl font-black tracking-tighter">8121-3471</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="h-[500px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl border border-[#FFD700]/30 p-2 bg-[#111]">
            <iframe 
              src="https://www.google.com/maps?q=Esteli%20Paylass&output=embed"
              width="100%" 
              height="100%" 
              className="rounded-[2rem] border-0" 
              allowFullScreen="" 
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Totito-Bot Chat */}
      <div className="fixed bottom-8 right-8 z-[100]">
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="absolute bottom-24 right-0 w-80 md:w-96 h-[500px] bg-black rounded-3xl shadow-[0_30px_100px_rgba(255,215,0,0.15)] border-2 border-[#FFD700]/30 flex flex-col overflow-hidden"
            >
              <div className="bg-[#FFD700] p-6 text-black flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-black flex items-center justify-center rounded-full">
                    <span className="font-black text-[10px] text-[#FFD700]">T-BT</span>
                  </div>
                  <div>
                    <p className="font-black text-sm uppercase tracking-widest">Totito-Bot</p>
                    <p className="text-[10px] font-bold opacity-70">Sabor en línea</p>
                  </div>
                </div>
                <button onClick={() => setChatOpen(false)} className="hover:bg-black/10 p-2 rounded-full transition-colors">
                  <X />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-zinc-900/50">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                    <div className={`max-w-[80%] p-4 rounded-2xl text-xs font-bold leading-relaxed ${
                      msg.isBot 
                        ? 'bg-zinc-800 text-white rounded-tl-none' 
                        : 'bg-[#006847] text-white rounded-tr-none'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendMessage} className="p-4 bg-black border-t border-white/5 flex gap-2">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="¡Quiero mis tacos!..."
                  className="flex-1 p-3 rounded-xl bg-zinc-800 border-none text-xs font-bold focus:ring-1 focus:ring-[#FFD700] outline-none"
                />
                <button type="submit" className="p-3 bg-[#FFD700] text-black rounded-xl hover:bg-white transition-colors">
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <button 
          onClick={() => setChatOpen(!chatOpen)}
          className="w-16 h-16 bg-[#FFD700] text-black rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all group border-2 border-black"
        >
          {chatOpen ? <X className="w-8 h-8" /> : <Flame className="w-8 h-8 group-hover:animate-bounce transition-transform" />}
        </button>
      </div>

      <footer className="py-16 bg-black border-t border-white/5 text-center flex flex-col items-center gap-6">
        <img src={logo} alt="Footer Logo" className="h-12 w-auto opacity-30 grayscale" />
        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.5em]">© 2026 TOTITO JR // ESTELÍ - NICARAGUA</p>
      </footer>
    </div>
  );
};

export default TotitoJr;
