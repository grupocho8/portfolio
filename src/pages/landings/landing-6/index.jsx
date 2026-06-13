import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, X, MapPin, Phone, Eye, Activity, ShieldCheck, Stethoscope, Microscope, Search, Calendar } from 'lucide-react';
import logo from '../../../assets/logos/clinica-vida-logo.png';

const ClinicaVida = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Bienvenido a Clínica Vida. ¿Desea programar una cita o tiene alguna consulta sobre su salud visual?", isBot: true }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [blurValue, setBlurValue] = useState(0);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setMessages([...messages, { text: inputValue, isBot: false }]);
    setInputValue("");
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        text: "Entendido. Un asesor médico revisará su solicitud para asignarle el especialista adecuado. ¿Prefiere horario matutino o vespertino?", 
        isBot: true 
      }]);
    }, 1000);
  };

  const services = [
    { title: "Examen de la Vista", desc: "Evaluación computarizada de alta precisión para diagnóstico refractivo.", icon: <Search className="text-[#0057B8]" /> },
    { title: "Cirugías", desc: "Procedimientos avanzados para cataratas, pterigión y corrección láser.", icon: <Activity className="text-[#0057B8]" /> },
    { title: "Lentes Especializados", desc: "Amplia gama de lentes de contacto y armazones de marcas premium.", icon: <Eye className="text-[#0057B8]" /> },
    { title: "Diagnóstico", desc: "Detección temprana de glaucoma, retinopatía y patologías oculares.", icon: <Microscope className="text-[#0057B8]" /> }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-[#0057B8] selection:text-white">
      {/* Header */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-slate-200 z-50 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img 
            src={logo} 
            alt="Logo" 
            className="h-16 w-auto" 
            onError={(e) => { e.target.src = "https://via.placeholder.com/150/0057B8/FFFFFF?text=CLINICA+VIDA"; }}
          />
        </div>
        <div className="hidden md:flex gap-8 text-sm font-semibold text-slate-600 uppercase tracking-wider">
          <a href="#servicios" className="hover:text-[#0057B8] transition-colors">Servicios</a>
          <a href="#simulador" className="hover:text-[#0057B8] transition-colors">Simulador</a>
          <a href="#ubicacion" className="hover:text-[#0057B8] transition-colors">Contacto</a>
        </div>
        <button className="bg-[#0057B8] text-white px-6 py-2 rounded-lg font-bold text-sm hover:bg-[#004494] transition-all shadow-md">
          Agendar Cita
        </button>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-[#0057B8] text-xs font-bold uppercase rounded-full">
            <ShieldCheck className="w-4 h-4" /> Centro Oftalmológico de Excelencia
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-slate-900">
            Tu visión es <br />
            <span className="text-[#0057B8]">nuestra prioridad.</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-lg leading-relaxed font-medium">
            Tecnología de última generación y los mejores especialistas en Estelí para cuidar tu salud visual.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-[#0057B8] text-white px-8 py-4 rounded-xl font-bold hover:shadow-xl hover:-translate-y-1 transition-all">
              Conoce Nuestros Servicios
            </button>
            <div className="flex items-center gap-4 text-slate-500 font-bold border-l-2 border-slate-200 pl-6">
              <Phone className="text-[#0057B8]" /> 5716-7087
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 relative"
        >
          <div className="absolute -inset-10 bg-[#0057B8]/5 blur-3xl rounded-full" />
          <img 
            src="https://loremflickr.com/800/600/ophthalmology,optometrist?seed=hero" 
            alt="Medical Technology" 
            className="rounded-[2rem] relative z-10 shadow-2xl border-8 border-white"
          />
          <div className="absolute bottom-6 -left-6 z-20 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
              <Stethoscope className="text-[#0057B8]" />
            </div>
            <div>
              <p className="text-sm font-bold">Diagnóstico Digital</p>
              <p className="text-xs text-slate-400 font-medium">Resultados en minutos</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section id="servicios" className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Servicios Especializados</h2>
            <p className="text-slate-500 font-medium max-w-2xl mx-auto">Ofrecemos soluciones integrales para todas las edades con un enfoque humano y profesional.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((s, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:border-[#0057B8]/30 transition-all group"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  {s.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Acuity Simulator */}
      <section id="simulador" className="py-32 bg-slate-50">
        <div className="max-w-5xl mx-auto px-8">
          <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-slate-900 leading-tight">Simulador de <span className="text-[#0057B8]">Agudeza Visual</span></h2>
              <p className="text-slate-500 font-medium leading-relaxed">
                Deslice el control para ver cómo cambia la nitidez según las dioptrías. 
                Si la imagen no es clara en la posición "Normal", es momento de visitarnos.
              </p>
              
              <div className="space-y-6 pt-4">
                <div className="flex justify-between text-xs font-black uppercase tracking-widest text-slate-400">
                  <span>Normal</span>
                  <span>Miopía / Astigmatismo</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="10" 
                  step="0.1"
                  value={blurValue}
                  onChange={(e) => setBlurValue(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0057B8]"
                />
              </div>

              {blurValue > 2 && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-blue-50 rounded-xl border border-blue-100 flex items-center gap-4"
                >
                  <Calendar className="text-[#0057B8] shrink-0" />
                  <p className="text-sm font-bold text-[#0057B8]">Le recomendamos agendar un examen computarizado hoy mismo.</p>
                </motion.div>
              )}
            </div>

            <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-inner border border-slate-100 bg-slate-200">
              <img 
                src="https://loremflickr.com/800/800/ophthalmology,optometrist?seed=test" 
                alt="Test Landscape" 
                className="w-full h-full object-cover transition-all duration-300"
                style={{ filter: `blur(${blurValue}px)` }}
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-white/10 backdrop-blur-md p-6 rounded-full border border-white/20">
                  <Eye className="w-12 h-12 text-white drop-shadow-lg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info / Map Section */}
      <section id="ubicacion" className="py-32 px-8 max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div className="space-y-12">
          <h2 className="text-5xl font-bold text-slate-900 leading-tight">
            Estamos para <br />
            <span className="text-[#0057B8]">ayudarle.</span>
          </h2>
          <div className="space-y-10">
            <div className="flex gap-8 items-start group">
              <div className="w-16 h-16 bg-blue-50 text-[#0057B8] flex items-center justify-center shrink-0 rounded-2xl group-hover:bg-[#0057B8] group-hover:text-white transition-all shadow-sm">
                <MapPin className="w-8 h-8" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-400 mb-2">Dirección</p>
                <p className="text-xl font-bold text-slate-700 leading-tight">Telecable 1/2 c. Al oeste, Estelí.</p>
              </div>
            </div>
            <div className="flex gap-8 items-start group">
              <div className="w-16 h-16 bg-blue-50 text-[#0057B8] flex items-center justify-center shrink-0 rounded-2xl group-hover:bg-[#0057B8] group-hover:text-white transition-all shadow-sm">
                <Phone className="w-8 h-8" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-400 mb-2">Línea de Atención</p>
                <p className="text-3xl font-black text-[#0057B8]">5716-7087</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="h-[500px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 p-2 bg-white">
          <iframe 
            src="https://maps.google.com/maps?q=Telecable%20Esteli%20Nicaragua&t=&z=16&ie=UTF8&iwloc=&output=embed"
            width="100%" 
            height="100%" 
            className="rounded-[2rem] border-0" 
            allowFullScreen="" 
            loading="lazy"
          ></iframe>
        </div>
      </section>

      {/* Oftalmo-Bot Chat */}
      <div className="fixed bottom-8 right-8 z-[100]">
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="absolute bottom-24 right-0 w-80 md:w-96 h-[550px] bg-white rounded-2xl shadow-[0_40px_120px_-20px_rgba(0,0,0,0.2)] border border-slate-100 flex flex-col overflow-hidden"
            >
              <div className="bg-[#0057B8] p-6 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Asistente Clínica Vida</p>
                    <p className="text-[10px] font-bold opacity-70 tracking-widest uppercase">Consulta Digital</p>
                  </div>
                </div>
                <button onClick={() => setChatOpen(false)} className="hover:bg-white/10 p-2 rounded-full transition-colors">
                  <X />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                    <div className={`max-w-[80%] p-4 rounded-2xl text-xs font-medium leading-relaxed ${
                      msg.isBot 
                        ? 'bg-white border border-slate-100 text-slate-700 shadow-sm' 
                        : 'bg-[#0057B8] text-white'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-slate-100 flex gap-2">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Escriba su mensaje..."
                  className="flex-1 p-3 bg-slate-50 border-none text-xs font-bold focus:ring-1 focus:ring-[#0057B8] outline-none"
                />
                <button type="submit" className="p-3 bg-[#0057B8] text-white rounded-lg hover:bg-[#004494] transition-colors shadow-md">
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <button 
          onClick={() => setChatOpen(!chatOpen)}
          className="w-16 h-16 bg-[#0057B8] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all group border-4 border-white"
        >
          {chatOpen ? <X className="w-8 h-8" /> : <MessageCircle className="w-8 h-8 group-hover:rotate-12 transition-transform" />}
        </button>
      </div>

      <footer className="py-16 bg-white border-t border-slate-100 text-center flex flex-col items-center gap-6">
        <img src={logo} alt="Clinica Vida" className="h-10 w-auto opacity-40 grayscale" />
        <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.4em]">© 2026 CLÍNICA DEL OJO VIDA // ESTELÍ - NICARAGUA</p>
      </footer>
    </div>
  );
};

export default ClinicaVida;
