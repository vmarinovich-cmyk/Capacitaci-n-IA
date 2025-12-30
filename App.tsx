
import React, { useState, useEffect } from 'react';
import { TRAINING_PLAN } from './constants';
import { SlideData } from './types';
import SlideRenderer from './components/SlideRenderer';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: SlideData[] = [
    {
      id: 0,
      title: "Capacitaciones en el Hacer",
      subtitle: "Enero - Marzo 26",
      icon: "fa-bolt-lightning",
      content: (
        <div className="flex flex-col items-center justify-center space-y-8">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-[2.5rem] bg-slate-900/80 border border-white/10 flex items-center justify-center shadow-2xl backdrop-blur-sm">
            <i className="fas fa-bolt-lightning text-6xl md:text-7xl text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]"></i>
          </div>
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
              Capacitaciones <br />
              en el Hacer
            </h1>
            <p className="text-slate-400 text-lg md:text-xl font-bold tracking-[0.3em] uppercase pt-4">
              ENERO – MARZO 26
            </p>
          </div>
        </div>
      )
    },
    {
      id: 1,
      title: "Objetivo",
      subtitle: "Nuestra Visión",
      icon: "fa-crosshairs",
      content: (
        <div className="space-y-10">
          <div className="relative">
            <i className="fas fa-quote-left absolute -top-8 -left-8 text-6xl text-white/5"></i>
            <p className="text-2xl md:text-3xl font-bold text-white leading-relaxed z-10 relative">
              "{TRAINING_PLAN.objective}"
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="p-6 bg-white/5 rounded-[2rem] border border-white/10">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center mb-4 border border-cyan-500/30">
                <i className="fas fa-microchip text-cyan-400"></i>
              </div>
              <h4 className="font-bold text-white text-xl mb-2">Eficiencia Radical</h4>
              <p className="text-slate-400 text-sm leading-relaxed">Automatización de flujos de trabajo críticos para liberar potencial creativo.</p>
            </div>
            <div className="p-6 bg-white/5 rounded-[2rem] border border-white/10">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-4 border border-purple-500/30">
                <i className="fas fa-wand-magic-sparkles text-purple-400"></i>
              </div>
              <h4 className="font-bold text-white text-xl mb-2">Cultura de Innovación</h4>
              <p className="text-slate-400 text-sm leading-relaxed">Integrar herramientas generativas como socios en la toma de decisiones.</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: "Metodología",
      subtitle: "Plan de Acción",
      icon: "fa-layer-group",
      content: (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 flex items-center gap-6 p-6 bg-cyan-500/5 rounded-[2rem] border border-cyan-500/20">
              <div className="w-14 h-14 bg-cyan-500 text-black rounded-2xl flex items-center justify-center flex-shrink-0">
                <i className="fas fa-location-dot text-xl"></i>
              </div>
              <div>
                <p className="text-cyan-400 font-bold uppercase tracking-widest text-xs mb-1">Ubicación</p>
                <p className="text-lg font-bold text-white">{TRAINING_PLAN.methodology}</p>
              </div>
            </div>
            <div className="flex-1 flex items-center gap-6 p-6 bg-purple-500/5 rounded-[2rem] border border-purple-500/20">
              <div className="w-14 h-14 bg-purple-500 text-black rounded-2xl flex items-center justify-center flex-shrink-0">
                <i className="fas fa-user-tie text-xl"></i>
              </div>
              <div>
                <p className="text-purple-400 font-bold uppercase tracking-widest text-xs mb-1">Capacitador</p>
                <p className="text-lg font-bold text-white">{TRAINING_PLAN.trainer}</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4">
            <div className="p-6 bg-white/5 border border-white/10 rounded-[2rem]">
              <h4 className="font-bold text-white text-xl mb-1">{TRAINING_PLAN.sessions.technical}</h4>
              <p className="text-slate-400 leading-relaxed text-sm mb-4">Deep dive técnico en LLMs y prompts.</p>
              <div className="inline-flex items-center gap-4 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-xl">
                <span className="text-cyan-400 text-[10px] font-black uppercase tracking-widest">Capacidad</span>
                <span className="text-white text-xs font-bold">30 personas</span>
              </div>
            </div>
            <div className="p-6 bg-white/5 border border-white/10 rounded-[2rem]">
              <h4 className="font-bold text-white text-xl mb-1">{TRAINING_PLAN.sessions.practical}</h4>
              <p className="text-slate-400 leading-relaxed text-sm mb-4">Workshop interactivo resolviendo un caso real.</p>
              <div className="flex flex-wrap gap-2">
                {['Básico', 'Intermedio', 'Avanzado'].map(n => (
                  <div key={n} className="px-3 py-2 bg-purple-500/10 border border-purple-500/20 rounded-xl">
                    <span className="text-white text-[10px] font-bold uppercase tracking-tighter">{n}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: "Próximos Pasos",
      subtitle: "Onboarding",
      icon: "fa-calendar-check",
      content: (
        <div className="space-y-6 overflow-y-auto max-h-[500px] pr-4 custom-scrollbar">
          <div className="space-y-10">
            {/* 1 - Diagnóstico */}
            <div className="flex gap-8 group">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center text-black font-bold z-10">1</div>
                <div className="w-0.5 h-full bg-white/10 -mt-1"></div>
              </div>
              <div className="pb-4">
                <h4 className="font-bold text-white text-xl mb-1">Diagnóstico Inicial</h4>
                <p className="text-slate-400 mb-4 text-sm leading-relaxed">
                  Completa el formulario de nivelación. <span className="text-cyan-400 font-black">Es obligatorio para participar.</span>
                </p>
                <a href={TRAINING_PLAN.steps.form} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-6 py-3 bg-white text-black rounded-xl font-bold text-xs hover:bg-cyan-400 hover:text-white transition-all">
                  FORMULARIO <i className="fas fa-external-link-alt text-[10px]"></i>
                </a>
              </div>
            </div>
            {/* 2 - Validación */}
            <div className="flex gap-8 group">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center text-black font-bold z-10">2</div>
                <div className="w-0.5 h-full bg-white/10 -mt-1"></div>
              </div>
              <div className="pb-4">
                <h4 className="font-bold text-white text-xl mb-1">Validación de Proyectos</h4>
                <p className="text-slate-400 text-sm mb-3">Definición de casos de uso reales a trabajar.</p>
                <span className="text-[11px] font-black uppercase text-purple-400 bg-purple-500/10 px-3 py-1 rounded-lg border border-purple-500/20">
                  Responsable: Líderes
                </span>
              </div>
            </div>
            {/* 3 - Agenda */}
            <div className="flex gap-8 group">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white font-bold z-10">3</div>
              </div>
              <div>
                <h4 className="font-bold text-white text-xl mb-1">Agenda de Sesiones</h4>
                <p className="text-slate-400 text-sm">Recibirás la cita en tu calendario según tu nivelación asignada.</p>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  const nextSlide = () => setCurrentSlide(prev => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <nav className="p-8 flex justify-between items-center z-50">
        <div className="text-white font-extrabold tracking-tighter text-lg">FYO <span className="text-slate-500 font-medium ml-2 text-sm">TRAINING</span></div>
        <div className="flex gap-3">
          {slides.map((_, idx) => (
            <button key={idx} onClick={() => setCurrentSlide(idx)} className={`h-1.5 rounded-full transition-all duration-500 ${idx === currentSlide ? 'w-12 bg-cyan-400' : 'w-4 bg-white/10'}`} />
          ))}
        </div>
      </nav>
      <main className="flex-1 relative">
        {slides.map((slide, idx) => (
          <SlideRenderer key={slide.id} slide={slide} isActive={idx === currentSlide} />
        ))}
      </main>
      <footer className="p-10 flex justify-between items-center z-50">
        <div className="text-slate-500 text-xs font-bold tracking-[0.2em] uppercase">Step <span className="text-white">{String(currentSlide + 1).padStart(2, '0')}</span></div>
        <div className="flex gap-4">
          <button onClick={prevSlide} className="w-14 h-14 rounded-2xl flex items-center justify-center text-white/40 hover:bg-white/10 transition-all border border-white/5"><i className="fas fa-chevron-left"></i></button>
          <button onClick={nextSlide} className="px-8 h-14 rounded-2xl bg-white text-black font-bold flex items-center gap-3 hover:bg-cyan-400 hover:text-white transition-all shadow-xl">
            <span>{currentSlide === slides.length - 1 ? 'INICIO' : 'SIGUIENTE'}</span>
            <i className="fas fa-arrow-right text-xs"></i>
          </button>
        </div>
      </footer>
      
      {/* Added AIAssistant component */}
      <AIAssistant />
    </div>
  );
};

export default App;
