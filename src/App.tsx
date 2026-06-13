import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, GraduationCap, Code, CheckCircle, 
  Phone, Mail, MapPin, Download, Check, Send, 
  Sparkles, Command, ChevronDown, ChevronUp, 
  Layers, Search, Building2, User, Globe, PhoneCall, Copy,
  ArrowRight, RefreshCw
} from 'lucide-react';

import { personalData, skillsData, projectsData, experienceData, educationData } from './data';
import BimSimulator from './components/BimSimulator';
import CdeSimulator from './components/CdeSimulator';

export default function App() {
  // Navigation tabs or Scroll-To helpers
  const [activeSection, setActiveSection] = useState<string>("summary");
  const [time, setTime] = useState<string>("");
  
  // Custom states for interactive features
  const [skillSearch, setSkillSearch] = useState<string>("");
  const [activeSkillCategory, setActiveSkillCategory] = useState<string>("all");
  const [selectedExperienceFilter, setSelectedExperienceFilter] = useState<string>("todos");
  const [expandedExperience, setExpandedExperience] = useState<string | null>("ALCABAMA");
  const [selectedProjectTab, setSelectedProjectTab] = useState<string>("ciudadela-armonia");
  
  // Contact Form states
  const [contactName, setContactName] = useState<string>("");
  const [contactEmail, setContactEmail] = useState<string>("");
  const [contactMessage, setContactMessage] = useState<string>("");
  const [contactCompany, setContactCompany] = useState<string>("");
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);

  // Copied notifications
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Clock effect for Bogotá, Colombia (UTC -5)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Adjust to Colombia time zone UTC-5
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'America/Bogota',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      setTime(new Intl.DateTimeFormat('es-CO', options).format(now));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Copy helper
  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Scroll to section manually & update state
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  // Filtered skills generator
  const getFilteredSkills = () => {
    const search = skillSearch.toLowerCase().trim();
    
    const categories = [
      { id: "programas", title: "Programas BIM & CAD", items: skillsData.programas },
      { id: "lenguajes", title: "Lenguajes de Programación", items: skillsData.lenguajes },
      { id: "powerPlatform", title: "Power Platform", items: skillsData.powerPlatform },
      { id: "librerias", title: "Librerías & Frameworks", items: skillsData.librerias },
      { id: "plataformas", title: "Plataformas & Cloud", items: skillsData.plataformas },
      { id: "ia", title: "Inteligencia Artificial", items: skillsData.ia }
    ];

    return categories.map(cat => {
      // Filter items matching search input
      const matchedItems = cat.items.filter(item => 
        item.toLowerCase().includes(search)
      );

      return {
        ...cat,
        items: matchedItems
      };
    }).filter(cat => 
      // Keep category if it fits active type filter AND has items
      (activeSkillCategory === "all" || cat.id === activeSkillCategory) && 
      cat.items.length > 0
    );
  };

  // Filtered experiences generator
  const getFilteredExperiences = () => {
    if (selectedExperienceFilter === "todos") return experienceData;
    
    if (selectedExperienceFilter === "liderazgo") {
      return experienceData.filter(exp => 
        exp.role.toLowerCase().includes("manager") || exp.role.toLowerCase().includes("director")
      );
    }
    
    if (selectedExperienceFilter === "docencia") {
      return experienceData.filter(exp => 
        exp.role.toLowerCase().includes("docente") || exp.role.toLowerCase().includes("instructor")
      );
    }

    if (selectedExperienceFilter === "diseno") {
      return experienceData.filter(exp => 
        exp.role.toLowerCase().includes("diseñador") || exp.role.toLowerCase().includes("coordinación") || exp.role.toLowerCase().includes("asistente")
      );
    }

    return experienceData;
  };

  // Simulated Submit Form Contact
  const HandleSubmitContact = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setFormSubmitted(true);
      // Save locally as a mock DB record
      const messages = JSON.parse(localStorage.getItem("contact_messages") || "[]");
      messages.push({
        name: contactName,
        email: contactEmail,
        company: contactCompany,
        message: contactMessage,
        date: new Date().toISOString()
      });
      localStorage.setItem("contact_messages", JSON.stringify(messages));
      
      // Reset
      setContactName("");
      setContactEmail("");
      setContactCompany("");
      setContactMessage("");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans antialiased selection:bg-neon selection:text-black print:bg-white print:text-black relative z-10">
      {/* HUD status line for engineering focus */}
      <div className="bg-black text-zinc-500 py-2 px-6 text-[10px] font-mono flex flex-wrap justify-between items-center border-b border-zinc-900 relative z-40 print:hidden select-none">
        <div className="flex items-center space-x-3">
          <span className="flex items-center gap-1.5 text-neon font-black">
            <span className="w-2.5 h-2.5 bg-neon rounded-full animate-pulse inline-block"></span>
            PORTAFOLIO ACTIVO // VERSIÓN INTEGRAL
          </span>
          <span className="text-zinc-800">|</span>
          <span className="hidden sm:inline">UNIVERSIDAD NACIONAL DE COLOMBIA</span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="hidden md:inline">ZONA HORARIA: BOGOTÁ (UTC -5)</span>
          <span className="text-zinc-850 hidden md:inline">|</span>
          <span className="text-black bg-neon px-2.5 py-0.5 rounded-none font-bold uppercase tracking-wider flex items-center gap-1">
            <Command className="w-3 h-3 text-black fill-current" />
            <span>{time || "BOG - CLOCK"}</span>
          </span>
        </div>
      </div>

      {/* Persistent floating navigation bar */}
      <nav className="sticky top-0 bg-black/95 backdrop-blur-md border-b border-zinc-900 z-30 shadow-2xl print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center space-x-3">
              <span className="h-10 w-10 bg-neon text-black font-mono font-black flex items-center justify-center text-lg tracking-wider border border-black shadow-lg">
                CM
              </span>
              <div className="flex flex-col text-left">
                <span className="font-extrabold text-sm text-white tracking-widest uppercase">Camilo Martínez</span>
                <span className="text-[9px] text-neon font-mono tracking-widest uppercase mt-0.5">Arquitecto & BIM Developer</span>
              </div>
            </div>
            
            {/* Nav links */}
            <div className="hidden lg:flex items-center space-x-1">
              {[
                { id: "summary", label: "Perfil" },
                { id: "skills", label: "Destrezas" },
                { id: "projects", label: "Proyectos" },
                { id: "bim-developer-sandbox", label: "Sandbox & CDE" },
                { id: "experience", label: "Experiencia" },
                { id: "education", label: "Educación" },
                { id: "contact", label: "Contacto" }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`px-3 py-2 text-xs font-bold uppercase tracking-widest transition-all duration-150 ${
                    activeSection === item.id 
                      ? "text-neon underline decoration-2 decoration-neon underline-offset-4" 
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>


          </div>
        </div>
      </nav>

      {/* Main hero showcase header with isometric pattern */}
      <header className="relative bg-[#050505] text-white overflow-hidden py-20 md:py-24 border-b border-zinc-900 blueprint-dots-dark">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black pointer-events-none" />
        
        {/* Dynamic Architect wireframe layout back decoration */}
        <div className="absolute top-20 right-10 opacity-10 hidden xl:block select-none pointer-events-none w-96 h-96 border-l border-b border-dashed border-neon">
          <div className="absolute bottom-4 left-4 font-mono text-[9px] text-[#CCFF00] tracking-widest font-bold">
            // SISTEMA INTEGRADO BIM / PLANIFICACIÓN ESPACIAL 3D
          </div>
          <div className="w-full h-full relative blueprint-grid-dark opacity-40">
            <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-neon rotate-12 flex items-center justify-center">
              <span className="text-[8px] font-mono text-neon font-black">LOIN 500</span>
            </div>
            <div className="absolute top-1/2 left-1/3 w-40 h-20 border border-zinc-800 -rotate-12" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
            {/* Visual profile detail */}
            <div className="lg:col-span-8 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 bg-[#CCFF00]/10 border border-[#CCFF00]/30 px-4 py-1.5 rounded-none text-neon text-[10px] font-mono uppercase tracking-widest animate-pulse font-bold">
                <Sparkles className="w-3.5 h-3.5 text-neon" />
                <span>// Metodología BIM & Desarrollo a Medida</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tighter leading-none font-display uppercase text-white">
                {personalData.name}
              </h1>
              <p className="text-base sm:text-lg lg:text-xl font-medium text-zinc-400 leading-relaxed font-sans uppercase">
                {personalData.title} de la {" "}
                <span className="text-neon font-black underline decoration-2 decoration-neon underline-offset-4 font-display">
                  {personalData.university}
                </span>
              </p>

              {/* Quick statistics layout highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                {[
                  { label: "Experiencia", val: "18+ Años", desc: "Diseño & BIM" },
                  { label: "Norma Guía", val: "ISO 19650", desc: "Estándar BIM" },
                  { label: "Gestión de Obra", val: "VDC & 5D", desc: "Lean Construction" },
                  { label: "Tecnologías IA", val: "Agentes RAG", desc: "Desarrollo propio" }
                ].map((stat, i) => (
                  <div key={i} className="bg-zinc-900/40 p-4 rounded-none border border-zinc-800/80 hover:border-neon/30 transition duration-150">
                    <span className="text-[9px] text-[#CCFF00] font-mono uppercase tracking-wider block font-bold">// {stat.label}</span>
                    <span className="text-xl sm:text-2xl font-black text-white block mt-1 hover:text-neon font-display duration-150 transition tracking-tight">{stat.val}</span>
                    <span className="text-[11px] text-zinc-400 block mt-1 font-light leading-snug">{stat.desc}</span>
                  </div>
                ))}
              </div>

              {/* Contact Actions Row */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={() => scrollTo("contact")}
                  className="bg-neon hover:bg-[#b0dc00] text-black font-extrabold uppercase px-6 py-3.5 rounded-none shadow-[4px_4px_0px_0px_rgba(204,255,0,0.3)] hover:translate-x-1 tracking-wider text-xs flex items-center justify-center gap-2 transition duration-200"
                  id="btn-hero-hire"
                >
                  <span>Conectar Profesional</span>
                  <ArrowRight className="w-4 h-4 text-black" />
                </button>
                <button 
                  onClick={() => scrollTo("bim-developer-sandbox")}
                  className="bg-zinc-950 hover:bg-zinc-900 text-white border-2 border-zinc-800 hover:border-neon/50 font-mono text-xs uppercase px-6 py-3 rounded-none transition flex items-center gap-2"
                  id="btn-hero-sandbox-bg-transparent"
                >
                  <Code className="w-4 h-4 text-neon" />
                  <span>Probar BIM Sandbox</span>
                </button>
              </div>
            </div>

            {/* Profile Photo - Integrated seamlessly in the Hero section */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 border-2 border-neon p-2 bg-zinc-950 overflow-hidden shadow-[6px_6px_0px_0px_rgba(204,255,0,0.35)]">
                <img 
                  src="https://i.postimg.cc/tJ85HJ3F/Chat-GPT-Image-12-jun-2026-09-18-00-p-m.png" 
                  alt="Camilo Martínez Guevara" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center filter grayscale contrast-115 hover:grayscale-0 transition-all duration-300"
                />
                <div className="absolute bottom-0 inset-x-0 bg-black/95 border-t border-zinc-900 px-2 py-1 text-center text-[9px] font-mono text-[#CCFF00] tracking-wider uppercase font-extrabold">
                  // ARQ. CAMILO MARTÍNEZ G.
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main container content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">
        
        {/* SECTION 1: Personal Summary (Profile) */}
        <section id="summary" className="scroll-mt-24">
          <div className="bg-zinc-950/40 border border-zinc-900 p-6 sm:p-10 text-left relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8 border-b border-zinc-900 pb-6">
              <div className="flex items-center space-x-3 text-left">
                <span className="p-2.5 bg-neon text-black">
                  <User className="w-5 h-5 text-black" />
                </span>
                <div className="text-left">
                  <h2 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-tight font-display">// Perfil Profesional</h2>
                  <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mt-1">Visión integrada del arquitecto tecnológico</p>
                </div>
              </div>
              
              {/* Profile print labels details */}
              <div className="flex flex-wrap gap-2 text-[10px] font-mono uppercase">
                <span className="bg-zinc-900 text-zinc-300 px-3 py-1 border border-zinc-800">38 Años</span>
                <span className="bg-zinc-900 text-zinc-300 px-3 py-1 border border-zinc-800">Casado</span>
                <span className="bg-zinc-900 text-neon px-3 py-1 border border-zinc-800 flex items-center gap-1 font-bold">
                  <MapPin className="w-3 h-3 text-neon" /> Bogotá, Colombia
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Copy data chips & Quick links */}
              <div className="lg:col-span-4 space-y-4">
                <div className="bg-zinc-950 border border-zinc-900 rounded-none p-5 text-left">
                  <h4 className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono font-bold mb-4">// Información de Dirección</h4>
                  <div className="space-y-4.5 font-mono text-xs text-zinc-300">
                    <div className="flex items-center gap-2 pb-3 border-b border-zinc-900">
                      <Phone className="w-4 h-4 text-neon shrink-0" />
                      <span className="transition truncate hover:text-white block flex-1 font-semibold">{personalData.contact.phone}</span>
                      <button 
                        onClick={() => handleCopy(personalData.contact.phone, "Teléfono")}
                        className="text-zinc-500 hover:text-neon p-1 transition"
                        title="Copiar Celular"
                        id="copy-phone"
                      >
                        {copiedText === "Teléfono" ? <Check className="w-3.5 h-3.5 text-neon" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <div className="flex items-center gap-2 pb-3 border-b border-zinc-900">
                      <Mail className="w-4 h-4 text-neon shrink-0" />
                      <span className="transition truncate hover:text-white block flex-1 font-semibold text-xs">{personalData.contact.email}</span>
                      <button 
                        onClick={() => handleCopy(personalData.contact.email, "Correo")}
                        className="text-zinc-500 hover:text-neon p-1 transition"
                        title="Copiar Correo"
                        id="copy-email"
                      >
                        {copiedText === "Correo" ? <Check className="w-3.5 h-3.5 text-neon" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-neon shrink-0 mt-0.5" />
                      <span className="transition hover:text-white text-xs leading-normal flex-1 font-semibold">{personalData.contact.address}</span>
                      <button 
                        onClick={() => handleCopy(personalData.contact.address, "Dirección")}
                        className="text-zinc-500 hover:text-neon p-1 shrink-0 transition"
                        title="Copiar Dirección"
                        id="copy-address"
                      >
                        {copiedText === "Dirección" ? <Check className="w-3.5 h-3.5 text-neon" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-zinc-900/40 border border-zinc-800 rounded-none p-5 text-left border-l-4 border-l-neon">
                  <h4 className="text-[10px] text-neon uppercase tracking-widest font-mono font-bold mb-2">// Meta de Transformación</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans font-light">
                    "Automatizar procesos manuales y aplicar analítica e IA no reemplaza al experto de la construcción; al contrario, le libera tiempo valioso para diseñar espacios sostenibles y tomar decisiones con pleno control geométrico."
                  </p>
                </div>
              </div>

              {/* Bio block paragraphs */}
              <div className="lg:col-span-8 text-left space-y-5 pr-1">
                {personalData.summary.map((para, i) => (
                  <p key={i} className="text-zinc-300 leading-relaxed text-sm sm:text-base font-sans font-light">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Skills and Interactive Tech Hub with live filters */}
        <section id="skills" className="scroll-mt-24">
          <div className="space-y-6">
            <div className="flex flex-wrap justify-between items-end gap-4 border-b border-zinc-900 pb-5 text-left">
              <div className="text-left">
                <div className="flex items-center space-x-2.5 text-white">
                  <span className="p-2 bg-neon text-black">
                    <Code className="w-5 h-5 text-black" />
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-tight font-display">// Habilidades & Tecnologías</h2>
                </div>
                <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest mt-1">Busque tecnologías o filtre por disciplinas en tiempo real</p>
              </div>

              {/* Live Search and interactive filters */}
              <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
                <div className="relative flex-1 md:w-60 min-w-[200px]">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
                  <input
                    type="text"
                    placeholder="Sondeo rápido de destrezas..."
                    value={skillSearch}
                    onChange={(e) => setSkillSearch(e.target.value)}
                    className="w-full text-xs font-sans pl-10 pr-3.5 py-3 rounded-none border border-zinc-800 bg-zinc-950 text-white placeholder-zinc-500 focus:outline-none focus:border-neon focus:ring-1 focus:ring-neon transition"
                    id="skill-search-input"
                  />
                  {skillSearch && (
                    <button 
                      onClick={() => setSkillSearch("")}
                      className="absolute right-2.5 top-2.5 hover:bg-zinc-800 rounded-none text-neon hover:text-white px-1.5 py-0.5 text-[9px] font-mono tracking-widest font-black uppercase"
                    >
                      Limpiar
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Category tabs */}
            <div className="flex flex-wrap gap-1.5 scrollbar-thin scrollbar-thumb-zinc-800 overflow-x-auto pb-2 select-none justify-start">
              {[
                { id: "all", label: "Todas las áreas" },
                { id: "programas", label: "Programas BIM / CAD" },
                { id: "lenguajes", label: "Idiomas & Código" },
                { id: "powerPlatform", label: "Microsoft Power Platform" },
                { id: "librerias", label: "Librerías & Frameworks" },
                { id: "ia", label: "Ecosistema IA" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveSkillCategory(tab.id)}
                  className={`text-[10px] uppercase tracking-wider px-4 py-2.5 rounded-none border-2 font-bold transition shrink-0 ${
                    activeSkillCategory === tab.id
                      ? "bg-neon border-neon text-black font-black shadow-[2px_2px_0px_0px_rgba(204,255,0,0.2)]"
                      : "bg-[#0b0b0b] border-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Simulated filtered grid results */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getFilteredSkills().length > 0 ? (
                getFilteredSkills().map((cat) => (
                  <motion.div
                    layout
                    key={cat.id}
                    className="bg-zinc-900/60 border border-zinc-800/80 rounded-none p-5 text-left flex flex-col justify-between hover:border-zinc-700 transition duration-150"
                  >
                    <div>
                      <div className="flex justify-between items-center pb-3 mb-4 border-b border-zinc-800 text-left">
                        <h3 className="font-bold text-white text-xs font-mono tracking-widest uppercase flex items-center gap-1.5">
                          <span className="w-1.5 h-3 bg-neon inline-block" />
                          {cat.title}
                        </h3>
                        <span className="text-[9px] uppercase font-mono bg-zinc-800 text-zinc-400 py-0.5 px-2 font-bold border border-zinc-750">
                          {cat.items.length} ítems
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.items.map((skill, index) => {
                          const isMatch = skillSearch && skill.toLowerCase().includes(skillSearch.toLowerCase());
                          return (
                            <span
                              key={index}
                              className={`text-xs px-2.5 py-1.5 border transition font-mono ${
                                isMatch 
                                  ? "bg-neon/15 text-neon border-neon font-black scale-103 shadow-[0_0_10px_rgba(204,255,0,0.1)]" 
                                  : "bg-zinc-950 border-zinc-850 text-zinc-400 hover:text-white hover:bg-zinc-900"
                              }`}
                            >
                              {skill}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                    
                    {/* Visual metadata footer for the category */}
                    <div className="mt-5 pt-3 border-t border-zinc-800/80 flex justify-between items-center text-[9px] font-mono select-none">
                      <span className="text-zinc-500 font-bold uppercase tracking-wider">ESTADO: EXPERTO</span>
                      <span className="text-neon font-extrabold uppercase tracking-widest bg-neon/10 px-1.5 py-0.5 border border-neon/15">100% Soportado</span>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full bg-zinc-950 border-2 border-dashed border-zinc-800 p-12 text-center text-zinc-500">
                  <p className="font-mono text-xs uppercase tracking-widest">No se encontraron destrezas exactas con el criterio "{skillSearch}"</p>
                  <button 
                    onClick={() => { setSkillSearch(""); setActiveSkillCategory("all"); }} 
                    className="mt-4 text-[10px] bg-neon text-black font-black uppercase px-4 py-2 border-none hover:bg-[#b0dc00] transition"
                  >
                    Ver todas las destrezas
                  </button>
                </div>
              )}
            </div>
            
            <div className="bg-zinc-950/40 border border-zinc-800 p-5 flex flex-col md:flex-row gap-5 items-center justify-between text-left border-l-4 border-l-neon">
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold text-neon block">⚡ DUALIDAD DE PERFIL ÚNICO</span>
                <p className="text-xs text-zinc-400 max-w-3xl leading-relaxed">
                  La gran ventaja competitiva de Camilo radica en que **no depende de intermediarios** tecnológicos. Él mismo puede diseñar el proyecto en Revit, modelar las instalaciones, programar el plugin automatizador en C# / Python, extraer las cantidades a Excel con macros personalizadas y coordinar el vaciado de concreto en obra.
                </p>
              </div>
              <div className="shrink-0 flex gap-2 font-mono text-[9px] uppercase tracking-wider">
                <span className="border border-zinc-800 px-2 py-1 bg-zinc-900">AutoCAD, Revit y Navisworks</span>
                <span className="border border-neon/30 px-2 py-1 bg-neon/15 text-neon font-bold">React + TypeScript + C#</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Projects Showcase (Ciudadela Armonía & Arboré) */}
        <section id="projects" className="scroll-mt-24">
          <div className="space-y-6">
            <div className="text-left border-b border-zinc-900 pb-5">
              <div className="flex items-center space-x-2.5 text-white">
                <span className="p-2 bg-neon text-black">
                  <Building2 className="w-5 h-5 text-black" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-tight font-display">// Últimos Proyectos Destacados</h2>
              </div>
              <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest mt-1">
                Sistemas multifamiliares de gran complejidad desarrollados en Bogotá, Colombia
              </p>
            </div>

            {/* Interactive projects layout switch */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Projects List on side */}
              <div className="lg:col-span-4 space-y-3">
                {projectsData.map((project) => {
                  const isSelected = selectedProjectTab === project.id;
                  return (
                    <button
                      key={project.id}
                      onClick={() => setSelectedProjectTab(project.id)}
                      className={`w-full text-left p-4 rounded-none border-2 transition-all duration-200 flex flex-col gap-1.5 ${
                        isSelected 
                          ? "bg-neon border-neon text-black font-bold shadow-lg" 
                          : "bg-zinc-900/60 border-zinc-800 hover:bg-zinc-900 text-zinc-300 hover:text-white"
                      }`}
                      id={`project-tab-${project.id}`}
                    >
                      <span className={`text-[9px] font-mono uppercase tracking-widest font-black px-2 py-0.5 rounded-none self-start ${
                        isSelected ? "bg-black text-neon border border-neon/50" : "bg-zinc-950 text-zinc-500 border border-zinc-850"
                      }`}>
                        {project.type}
                      </span>
                      <span className={`font-black text-base tracking-tight font-display uppercase ${isSelected ? "text-black" : "text-white"}`}>{project.name}</span>
                      <span className={`text-xs ${isSelected ? "text-black/80 font-bold" : "text-zinc-500"} font-mono`}>
                        📍 {project.location.split(",").slice(0, 2).join(",")}
                      </span>
                    </button>
                  );
                })}

                <div className="p-4 bg-zinc-900/20 border border-zinc-800 text-left">
                  <span className="text-[10px] font-mono font-bold text-neon uppercase tracking-widest block mb-1">// Aspecto Técnico</span>
                  <p className="text-xs text-zinc-400 leading-normal">
                    Ambos proyectos emplean el marco normativo de datos estructurados de la **ISO 19650**, garantizando que los archivos conserven un orden unificado reproducible para análisis 4D/5D.
                  </p>
                </div>
              </div>

              {/* Active Project display details */}
              <div className="lg:col-span-8">
                <AnimatePresence mode="wait">
                  {projectsData.map((project) => {
                    if (project.id !== selectedProjectTab) return null;
                    return (
                      <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.25 }}
                        className="bg-zinc-950/45 border border-zinc-900 p-6 sm:p-8 text-left relative overflow-hidden"
                      >
                        {/* Blueprint grid effect in project block */}
                        <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none" />
                        
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4 mb-5">
                          <div className="text-left">
                            <span className="text-[10px] text-neon font-mono font-bold uppercase tracking-widest block">// Proyecto BIM Clave</span>
                            <h3 className="text-2xl font-black text-white tracking-tight mt-1 font-display uppercase italic">{project.name}</h3>
                          </div>
                          <span className="bg-neon/10 text-neon font-mono text-[10px] font-extrabold uppercase px-3 py-1 border border-neon/20">
                            Rol: {project.role}
                          </span>
                        </div>

                        {/* Fast facts metadata */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-6 md:font-mono text-xs">
                          <div className="bg-zinc-900/60 p-3 border border-zinc-800">
                            <span className="text-[9px] text-[#CCFF00] font-mono uppercase block font-bold">// Ubicación</span>
                            <span className="text-xs font-bold text-white block mt-1">{project.location}</span>
                          </div>
                          <div className="bg-zinc-900/60 p-3 border border-zinc-800">
                            <span className="text-[9px] text-[#CCFF00] font-mono uppercase block font-bold">// Tipología</span>
                            <span className="text-xs font-bold text-white block mt-1">{project.type}</span>
                          </div>
                          <div className="bg-zinc-900/60 p-3 border border-zinc-800">
                            <span className="text-[9px] text-[#CCFF00] font-mono uppercase block font-bold">// Estado</span>
                            <span className="text-xs font-black text-[#CCFF00] block mt-1 uppercase tracking-widest">{project.status}</span>
                          </div>
                        </div>

                        <div className="space-y-5">
                          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-sans font-light">
                            {project.description}
                          </p>

                          <div className="pt-4 border-t border-zinc-900">
                            <h4 className="text-[10px] font-mono font-black text-zinc-500 uppercase tracking-widest mb-4">
                              // Logros de Gestión e Innovación:
                            </h4>
                            <div className="space-y-3.5">
                              {project.achievements.map((ach, idx) => (
                                <div key={idx} className="flex items-start gap-3 text-left">
                                  <span className="p-1 bg-neon/10 text-neon border border-neon/20 shrink-0 mt-0.5">
                                    <CheckCircle className="w-3.5 h-3.5" />
                                  </span>
                                  <span className="text-xs sm:text-sm text-zinc-350 leading-relaxed">{ach}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: Live Interactive BIM & Code Simulator Terminal (The central highlight) */}
        <section id="bim-developer-sandbox" className="scroll-mt-24 space-y-16">
          <div className="space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-[9px] font-mono font-black text-black bg-neon px-3 py-1 uppercase tracking-wider select-none">
                🤖 Sandbox & Innovación
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tighter text-white font-display uppercase italic">
                Centro de Desarrollo & Auditoría BIM
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 font-light max-w-lg mx-auto leading-relaxed">
                Interactúe con las dos principales innovaciones tecnológicas desarrolladas a medida por Camilo Martínez para optimizar flujos de diseño y gobernanza.
              </p>
            </div>
            
            {/* Terminal Panel */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-left px-1">
                <span className="text-neon font-black font-mono">// 01 //</span>
                <span className="text-sm font-bold uppercase tracking-wider font-display text-white">Terminal y Motor de Scripts Paramétricos</span>
              </div>
              <BimSimulator />
            </div>

            {/* CDE Simulator Panel */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center space-x-2 text-left px-1">
                <span className="text-neon font-black font-mono">// 02 //</span>
                <span className="text-sm font-bold uppercase tracking-wider font-display text-white">Entorno Común de Datos (CDE) Cloud Automatizado</span>
              </div>
              <CdeSimulator />
            </div>
          </div>
        </section>

        {/* SECTION 5: Experiencia Profesional timeline with expandable records and references */}
        <section id="experience" className="scroll-mt-24">
          <div className="space-y-6">
            <div className="flex flex-wrap justify-between items-end gap-4 border-b border-zinc-900 pb-5">
              <div className="text-left">
                <div className="flex items-center space-x-2.5 text-white">
                  <span className="p-2 bg-neon text-black">
                    <Briefcase className="w-5 h-5 text-black" />
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-tight font-display">// Experiencia Profesional</h2>
                </div>
                <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest mt-1">Línea del tiempo completa con contactos y cargos de obra</p>
              </div>
              
              {/* Timeline interactive quick filters */}
              <div className="flex flex-wrap gap-1.5 text-xs select-none">
                {[
                  { id: "todos", label: "Toda la experiencia" },
                  { id: "liderazgo", label: "Gestión & Dirección" },
                  { id: "docencia", label: "Docencia / Academia" },
                  { id: "diseno", label: "Diseño & Obra" }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedExperienceFilter(item.id)}
                    className={`text-[9px] font-bold uppercase tracking-wider px-3.5 py-2.5 rounded-none border transition ${
                      selectedExperienceFilter === item.id
                        ? "bg-neon border-neon text-black font-extrabold shadow-[2px_2px_0px_0px_rgba(204,255,0,0.2)]"
                        : "bg-zinc-950 border-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-900"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Timeline Layout */}
            <div className="relative border-l-2 border-zinc-800 pl-6 sm:pl-8 space-y-8 text-left max-w-4xl mx-auto py-4">
              {getFilteredExperiences().map((exp, idx) => {
                const isExpanded = expandedExperience === exp.company;
                return (
                  <div key={idx} className="relative group text-left">
                    {/* Glowing blue node anchor indicator */}
                    <span className="absolute -left-[35px] sm:-left-[43px] top-1.5 w-4 h-4 rounded-full border-2 border-neon bg-black hover:bg-neon duration-300 transition" />
                    
                    <div className={`bg-zinc-900/40 border transition-all duration-300 rounded-none overflow-hidden ${
                      isExpanded ? "ring-2 ring-neon border-neon" : "border-zinc-850"
                    }`}>
                      {/* Accordion trigger box */}
                      <button
                        onClick={() => setExpandedExperience(isExpanded ? null : exp.company)}
                        className="w-full p-5 text-left flex justify-between items-start gap-4 hover:bg-zinc-900/30 transition"
                        id={`exp-trigger-${exp.company}`}
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap gap-2 items-center text-[9px] font-mono">
                            <span className="bg-neon text-black font-black uppercase tracking-widest px-2 py-0.5">
                              {exp.period}
                            </span>
                            <span className="text-zinc-500 font-bold uppercase tracking-wider">
                              📍 Bogotá, Col.
                            </span>
                          </div>
                          <h3 className="text-lg font-black text-white tracking-widest uppercase font-display mt-2 leading-none">
                            {exp.role} — <span className="text-neon">{exp.company}</span>
                          </h3>
                        </div>

                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] text-zinc-500 hidden sm:inline font-mono uppercase tracking-wider font-extrabold">
                            {isExpanded ? "Cerrar" : "Detalles"}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-neon" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-zinc-400" />
                          )}
                        </div>
                      </button>

                      {/* Accordion expansion body detail content */}
                      {isExpanded && (
                        <div className="p-5 border-t border-zinc-800 bg-black/40 space-y-4">
                          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-sans font-light">
                            {exp.description}
                          </p>

                          <div className="space-y-2.5">
                            <h4 className="text-[10px] font-mono font-black text-zinc-500 uppercase tracking-widest mb-3">
                              // Logros & Responsabilidades Principales:
                            </h4>
                            <div className="space-y-2.5">
                              {exp.achievements.map((ach, i) => (
                                <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-400 font-sans font-light text-left">
                                  <span className="text-neon font-extrabold font-mono shrink-0">//</span>
                                  <span className="leading-relaxed">{ach}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Contact boss reference if present */}
                          {exp.reference && (
                            <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-none flex flex-wrap justify-between items-center gap-3 mt-4 text-left">
                              <div className="flex items-center space-x-2.5 text-left">
                                <div className="p-1.5 bg-neon/10 text-neon border border-neon/20">
                                  <User className="w-4 h-4 text-neon" />
                                </div>
                                <div className="text-left">
                                  <p className="text-[9px] text-[#CCFF00] font-mono leading-none tracking-widest font-black uppercase">// REFERENCIA DIRECTA</p>
                                  <p className="text-xs font-bold text-white tracking-tight mt-1">{exp.reference.name}</p>
                                </div>
                              </div>
                              <button
                                onClick={() => handleCopy(exp.reference!.phone, exp.reference!.name)}
                                className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-[10px] font-mono font-bold py-1.5 px-3 rounded-none border border-zinc-800 flex items-center gap-1.5 transition uppercase tracking-wider"
                                title="Copiar número de contacto"
                                id={`copy-ref-${exp.company}`}
                              >
                                {copiedText === exp.reference.name ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-neon" />
                                    <span className="text-neon">¡Copiado!</span>
                                  </>
                                ) : (
                                  <>
                                    <PhoneCall className="w-3.5 h-3.5 text-neon" />
                                    <span>{exp.reference.phone}</span>
                                  </>
                                )}
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 6: Educación, Ponencias & Certificaciones */}
        <section id="education" className="scroll-mt-24">
          <div className="space-y-6">
            <div className="text-left border-b border-zinc-900 pb-5">
              <div className="flex items-center space-x-2.5 text-white">
                <span className="p-2 bg-neon text-black">
                  <GraduationCap className="w-5 h-5 text-black" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-tight font-display">// Educación & Difusión Técnica</h2>
              </div>
              <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest mt-1">Estudios de nivel maestría, ponencias en BIM en el sector público/privado</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {educationData.map((edu, index) => {
                const isUnal = edu.institution.includes("Nacional");
                return (
                  <div key={index} className="bg-zinc-900/40 border border-zinc-850 rounded-none p-6 flex flex-col justify-between hover:border-neon/40 transition duration-150 text-left">
                    <div className="space-y-4">
                      <div className="flex justify-between items-start gap-3 text-left">
                        <div className="space-y-1">
                          <span className="text-[9px] font-mono uppercase tracking-widest bg-neon/15 text-neon border border-neon/30 px-2 py-0.5">
                            {edu.period}
                          </span>
                          <h3 className="text-base font-black text-white tracking-widest font-display pt-1.5 leading-snug uppercase">
                            {edu.degree}
                          </h3>
                        </div>

                        {isUnal && (
                          <span className="h-7 w-7 bg-neon/10 text-[#CCFF00] font-mono font-black border border-neon/30 flex items-center justify-center text-[10px] shrink-0" title="Universidad Nacional de Colombia">
                            UN
                          </span>
                        )}
                      </div>

                      <p className="text-sm font-semibold text-zinc-350">
                        📍 {edu.institution}
                      </p>

                      <div className="space-y-2 pt-2">
                        {edu.details.map((detail, dIdx) => (
                          <p key={dIdx} className="text-xs text-zinc-400 leading-relaxed font-sans font-light">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-3 border-t border-zinc-800 flex justify-between items-center text-[9px] font-mono text-zinc-500 select-none">
                      <span>METODOLOGÍA BIM</span>
                      <span className="text-[#CCFF00] font-bold">100% SOPORTADA</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 7: Contact formulation & contract proposal with simulated persistent DB storage */}
        <section id="contact" className="scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-zinc-950 border-2 border-zinc-800 rounded-none overflow-hidden shadow-2xl relative text-slate-100 text-left">
            <div className="absolute inset-0 blueprint-dots opacity-5 pointer-events-none" />
            
            {/* Side Call center specs panel */}
            <div className="lg:col-span-4 bg-black p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-800 text-left">
              <div className="space-y-6">
                <div className="space-y-1.5 text-left">
                  <span className="text-[9px] uppercase bg-neon/15 text-neon font-mono tracking-widest px-2.5 py-1 border border-neon/20 font-black">CONEXIÓN DIRECTA</span>
                  <h3 className="text-xl font-bold tracking-tight text-white uppercase font-display italic pt-2">¿Desea contactar a Camilo?</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans font-light pt-1">
                    Ya sea para coordinar un gran proyecto en Colombia con metodología de punta ISO 19650, solicitar consultoría I+D+I en BIM, capacitar equipos en Macrotec / Mesh, o contratar desarrollo de software para CAD.
                  </p>
                </div>

                <div className="space-y-3.5 font-mono text-xs text-left">
                  <div className="flex items-center gap-2.5 text-zinc-300">
                    <Phone className="w-4 h-4 text-neon shrink-0" />
                    <span>{personalData.contact.phone}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-zinc-300">
                    <Mail className="w-4 h-4 text-neon shrink-0" />
                    <span>{personalData.contact.email}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-zinc-300">
                    <MapPin className="w-4 h-4 text-neon shrink-0 mt-0.5" />
                    <span className="leading-snug">{personalData.contact.address}</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-800 text-left">
                <span className="text-[10px] text-neon font-mono block uppercase tracking-wider font-bold">📅 Disponibilidad General</span>
                <span className="text-xs text-zinc-400 block mt-1 font-sans font-light">Bogotá (Oficinas o Remoto). Viajes a obra programados nacionales y del exterior.</span>
              </div>
            </div>

            {/* Form Input fields */}
            <div className="lg:col-span-8 p-6 sm:p-10 text-left bg-zinc-950/40">
              <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-wide italic font-display">// Formulario de Propuesta</h3>
              <p className="text-xs text-zinc-400 mb-6 leading-relaxed font-sans font-light">
                Rellene los datos de contacto y redacte su requerimiento de servicios. Su mensaje será enrutado a la consola local y guardado de manera persistente.
              </p>

              {formSubmitted ? (
                <div className="bg-zinc-900/40 border-2 border-neon/30 rounded-none p-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-neon/10 text-neon flex items-center justify-center mx-auto border border-neon/30 animate-pulse">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-white uppercase tracking-wider">¡Propuesta Sincronizada!</h4>
                    <p className="text-xs text-zinc-400 leading-relaxed font-sans font-light">Muchísimas gracias. Su mensaje se ha guardado en nuestro registro persistente de manera exitosa. Camilo Martínez le dará respuesta a la brevedad.</p>
                  </div>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="text-xs font-mono text-neon hover:text-white underline font-semibold transition uppercase tracking-widest block mx-auto mt-2"
                    id="btn-send-another"
                  >
                    Enviar otra sugerencia / propuesta →
                  </button>
                </div>
              ) : (
                <form onSubmit={HandleSubmitContact} className="space-y-4 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block font-bold">Nombre Completo: *</label>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Ej: Ing. Alejandro Restrepo"
                        className="w-full bg-black border border-zinc-800 hover:border-zinc-700 focus:outline-none focus:border-neon rounded-none p-3.5 text-sm font-sans placeholder-zinc-700 font-medium transition"
                        id="contact-name-input"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block font-bold">Correo Electrónico: *</label>
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="coordinacion@constructora.com"
                        className="w-full bg-black border border-zinc-800 hover:border-zinc-700 focus:outline-none focus:border-neon rounded-none p-3.5 text-sm font-sans placeholder-zinc-700 font-medium transition"
                        id="contact-email-input"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block font-bold">Empresa / Proyecto (Opcional):</label>
                    <input
                      type="text"
                      value={contactCompany}
                      onChange={(e) => setContactCompany(e.target.value)}
                      placeholder="Constructora, Empresa de Ingeniería, Universidad..."
                      className="w-full bg-black border border-zinc-800 hover:border-zinc-700 focus:outline-none focus:border-neon rounded-none p-3.5 text-sm font-sans placeholder-zinc-700 font-medium transition"
                      id="contact-company-input"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block font-bold">Mensaje / Propuesta de Proyecto: *</label>
                    <textarea
                      required
                      rows={4}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Escriba aquí los detalles de su necesidad, alcance de la consultoría, requerimiento de desarrollo o propuesta docente..."
                      className="w-full bg-black border border-zinc-800 hover:border-zinc-700 focus:outline-none focus:border-neon rounded-none p-3.5 text-sm font-sans placeholder-zinc-700 font-medium transition"
                      id="contact-message-input"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-neon hover:bg-[#b0dc00] disabled:bg-zinc-800 text-black font-extrabold uppercase py-4 px-6 rounded-none shadow-[4px_4px_0px_0px_rgba(204,255,0,0.3)] hover:translate-x-0.5 transition flex items-center justify-center gap-2 text-xs tracking-widest"
                    id="btn-submit-contact"
                  >
                    {submitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin text-black" />
                        <span>Sincronizando propuesta...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-black fill-current" />
                        <span>Enviar Propuesta / Contacto Directo</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Structured elegant Print layout optimized for PDF generation */}
      <div id="printable-cv-area" className="hidden print:block w-full max-w-4xl mx-auto p-8 space-y-6 text-left selection:bg-transparent text-black bg-white">
        <div className="flex justify-between items-start border-b-2 border-black pb-4 text-black">
          <div className="flex items-center gap-4">
            <img 
              src="https://i.postimg.cc/tJ85HJ3F/Chat-GPT-Image-12-jun-2026-09-18-00-p-m.png" 
              alt="Camilo Martínez Guevara" 
              referrerPolicy="no-referrer"
              className="w-20 h-20 object-cover object-center border border-black shrink-0"
            />
            <div>
              <h1 className="text-3xl font-bold">{personalData.name}</h1>
              <p className="text-lg font-semibold text-zinc-800">{personalData.title}</p>
              <p className="text-sm font-medium text-zinc-700">{personalData.university}</p>
            </div>
          </div>
          <div className="text-right font-mono text-xs text-zinc-700 space-y-1">
            <p>📧 {personalData.contact.email}</p>
            <p>📞 {personalData.contact.phone}</p>
            <p>📍 {personalData.contact.address}</p>
          </div>
        </div>

        <div className="space-y-1 text-black">
          <h2 className="text-lg font-bold uppercase tracking-wider border-b border-zinc-400 pb-1">Perfil Profesional</h2>
          {personalData.summary.map((para, i) => (
            <p key={i} className="text-xs text-zinc-800 leading-relaxed font-sans mt-2">
              {para}
            </p>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6 mt-4 text-black">
          <div>
            <h2 className="text-lg font-bold uppercase tracking-wider border-b border-zinc-400 pb-1">Programas BIM & CAD</h2>
            <div className="flex flex-wrap gap-1 mt-2 text-[10px] text-zinc-900">
              {skillsData.programas.map((s, i) => (
                <span key={i} className="border border-zinc-400 px-1.5 py-0.5 rounded mr-1 mb-1 font-mono inline-block bg-zinc-50">{s}</span>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-lg font-bold uppercase tracking-wider border-b border-zinc-400 pb-1">Idiomas & Programación</h2>
            <div className="flex flex-wrap gap-1 mt-2 text-[10px] text-zinc-900">
              {skillsData.lenguajes.concat(skillsData.powerPlatform).map((s, i) => (
                <span key={i} className="border border-zinc-400 px-1.5 py-0.5 rounded mr-1 mb-1 font-mono inline-block bg-zinc-50">{s}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4 mt-4 text-black">
          <h2 className="text-lg font-bold uppercase tracking-wider border-b border-zinc-400 pb-1">Experiencia Profesional Clave</h2>
          {experienceData.slice(0, 5).map((exp, idx) => (
            <div key={idx} className="text-xs text-zinc-800 font-sans">
              <div className="flex justify-between font-bold text-black border-b border-dashed border-zinc-300 pb-0.5 mb-1">
                <span>{exp.role} — {exp.company}</span>
                <span className="font-mono text-[11px]">{exp.period}</span>
              </div>
              <p className="italic leading-normal text-zinc-700 mb-1">{exp.description}</p>
              <div className="pl-4 space-y-0.5 text-zinc-700">
                {exp.achievements.map((ach, ai) => (
                  <p key={ai}>• {ach}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-3 mt-4 text-black">
          <h2 className="text-lg font-bold uppercase tracking-wider border-b border-zinc-400 pb-1">Educación</h2>
          {educationData.map((edu, idx) => (
            <div key={idx} className="text-xs text-zinc-800">
              <div className="flex justify-between font-bold text-black">
                <span>{edu.degree} — {edu.institution}</span>
                <span className="font-mono">{edu.period}</span>
              </div>
              <p className="text-zinc-650 text-[11px] font-sans mt-0.5">{edu.details[0]}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Styled human centered Footer */}
      <footer className="bg-black text-zinc-550 border-t-2 border-zinc-900 py-16 px-6 select-none print:hidden text-left">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center space-x-3 text-left">
            <span className="h-10 w-10 bg-[#0d0d0d] border border-zinc-850 text-neon font-black font-mono flex items-center justify-center tracking-wider text-base shadow-inner">
              CM
            </span>
            <div className="flex flex-col text-left">
              <span className="text-sm font-black text-white tracking-widest uppercase">Camilo Martínez Guevara</span>
              <span className="text-[10px] text-zinc-550 font-mono tracking-widest uppercase mt-0.5">// Arquitecto & BIM Developer</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 font-mono text-[10px] uppercase font-black tracking-widest">
            <span className="transition hover:text-white cursor-pointer" onClick={() => scrollTo("summary")}>Perfil</span>
            <span className="transition hover:text-white cursor-pointer" onClick={() => scrollTo("skills")}>Destrezas</span>
            <span className="transition hover:text-white cursor-pointer" onClick={() => scrollTo("projects")}>Proyectos</span>
            <span className="transition hover:text-white cursor-pointer" onClick={() => scrollTo("bim-developer-sandbox")}>Sandbox</span>
            <span className="transition hover:text-white cursor-pointer" onClick={() => scrollTo("experience")}>Experiencia</span>
            <span className="transition hover:text-white cursor-pointer" onClick={() => scrollTo("contact")}>Contacto</span>
          </div>

          <p className="text-[11px] font-mono text-zinc-600 text-center md:text-right leading-relaxed font-light">
            © {new Date().getFullYear()} Camilo Martínez. Diseñado e implementado con código modular React + Tailwind CSS.<br />
            Universidad Nacional de Colombia. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
