
import React from 'react';
import { ResumeLayout } from '../types';
import { LAYOUTS } from '../constants';
import { Layout, Check, Sparkles } from 'lucide-react';
import LayoutThumbnail from './LayoutThumbnail';

interface TemplateSelectorProps {
  currentTemplate: ResumeLayout;
  onSelect: (template: ResumeLayout) => void;
  primaryColor: string;
}

const TemplateSelector: React.FC<TemplateSelectorProps> = ({ currentTemplate, onSelect, primaryColor }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-slate-100 rounded-lg">
            <Layout className="w-5 h-5 text-indigo-600" />
          </div>
          <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Layout Styles</h3>
        </div>
        <Sparkles className="w-4 h-4 text-amber-400" />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {LAYOUTS.slice(0, 4).map((t) => (
          <button
            key={t.id}
            onClick={() => onSelect(t.id as ResumeLayout)}
            className={`flex flex-col gap-2 group relative text-left`}
          >
            <div className="relative">
               <LayoutThumbnail type={t.id} active={currentTemplate === t.id} color={primaryColor} />
               {currentTemplate === t.id && (
                 <div className="absolute inset-0 bg-indigo-600/5 rounded-lg border-2 border-indigo-600 pointer-events-none" />
               )}
            </div>
            <div className="flex items-center justify-between px-1">
              <span className={`text-[10px] font-black uppercase tracking-tight transition-colors ${currentTemplate === t.id ? 'text-indigo-600' : 'text-slate-500'}`}>
                {t.name.split(' ')[0]}
              </span>
              {currentTemplate === t.id && <Check className="w-3 h-3 text-indigo-600" />}
            </div>
          </button>
        ))}
      </div>
      
      <button 
        onClick={() => document.querySelector<HTMLButtonElement>('[title="Change Theme"]')?.click()}
        className="w-full mt-6 py-2.5 bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-slate-100 transition-colors border border-slate-200"
      >
        Browse All Layouts
      </button>
    </div>
  );
};

export default TemplateSelector;
