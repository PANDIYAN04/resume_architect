
import React from 'react';
import { LAYOUTS, COLOR_PRESETS, FONT_PRESETS } from '../constants';
import { ResumeConfig } from '../types';
import { X, CheckCircle2, Palette, Type, Layout, MousePointer2 } from 'lucide-react';
import LayoutThumbnail from './LayoutThumbnail';

interface TemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: ResumeConfig;
  onConfigChange: (config: ResumeConfig) => void;
}

const TemplateModal: React.FC<TemplateModalProps> = ({ isOpen, onClose, config, onConfigChange }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 no-print">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white w-full max-w-6xl max-h-[95vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter">DESIGN STUDIO</h2>
            <p className="text-slate-500 text-sm font-medium">Create your unique professional identity in seconds.</p>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-slate-200 rounded-full transition-all">
            <X className="w-6 h-6 text-slate-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-12 custom-scroll">
          {/* Layout Selection */}
          <section>
            <div className="flex items-center justify-between mb-6">
               <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-100">
                    <Layout className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-black text-slate-800 uppercase tracking-widest">Premium Layouts</h3>
               </div>
               <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full uppercase tracking-widest">ATS Optimized</span>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {LAYOUTS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => onConfigChange({ ...config, layout: l.id as any })}
                  className={`flex flex-col gap-3 group text-left outline-none`}
                >
                  <LayoutThumbnail type={l.id} active={config.layout === l.id} color={config.primaryColor} />
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-xs font-black uppercase tracking-tight transition-colors ${config.layout === l.id ? 'text-indigo-600' : 'text-slate-700'}`}>
                        {l.name}
                      </span>
                      {config.layout === l.id && <CheckCircle2 className="w-4 h-4 text-indigo-600 fill-indigo-50" />}
                    </div>
                    <p className="text-[10px] text-slate-400 font-medium leading-tight group-hover:text-slate-500 transition-colors">
                      {l.description.split('.')[0]}.
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8 border-t border-slate-100">
            {/* Color Palette */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-rose-500 rounded-lg shadow-lg shadow-rose-100">
                  <Palette className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-black text-slate-800 uppercase tracking-widest">Brand Accents</h3>
              </div>
              <div className="flex flex-wrap gap-4">
                {COLOR_PRESETS.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => onConfigChange({ ...config, primaryColor: color.value })}
                    className={`w-10 h-10 rounded-xl border-4 transition-all hover:scale-110 flex items-center justify-center relative ${
                      config.primaryColor === color.value ? 'border-white ring-4 ring-indigo-500/20 shadow-xl' : 'border-transparent opacity-80 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  >
                    {config.primaryColor === color.value && <div className="w-2 h-2 rounded-full bg-white animate-ping" />}
                  </button>
                ))}
                <div className="relative">
                  <input 
                    type="color" 
                    value={config.primaryColor}
                    onChange={(e) => onConfigChange({ ...config, primaryColor: e.target.value })}
                    className="w-10 h-10 p-0 border-none bg-transparent cursor-pointer rounded-xl"
                  />
                </div>
              </div>
            </section>

            {/* Font Selection */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-slate-800 rounded-lg shadow-lg shadow-slate-100">
                  <Type className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-black text-slate-800 uppercase tracking-widest">Typography</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {FONT_PRESETS.map((font) => (
                  <button
                    key={font.value}
                    onClick={() => onConfigChange({ ...config, fontFamily: font.value as any })}
                    className={`p-4 rounded-2xl border-2 transition-all text-center relative ${
                      config.fontFamily === font.value 
                      ? 'border-indigo-600 bg-indigo-50/50 text-indigo-700 shadow-md' 
                      : 'border-slate-100 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                    style={{ fontFamily: font.value }}
                  >
                    <span className="text-xl block font-bold mb-1">Aa</span>
                    <span className="text-[10px] font-black uppercase tracking-tighter opacity-70">{font.name.split(' ')[0]}</span>
                    {config.fontFamily === font.value && <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-indigo-600" />}
                  </button>
                ))}
              </div>
            </section>
          </div>
        </div>

        <div className="p-8 bg-slate-900 flex items-center justify-between">
          <div className="hidden sm:flex items-center gap-3 text-slate-400">
             <MousePointer2 className="w-4 h-4" />
             <span className="text-xs font-bold uppercase tracking-widest">Live Updates Enabled</span>
          </div>
          <button 
            onClick={onClose}
            className="w-full sm:w-auto px-12 py-4 bg-indigo-500 text-white font-black rounded-2xl hover:bg-indigo-400 transition-all shadow-xl shadow-indigo-500/20 active:scale-95 uppercase tracking-widest text-sm"
          >
            Apply My Design
          </button>
        </div>
      </div>
    </div>
  );
};

export default TemplateModal;
