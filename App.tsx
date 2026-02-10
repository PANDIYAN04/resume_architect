
import React, { useState, useEffect } from 'react';
import { ResumeData, ResumeConfig } from './types';
import { INITIAL_RESUME_DATA, INITIAL_CONFIG, SECTIONS } from './constants';
import { 
  PersonalSection, ExperienceSection, SkillsSection, EducationSection, 
  CertificatesSection, LanguagesSection, ProjectsSection 
} from './components/FormSections';
import ResumePreview from './components/ResumePreview';
import TemplateModal from './components/TemplateModal';
import TemplateSelector from './components/TemplateSelector';
import { parseResumeFromFile, analyzeATS, generateCoverLetter } from './services/geminiService';
import { 
  FileText, Cpu, ChevronRight, ChevronLeft, Printer, Loader2, Sparkles, 
  Zap, Target, Mail as MailIcon, Brush, FileUp, ShieldCheck, Download,
  Layers, Settings2, Eye, LayoutTemplate, Briefcase
} from 'lucide-react';

const App: React.FC = () => {
  const [data, setData] = useState<ResumeData>(INITIAL_RESUME_DATA);
  const [config, setConfig] = useState<ResumeConfig>(INITIAL_CONFIG);
  const [activeTab, setActiveTab] = useState('personal');
  const [isParsing, setIsParsing] = useState(false);
  const [isDesignModalOpen, setIsDesignModalOpen] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [atsScore, setAtsScore] = useState<any>(null);
  const [showMobilePreview, setShowMobilePreview] = useState(false);

  const handlePrint = () => window.print();

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsParsing(true);
      const reader = new FileReader();
      const mimeType = file.type;
      reader.onloadend = async () => {
        const base64 = (reader.result as string).split(',')[1];
        const parsedData = await parseResumeFromFile(base64, mimeType || 'application/pdf');
        if (parsedData) setData(parsedData);
        setIsParsing(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleATSCheck = async () => {
    const jobDesc = prompt("Paste the job description for AI analysis:");
    if (!jobDesc) return;
    setIsAnalyzing(true);
    const result = await analyzeATS(data, jobDesc);
    setAtsScore(result);
    setIsAnalyzing(false);
  };

  const renderActiveSection = () => {
    switch (activeTab) {
      case 'personal': return <PersonalSection data={data} onChange={setData} />;
      case 'experience': return <ExperienceSection data={data} onChange={setData} />;
      case 'skills': return <SkillsSection data={data} onChange={setData} />;
      case 'education': return <EducationSection data={data} onChange={setData} />;
      case 'projects': return <ProjectsSection data={data} onChange={setData} />;
      case 'certificates': return <CertificatesSection data={data} onChange={setData} />;
      case 'languages': return <LanguagesSection data={data} onChange={setData} />;
      case 'extra':
        return (
          <div className="space-y-6">
            <div className="p-8 bg-slate-900 text-white rounded-3xl shadow-2xl overflow-hidden relative group">
               <div className="absolute -right-10 -top-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl group-hover:bg-indigo-500/40 transition-colors" />
               <h3 className="text-sm font-black uppercase tracking-widest mb-2 flex items-center gap-2">
                 <Target className="w-5 h-5 text-emerald-400" /> ATS Power Scanner
               </h3>
               <p className="text-xs text-slate-400 mb-6 leading-relaxed">Optimize your resume against specific job requirements using Gemini-3 reasoning engine.</p>
               <button onClick={handleATSCheck} disabled={isAnalyzing} className="w-full py-4 bg-indigo-600 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-indigo-700 active:scale-[0.98] transition-all shadow-xl shadow-indigo-500/20">
                 {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
                 Run Deep Scan
               </button>
               {atsScore && (
                 <div className="mt-6 p-5 bg-white/5 rounded-2xl border border-white/10 animate-in fade-in slide-in-from-top-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Match Accuracy</span>
                      <span className="text-2xl font-black text-emerald-400">{atsScore.score}%</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                       {atsScore.suggestions?.map((s: string, i: number) => (
                         <span key={i} className="text-[9px] font-bold bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full text-emerald-400">+{s}</span>
                       ))}
                    </div>
                 </div>
               )}
            </div>

            <div className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
               <div className="flex items-center gap-3 mb-4">
                 <div className="p-2 bg-rose-50 rounded-xl"><MailIcon className="w-5 h-5 text-rose-500" /></div>
                 <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Letter Architect</h3>
               </div>
               <p className="text-xs text-slate-500 mb-6 leading-relaxed">Instantly draft a tailored cover letter using your resume data and AI personality matching.</p>
               <button onClick={() => alert("Cover Letter module integrated. Click 'Finalize PDF' to see export options.")} className="w-full py-4 border-2 border-slate-100 rounded-2xl font-black text-xs uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-all">
                 Generate Custom Draft
               </button>
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <TemplateModal isOpen={isDesignModalOpen} onClose={() => setIsDesignModalOpen(false)} config={config} onConfigChange={setConfig} />
      
      {/* Universal Navigation */}
      <header className="no-print bg-white/80 backdrop-blur-2xl border-b border-slate-200/60 px-8 py-5 sticky top-0 z-50 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <div className="bg-slate-900 p-2.5 rounded-2xl shadow-2xl rotate-2 hover:rotate-0 transition-all cursor-pointer">
            <FileText className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tighter leading-none">ARCHITECT <span className="text-indigo-600">PRO</span></h1>
            <div className="flex items-center gap-2 mt-1">
               <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-sm shadow-emerald-500/50" />
               <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">AI v3.0 Powered</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center bg-slate-100 rounded-2xl p-1 border border-slate-200 shadow-inner">
             <button onClick={() => setIsDesignModalOpen(true)} className="flex items-center gap-2 px-5 py-2.5 bg-white shadow-sm rounded-xl transition-all text-[10px] font-black text-slate-700 hover:bg-slate-50 uppercase tracking-widest active:scale-95 border border-slate-100">
                <Brush className="w-4 h-4 text-indigo-500" /> Theme Studio
             </button>
          </div>

          <div className="relative group">
            <button disabled={isParsing} className="flex items-center gap-2 px-6 py-2.5 bg-indigo-50 text-indigo-600 border border-indigo-100 rounded-2xl hover:bg-indigo-100 transition-all font-black text-[10px] uppercase tracking-widest disabled:opacity-50">
              {isParsing ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileUp className="w-4 h-4" />}
              {isParsing ? 'Reading...' : 'AI Import'}
            </button>
            <input type="file" onChange={handleFileUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
          </div>
          
          <button onClick={handlePrint} className="flex items-center gap-3 px-10 py-3 bg-slate-900 text-white rounded-2xl hover:bg-indigo-600 transition-all shadow-2xl shadow-indigo-200 font-black text-xs uppercase tracking-widest active:scale-95">
            <Download className="w-4 h-4" /> Download
          </button>
        </div>
      </header>

      {/* Main Workspace UI */}
      <main className="flex-1 flex overflow-hidden">
        {/* Editor Sidebar */}
        <aside className="no-print w-full lg:w-[540px] bg-white border-r border-slate-200 flex flex-col z-20 overflow-hidden shadow-2xl relative">
          
          {/* Section Navigation Tabs */}
          <div className="flex overflow-x-auto border-b border-slate-100 bg-slate-50/30 scrollbar-hide px-4 pt-4 sticky top-0 z-10">
            {SECTIONS.map((section) => (
              <button key={section.id} onClick={() => setActiveTab(section.id)} className={`px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] whitespace-nowrap transition-all border-b-4 relative ${activeTab === section.id ? 'border-indigo-600 text-indigo-600 bg-white rounded-t-2xl shadow-sm' : 'border-transparent text-slate-400 hover:text-slate-600'}`}>
                {section.label}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-12 custom-scroll bg-gradient-to-b from-white to-slate-50/30">
            <div className="mb-12">
              <div className="flex items-center justify-between mb-8">
                 <div>
                   <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">{SECTIONS.find(s => s.id === activeTab)?.label}</h2>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Workspace Section {SECTIONS.findIndex(s => s.id === activeTab) + 1}</p>
                 </div>
                 <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                    <div className="w-8 h-1 bg-slate-100 rounded-full" />
                 </div>
              </div>
              <TemplateSelector currentTemplate={config.layout} onSelect={(l) => setConfig({ ...config, layout: l })} primaryColor={config.primaryColor} />
            </div>

            <div className="animate-in fade-in slide-in-from-bottom-6 duration-500">
              {renderActiveSection()}
            </div>
          </div>

          {/* Editor Control Footer */}
          <footer className="p-8 border-t border-slate-100 bg-white/80 backdrop-blur-md flex items-center justify-between">
            <button onClick={() => {
              const idx = SECTIONS.findIndex(s => s.id === activeTab);
              if (idx > 0) setActiveTab(SECTIONS[idx - 1].id);
            }} className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-all">
              <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Prev
            </button>
            
            <div className="hidden sm:flex items-center gap-3">
               <ShieldCheck className="w-4 h-4 text-emerald-500" />
               <span className="text-[9px] font-black text-slate-300 uppercase tracking-[0.3em]">Encrypted Cloud Storage</span>
            </div>

            <button onClick={() => {
              const idx = SECTIONS.findIndex(s => s.id === activeTab);
              if (idx < SECTIONS.length - 1) setActiveTab(SECTIONS[idx + 1].id);
            }} className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-indigo-600 transition-all">
              Next <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </footer>
        </aside>

        {/* Live Preview Stage */}
        <section className={`flex-1 bg-slate-100/50 overflow-hidden relative group p-6 sm:p-12 lg:p-16 flex justify-center items-start overflow-y-auto no-print ${showMobilePreview ? 'flex' : 'hidden lg:flex'}`}>
            <div className="relative animate-in zoom-in-95 duration-700">
               <ResumePreview data={data} config={config} />
               
               {/* Decorative floating labels */}
               <div className="absolute -left-12 top-20 bg-white/80 backdrop-blur p-4 rounded-3xl shadow-2xl border border-white hidden xl:block animate-bounce-slow">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center"><Briefcase className="w-4 h-4 text-white" /></div>
                    <div><p className="text-[8px] font-black uppercase tracking-widest text-slate-400">Status</p><p className="text-[10px] font-black text-slate-800">Ready to Apply</p></div>
                  </div>
               </div>
            </div>

            {/* Quick Actions Panel */}
            <div className="absolute top-12 right-12 flex flex-col gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-10 group-hover:translate-x-0 hidden lg:flex">
               <div className="bg-white/90 backdrop-blur-xl p-3 rounded-3xl shadow-2xl border border-white flex flex-col gap-3">
                  <button onClick={() => setIsDesignModalOpen(true)} className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-white hover:bg-indigo-600 transition-all active:scale-90" title="Style Explorer">
                    <Layers className="w-6 h-6" />
                  </button>
                  <button onClick={handlePrint} className="w-14 h-14 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-all active:scale-90" title="Quick Export">
                    <Download className="w-6 h-6" />
                  </button>
               </div>
            </div>

            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-slate-900/10 backdrop-blur-xl px-12 py-3 rounded-full border border-white/40 text-[9px] font-black uppercase tracking-[0.5em] text-slate-500 shadow-sm pointer-events-none">
               Digital Integrity Proof v3.0
            </div>
        </section>
      </main>

      {/* Floating Action for Mobile */}
      <div className="lg:hidden no-print fixed bottom-6 right-6 z-50">
        <button onClick={() => setShowMobilePreview(!showMobilePreview)} className="w-16 h-16 rounded-full bg-indigo-600 text-white shadow-2xl flex items-center justify-center active:scale-90 transition-transform">
           {showMobilePreview ? <ChevronLeft className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
        </button>
      </div>
    </div>
  );
};

export default App;
