import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, Send, Calculator, MapPin, Phone, MessageSquare, X } from 'lucide-react';
import logo from '../../../assets/logos/route41-logo.jpeg';

const CoffeeLanding = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "¡Hola! Bienvenido a Coffee Le Route. ¿En qué podemos ayudarte?", isBot: true }
  ]);
  const [inputValue, setInputValue] = useState("");

  const [calcData, setCalcData] = useState({ cups: 2, price: 3.5 });
  const timeLost = calcData.cups * 15; // 15 mins per cup finding a good spot

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    setMessages([...messages, { text: inputValue, isBot: false }]);
    setInputValue("");

    setTimeout(() => {
      setMessages(prev => [...prev, { 
        text: "¡Excelente elección! Nuestro barista experto en Coffee Le Route está preparando una respuesta sobre nuestros granos premium.", 
        isBot: true 
      }]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#3D2B1F] font-sans selection:bg-[#8B5E3C] selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-[#E8DCCF] z-50 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Logo" className="h-16 w-auto object-contain" />
        </div>
        <div className="hidden md:flex gap-8 text-sm font-semibold text-[#5D4037]">
          <a href="#menu" className="hover:text-[#8B5E3C] transition-colors">Nuestro Café</a>
          <a href="#calc" className="hover:text-[#8B5E3C] transition-colors">Calculadora</a>
          <a href="#location" className="hover:text-[#8B5E3C] transition-colors">Ubicación</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-8 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#F5EBE0] text-[#8B5E3C] text-xs font-bold uppercase tracking-widest mb-6">
            Experiencia Premium // Estelí
          </span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold leading-tight mb-8 text-[#3D2B1F]">
            Coffee <br />
            <span className="text-[#8B5E3C]">Le Route.</span>
          </h1>
          <p className="text-xl text-zinc-600 mb-10 leading-relaxed font-light">
            Donde cada grano cuenta una historia de las montañas de Nicaragua. 
            Calidad excepcional, ambiente inigualable.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-[#3D2B1F] text-white px-8 py-4 rounded-2xl font-bold hover:bg-[#5D4037] transition-all shadow-xl shadow-stone-900/20">
              Explorar Menú
            </button>
            <button className="border-2 border-[#8B5E3C] text-[#8B5E3C] px-8 py-4 rounded-2xl font-bold hover:bg-[#8B5E3C] hover:text-white transition-all">
              Ver Ubicación
            </button>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <img 
            src="https://loremflickr.com/800/600/coffee,latte?seed=hero" 
            alt="Coffee Craft" 
            className="rounded-[2.5rem] shadow-2xl object-cover aspect-[4/5]"
          />
          <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-2xl border border-[#E8DCCF] max-w-xs text-center">
            <img src={logo} alt="Logo Small" className="w-12 h-12 rounded-full mb-4 mx-auto object-cover" />
            <p className="font-bold text-[#3D2B1F]">Sabor auténtico de origen.</p>
          </div>
        </motion.div>
      </section>

      {/* Calculadora Section */}
      <section id="calc" className="py-24 bg-[#F5EBE0]/40">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-4xl font-serif font-bold mb-4 text-[#3D2B1F]">Calculadora de Enfoque</h2>
          <p className="text-zinc-600 mb-12">Analiza cuánto tiempo de calidad sacrificas buscando el café perfecto.</p>
          
          <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-2xl border border-[#E8DCCF] grid md:grid-cols-2 gap-12 text-left">
            <div className="space-y-8">
              <div>
                <label className="block text-sm font-bold mb-4 uppercase tracking-wider text-zinc-400">Tazas de café diarias</label>
                <input 
                  type="range" 
                  min="1" 
                  max="10" 
                  value={calcData.cups}
                  onChange={(e) => setCalcData({...calcData, cups: parseInt(e.target.value)})}
                  className="w-full h-2 bg-[#E8DCCF] rounded-lg appearance-none cursor-pointer accent-[#8B5E3C]"
                />
                <div className="flex justify-between mt-3 text-xs font-bold text-[#8B5E3C]">
                  <span>1 taza</span>
                  <span>{calcData.cups} tazas</span>
                  <span>10 tazas</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold mb-3 uppercase tracking-wider text-zinc-400">Presupuesto por taza ($)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400">$</span>
                  <input 
                    type="number" 
                    value={calcData.price}
                    onChange={(e) => setCalcData({...calcData, price: parseFloat(e.target.value)})}
                    className="w-full p-4 pl-8 rounded-2xl border border-[#E8DCCF] focus:ring-2 focus:ring-[#8B5E3C] outline-none text-[#3D2B1F] font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="bg-[#3D2B1F] text-white p-10 rounded-3xl flex flex-col justify-center items-center text-center shadow-inner">
              <Calculator className="w-12 h-12 mb-6 text-[#8B5E3C]" />
              <h3 className="text-xl font-bold mb-2">Tiempo Recuperable</h3>
              <p className="text-6xl font-serif font-bold text-[#8B5E3C] mb-4">{timeLost * 5} min</p>
              <p className="text-sm text-zinc-400">Semanales de máxima concentración en Le Route.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section id="location" className="py-24 px-8 max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        <div className="p-10 rounded-[2rem] bg-white border border-[#E8DCCF] hover:shadow-2xl transition-all group overflow-hidden flex flex-col">
          <MapPin className="w-10 h-10 text-[#8B5E3C] mb-8 group-hover:scale-110 transition-transform flex-shrink-0" />
          <h3 className="text-2xl font-bold mb-4 text-[#3D2B1F]">Ubicación</h3>
          <p className="text-zinc-500 leading-relaxed mb-6">Estelí - Del meson 3 1/2 al este.</p>
          <div className="flex-1 min-h-[250px] w-full rounded-3xl overflow-hidden shadow-lg">
            <iframe 
              src="https://www.google.com/maps?q=Esteli%20Del%20meson%203%201%2F2%20al%20este&output=embed"
              width="100%" 
              height="100%" 
              className="border-0" 
              allowFullScreen="" 
              loading="lazy"
            ></iframe>
          </div>
        </div>
        <div className="p-10 rounded-[2rem] bg-white border border-[#E8DCCF] hover:shadow-2xl transition-all group flex flex-col">
          <Phone className="w-10 h-10 text-[#8B5E3C] mb-8 group-hover:scale-110 transition-transform" />
          <h3 className="text-2xl font-bold mb-4 text-[#3D2B1F]">Contacto</h3>
          <p className="text-zinc-500 leading-relaxed">Reservaciones y eventos:<br />Cel: 5725-7983</p>
        </div>
        <div className="p-10 rounded-[2rem] bg-white border border-[#E8DCCF] hover:shadow-2xl transition-all group flex flex-col">
          <Coffee className="w-10 h-10 text-[#8B5E3C] mb-8 group-hover:scale-110 transition-transform" />
          <h3 className="text-2xl font-bold mb-4 text-[#3D2B1F]">Horario</h3>
          <p className="text-zinc-500 leading-relaxed">Lunes a Sábado<br />7:00 AM - 7:00 PM</p>
        </div>
      </section>

      {/* Chat IA Floating Button */}
      <div className="fixed bottom-10 right-10 z-[100]">
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="absolute bottom-24 right-0 w-80 md:w-96 h-[550px] bg-white rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] border border-[#E8DCCF] flex flex-col overflow-hidden"
            >
              <div className="bg-[#3D2B1F] p-8 text-white flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <img src={logo} alt="Bot Avatar" className="w-12 h-12 rounded-full border border-[#8B5E3C] object-cover" />
                  <div>
                    <p className="font-bold text-lg">Asistente Le Route</p>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">En línea</p>
                    </div>
                  </div>
                </div>
                <button onClick={() => setChatOpen(false)} className="hover:bg-white/10 p-2 rounded-full transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-[#FDFCFB]">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                    <div className={`max-w-[85%] p-5 rounded-3xl text-sm leading-relaxed ${
                      msg.isBot 
                        ? 'bg-[#F5EBE0] text-[#3D2B1F] rounded-tl-none shadow-sm' 
                        : 'bg-[#8B5E3C] text-white rounded-tr-none shadow-lg shadow-amber-900/10'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendMessage} className="p-6 bg-white border-t border-[#E8DCCF] flex gap-3">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Escribe un mensaje..."
                  className="flex-1 p-4 rounded-2xl bg-[#FDFCFB] border border-[#E8DCCF] text-sm focus:ring-2 focus:ring-[#8B5E3C] outline-none text-[#3D2B1F]"
                />
                <button type="submit" className="p-4 bg-[#3D2B1F] text-white rounded-2xl hover:bg-[#8B5E3C] transition-all shadow-lg group">
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <button 
          onClick={() => setChatOpen(!chatOpen)}
          className="w-20 h-20 bg-[#3D2B1F] text-white rounded-full shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all group"
        >
          {chatOpen ? <X className="w-10 h-10" /> : <MessageSquare className="w-10 h-10 group-hover:rotate-12 transition-transform" />}
        </button>
      </div>

      <footer className="py-16 border-t border-[#E8DCCF] text-center text-sm text-zinc-400 bg-white">
        <img src={logo} alt="Logo Footer" className="w-12 h-12 rounded-full mx-auto mb-6 grayscale opacity-50 object-cover" />
        <p>© 2026 Coffee Le Route - Estelí, Nicaragua</p>
      </footer>
    </div>
  );
};

export default CoffeeLanding;
