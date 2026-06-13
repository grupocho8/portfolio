import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Calculator, MapPin, Phone, Star, X, Send, Cake, IceCream, Gift, Music } from 'lucide-react';
import logo from '../../../assets/logos/candyland-logo.png';

const CandyLand = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [guests, setGuests] = useState(20);
  const [messages, setMessages] = useState([
    { text: "¡Hola! Soy CandyBot, ¿en qué evento dulce puedo ayudarte hoy?", isBot: true }
  ]);
  const [inputValue, setInputValue] = useState("");

  const sweetsCount = guests * 2;
  const getCakeSize = (n) => {
    if (n <= 20) return "1/2 Libra (Ideal para grupos pequeños)";
    if (n <= 50) return "1 Libra (Perfecto para fiestas)";
    return "2 Pisos o más (Diseño personalizado para grandes eventos)";
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setMessages([...messages, { text: inputValue, isBot: false }]);
    setInputValue("");
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        text: "¡Qué maravilla! En CandyLand amamos ese tipo de celebraciones. ¿Te gustaría agendar una degustación?", 
        isBot: true 
      }]);
    }, 1000);
  };

  const eventTypes = [
    { name: "Bodas", icon: <Heart className="text-[#FFC1CC]" />, desc: "Elegancia en cada bocado." },
    { name: "Cumpleaños", icon: <Cake className="text-[#BDE0FE]" />, desc: "Diversión y sabor garantizado." },
    { name: "Aniversarios", icon: <Star className="text-[#FFD700]" />, desc: "Celebrando el amor eterno." },
    { name: "Sorpresas", icon: <Gift className="text-[#CDB4DB]" />, desc: "Momentos inolvidables." }
  ];

  return (
    <div className="min-h-screen bg-[#FFFBF2] text-[#5D4037] font-sans selection:bg-[#FFC1CC] selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-[#FFC1CC]/20 z-50 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="h-16 w-auto object-contain" />
        </div>
        <div className="hidden md:flex gap-8 text-sm font-bold text-[#8B5E3C]">
          <a href="#eventos" className="hover:text-[#FF85A1] transition-colors">Eventos</a>
          <a href="#calculadora" className="hover:text-[#FF85A1] transition-colors">Calculadora</a>
          <a href="#contacto" className="hover:text-[#FF85A1] transition-colors">Contacto</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-32 pb-20 px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-[#FF85A1] mb-6 leading-tight">
            Momentos que <br />
            <span className="text-[#BDE0FE]">endulzan</span> el alma.
          </h1>
          <p className="text-xl text-zinc-500 max-w-2xl mb-12 font-medium">
            Repostería artesanal y creativa en Estelí. Diseñamos el pastel de tus sueños 
            para que tu evento sea simplemente mágico.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-[#FFC1CC] text-white px-10 py-4 rounded-full font-bold shadow-lg shadow-pink-200 hover:scale-105 transition-transform">
              Ver Catálogo
            </button>
            <button className="bg-white border-2 border-[#FFC1CC] text-[#FFC1CC] px-10 py-4 rounded-full font-bold hover:bg-[#FFC1CC] hover:text-white transition-all shadow-sm">
              Cotizar Ahora
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 w-full"
        >
          <img src="https://loremflickr.com/800/600/cake,bakery?seed=1" alt="Cake 1" className="rounded-3xl shadow-xl aspect-video object-cover rotate-2 hover:rotate-0 transition-transform duration-500" />
          <img src="https://loremflickr.com/800/600/cake,bakery?seed=2" alt="Cake 2" className="rounded-3xl shadow-xl aspect-video object-cover -rotate-2 hover:rotate-0 transition-transform duration-500" />
          <img src="https://loremflickr.com/800/600/cake,bakery?seed=3" alt="Cake 3" className="rounded-3xl shadow-xl aspect-video object-cover rotate-1 hover:rotate-0 transition-transform duration-500" />
        </motion.div>
      </header>

      {/* Event Categories */}
      <section id="eventos" className="py-24 bg-[#FFC1CC]/10">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Eventos Especiales</h2>
            <p className="text-zinc-500">Hacemos realidad la dulzura de tus celebraciones.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {eventTypes.map((event, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-pink-100 text-center"
              >
                <div className="w-16 h-16 bg-[#FFFBF2] rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
                  {event.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{event.name}</h3>
                <p className="text-sm text-zinc-400">{event.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sweetness Calculator */}
      <section id="calculadora" className="py-24 max-w-5xl mx-auto px-8">
        <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-pink-50 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-serif font-bold mb-6">Calculadora de Dulzura</h2>
            <p className="text-zinc-500 mb-8 leading-relaxed">
              ¿No sabes cuánto pedir? Nosotros te ayudamos a planificar la cantidad perfecta 
              para que nadie se quede sin su dosis de felicidad.
            </p>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold mb-4 text-[#8B5E3C] uppercase tracking-widest">Número de Invitados</label>
                <div className="flex items-center gap-4 bg-[#FFFBF2] p-4 rounded-2xl border border-pink-100">
                  <input 
                    type="number" 
                    value={guests}
                    onChange={(e) => setGuests(Math.max(1, parseInt(e.target.value) || 0))}
                    className="bg-transparent w-full outline-none text-2xl font-bold text-[#FF85A1]"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#FFFBF2] p-10 rounded-[2.5rem] border-2 border-dashed border-[#FFC1CC]">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#FFC1CC] rounded-full flex items-center justify-center shrink-0">
                  <IceCream className="text-white w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-400 uppercase">Dulces Variados</p>
                  <p className="text-2xl font-bold">{sweetsCount} unidades</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#BDE0FE] rounded-full flex items-center justify-center shrink-0">
                  <Cake className="text-white w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-400 uppercase">Tamaño del Pastel</p>
                  <p className="text-xl font-bold">{getCakeSize(guests)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Decorative Section */}
      <section className="py-24 overflow-hidden">
        <div className="flex gap-8 animate-scroll">
          {[1,2,3,4,5,6].map(n => (
            <img key={n} src={`https://loremflickr.com/800/600/cake,bakery?seed=${n+10}`} alt="Sweet" className="w-64 h-64 rounded-3xl object-cover shadow-lg" />
          ))}
        </div>
      </section>

      {/* Contact Info */}
      <section id="contacto" className="py-24 px-8 max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
        <div className="flex flex-col">
          <h2 className="text-4xl font-serif font-bold mb-8">Visítanos en Estelí</h2>
          <div className="space-y-8 flex-1">
            <div className="flex items-center gap-6 group">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center group-hover:bg-[#FFC1CC] transition-colors flex-shrink-0">
                <MapPin className="text-[#FFC1CC] group-hover:text-white" />
              </div>
              <p className="font-medium text-lg">Colegio San Francisco 3c al norte, 75 vrs al este, Estelí.</p>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center group-hover:bg-[#BDE0FE] transition-colors flex-shrink-0">
                <Phone className="text-[#BDE0FE] group-hover:text-white" />
              </div>
              <p className="font-medium text-lg">Cel: 8895-4467</p>
            </div>
          </div>
        </div>
        <div className="rounded-[3rem] overflow-hidden shadow-2xl h-[400px] bg-white border border-pink-50">
          <iframe 
            src="https://maps.google.com/maps?q=Colegio%20san%20francisco%20Esteli%20Nicaragua&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%" 
            height="100%" 
            className="border-0" 
            allowFullScreen="" 
            loading="lazy"
          ></iframe>
        </div>
      </section>

      {/* CandyBot Chat */}
      <div className="fixed bottom-8 right-8 z-[100]">
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="absolute bottom-24 right-0 w-80 md:w-96 h-[500px] bg-white rounded-[2.5rem] shadow-2xl border border-pink-50 flex flex-col overflow-hidden"
            >
              <div className="bg-[#FFC1CC] p-6 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold">CandyBot</p>
                    <p className="text-[10px] uppercase font-bold tracking-widest opacity-80">En línea ahora</p>
                  </div>
                </div>
                <button onClick={() => setChatOpen(false)} className="hover:bg-white/10 p-2 rounded-full transition-colors">
                  <X />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#FFFBF2]/50">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                    <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${
                      msg.isBot 
                        ? 'bg-white text-zinc-600 rounded-tl-none shadow-sm' 
                        : 'bg-[#FFC1CC] text-white rounded-tr-none shadow-md'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-pink-50 flex gap-2">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="¡Hola! Tengo una duda..."
                  className="flex-1 p-3 rounded-xl bg-pink-50 border-none text-sm focus:ring-2 focus:ring-[#FFC1CC] outline-none"
                />
                <button type="submit" className="p-3 bg-[#FFC1CC] text-white rounded-xl hover:bg-[#FF85A1] transition-colors shadow-md shadow-pink-100">
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <button 
          onClick={() => setChatOpen(!chatOpen)}
          className="w-16 h-16 bg-[#FFC1CC] text-white rounded-full shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all group"
        >
          {chatOpen ? <X className="w-8 h-8" /> : <MessageCircle className="w-8 h-8 group-hover:rotate-12 transition-transform" />}
        </button>
      </div>

      <footer className="py-12 bg-white border-t border-pink-50 text-center flex flex-col items-center gap-4">
        <img src={logo} alt="Logo Footer" className="h-12 w-auto grayscale opacity-50" />
        <p className="text-zinc-400 text-sm">© 2026 CandyLand Estelí - Endulzando tus mejores momentos.</p>
      </footer>

      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          display: flex;
          width: 200%;
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default CandyLand;
