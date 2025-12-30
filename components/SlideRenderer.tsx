
import React from 'react';
import { SlideData } from '../types';

interface SlideRendererProps {
  slide: SlideData;
  isActive: boolean;
}

const SlideRenderer: React.FC<SlideRendererProps> = ({ slide, isActive }) => {
  const isCover = slide.id === 0;

  return (
    <div 
      className={`absolute inset-0 flex flex-col items-center justify-center p-6 md:p-12 slide-transition ${
        isActive ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95 pointer-events-none'
      }`}
    >
      <div className={`max-w-5xl w-full glass-card rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row h-full md:h-auto ${isCover ? 'min-h-[600px] justify-center' : 'min-h-[550px]'}`}>
        
        {/* Left Side: Only show if NOT the cover */}
        {!isCover && (
          <div className="w-full md:w-2/5 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 p-12 flex flex-col justify-center items-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]"></div>
            
            <div className="relative z-10 text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-white/5 border border-white/10 mb-8 shadow-2xl group-hover:scale-110 transition-transform duration-500">
                <i className={`fas ${slide.icon || 'fa-brain'} text-5xl text-cyan-400`}></i>
              </div>
              <h3 className="text-3xl font-extrabold mb-4 tracking-tight">{slide.title}</h3>
              {slide.subtitle && (
                <p className="text-slate-400 font-medium text-lg uppercase tracking-widest text-sm">
                  {slide.subtitle}
                </p>
              )}
            </div>
            
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-cyan-500/20 rounded-full blur-[80px]"></div>
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px]"></div>
          </div>
        )}
        
        {/* Main Content Area: Centered for cover, standard for others */}
        <div className={`${isCover ? 'w-full text-center' : 'w-full md:w-3/5'} p-8 md:p-16 flex flex-col justify-center bg-white/[0.01]`}>
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            {slide.content}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SlideRenderer;
