
import React from 'react';
import { ResumeData, Experience, Education, Skill, Project, Certificate, Language } from '../types';
import { Plus, Trash2, Sparkles, Image as ImageIcon, Link as LinkIcon, GripVertical, Award, Globe, Heart } from 'lucide-react';
import { enhanceDescription } from '../services/geminiService';

interface SectionProps {
  data: ResumeData;
  onChange: (newData: ResumeData) => void;
}

export const PersonalSection: React.FC<SectionProps> = ({ data, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    onChange({ ...data, personalInfo: { ...data.personalInfo, [name]: value } });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange({ ...data, personalInfo: { ...data.personalInfo, profileImage: reader.result as string } });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-2xl border border-slate-100 group">
        <div className="relative shrink-0">
          <div className="w-32 h-32 rounded-3xl bg-white shadow-xl flex items-center justify-center overflow-hidden border-2 border-white ring-4 ring-slate-100 group-hover:scale-105 transition-transform">
            {data.personalInfo.profileImage ? (
              <img src={data.personalInfo.profileImage} className="w-full h-full object-cover" />
            ) : (
              <ImageIcon className="w-10 h-10 text-slate-200" />
            )}
          </div>
          <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
        </div>
        <div className="flex-1 space-y-4">
          <input type="text" name="fullName" value={data.personalInfo.fullName} onChange={handleChange} placeholder="Full Name" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-black text-slate-800" />
          <input type="text" name="jobTitle" value={data.personalInfo.jobTitle} onChange={handleChange} placeholder="Professional Title" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-indigo-600 font-bold" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <input type="email" name="email" value={data.personalInfo.email} onChange={handleChange} placeholder="Email Address" className="px-4 py-3 border border-slate-200 rounded-xl outline-none" />
        <input type="tel" name="phone" value={data.personalInfo.phone} onChange={handleChange} placeholder="Phone Number" className="px-4 py-3 border border-slate-200 rounded-xl outline-none" />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <input type="text" name="location" value={data.personalInfo.location} onChange={handleChange} placeholder="Location (City, Country)" className="px-4 py-3 border border-slate-200 rounded-xl outline-none" />
        <input type="text" name="website" value={data.personalInfo.website} onChange={handleChange} placeholder="Portfolio/Website URL" className="px-4 py-3 border border-slate-200 rounded-xl outline-none" />
      </div>

      <textarea name="summary" value={data.personalInfo.summary} onChange={handleChange} placeholder="Professional Summary..." rows={4} className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm leading-relaxed" />
    </div>
  );
};

export const CertificatesSection: React.FC<SectionProps> = ({ data, onChange }) => {
  const addCert = () => {
    const newCert: Certificate = { id: Math.random().toString(36).substr(2, 9), name: '', issuer: '', date: '' };
    onChange({ ...data, certificates: [...data.certificates, newCert] });
  };

  const removeCert = (id: string) => onChange({ ...data, certificates: data.certificates.filter(c => c.id !== id) });

  return (
    <div className="space-y-4">
      {data.certificates.map(cert => (
        <div key={cert.id} className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm relative group">
           <button onClick={() => removeCert(cert.id)} className="absolute top-2 right-2 text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity">
             <Trash2 className="w-4 h-4" />
           </button>
           <div className="grid grid-cols-2 gap-3">
             <input value={cert.name} onChange={(e) => onChange({...data, certificates: data.certificates.map(c => c.id === cert.id ? {...c, name: e.target.value} : c)})} placeholder="Certificate Name" className="col-span-full px-3 py-2 border rounded-lg font-bold" />
             <input value={cert.issuer} onChange={(e) => onChange({...data, certificates: data.certificates.map(c => c.id === cert.id ? {...c, issuer: e.target.value} : c)})} placeholder="Issuing Organization" className="px-3 py-2 border rounded-lg text-xs" />
             <input value={cert.date} onChange={(e) => onChange({...data, certificates: data.certificates.map(c => c.id === cert.id ? {...c, date: e.target.value} : c)})} placeholder="Date Received" className="px-3 py-2 border rounded-lg text-xs" />
           </div>
        </div>
      ))}
      <button onClick={addCert} className="w-full py-3 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-bold text-xs uppercase hover:bg-slate-50">+ Add Certification</button>
    </div>
  );
};

export const ExperienceSection: React.FC<SectionProps> = ({ data, onChange }) => {
  const addExperience = () => {
    const newExp: Experience = { id: Math.random().toString(36).substr(2, 9), company: '', position: '', startDate: '', endDate: '', current: false, description: '' };
    onChange({ ...data, experience: [...data.experience, newExp] });
  };

  const updateExp = (id: string, updates: Partial<Experience>) => {
    onChange({ ...data, experience: data.experience.map(exp => exp.id === id ? { ...exp, ...updates } : exp) });
  };

  const handleAIImprove = async (id: string, text: string) => {
    const improved = await enhanceDescription(text);
    updateExp(id, { description: improved });
  };

  return (
    <div className="space-y-6">
      {data.experience.map(exp => (
        <div key={exp.id} className="p-6 border border-slate-200 rounded-3xl bg-white shadow-sm hover:shadow-md transition-shadow relative group">
          <button onClick={() => onChange({...data, experience: data.experience.filter(e => e.id !== exp.id)})} className="absolute -top-3 -right-3 p-2 bg-white border border-slate-100 text-rose-500 rounded-full opacity-0 group-hover:opacity-100 shadow-lg">
            <Trash2 className="w-4 h-4" />
          </button>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <input value={exp.company} onChange={(e) => updateExp(exp.id, { company: e.target.value })} placeholder="Company Name" className="px-4 py-2 border rounded-xl font-black text-slate-800" />
            <input value={exp.position} onChange={(e) => updateExp(exp.id, { position: e.target.value })} placeholder="Role / Position" className="px-4 py-2 border rounded-xl text-indigo-600 font-bold" />
          </div>
          <textarea value={exp.description} onChange={(e) => updateExp(exp.id, { description: e.target.value })} placeholder="Responsibilities & Achievements..." rows={4} className="w-full px-4 py-3 border rounded-xl text-sm leading-relaxed mb-2" />
          <button onClick={() => handleAIImprove(exp.id, exp.description)} className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase rounded-lg hover:bg-indigo-100">
            <Sparkles className="w-3 h-3" /> AI Refine
          </button>
        </div>
      ))}
      <button onClick={addExperience} className="w-full py-4 border-2 border-dashed border-slate-200 rounded-3xl text-slate-400 font-black uppercase text-xs hover:bg-indigo-50 hover:text-indigo-600">+ Add Experience Item</button>
    </div>
  );
};

export const EducationSection: React.FC<SectionProps> = ({ data, onChange }) => {
  const addEdu = () => {
    const newEdu: Education = { id: Math.random().toString(36).substr(2, 9), school: '', degree: '', field: '', startDate: '', endDate: '' };
    onChange({ ...data, education: [...data.education, newEdu] });
  };
  return (
    <div className="space-y-4">
      {data.education.map(edu => (
        <div key={edu.id} className="p-4 bg-white border border-slate-200 rounded-2xl relative group">
           <button onClick={() => onChange({...data, education: data.education.filter(e => e.id !== edu.id)})} className="absolute top-2 right-2 text-rose-500 opacity-0 group-hover:opacity-100"><Trash2 className="w-4 h-4" /></button>
           <div className="grid grid-cols-2 gap-4">
              <input value={edu.school} onChange={(e) => onChange({...data, education: data.education.map(ed => ed.id === edu.id ? {...ed, school: e.target.value} : ed)})} placeholder="Institution" className="col-span-full px-3 py-2 border rounded-xl font-bold" />
              <input value={edu.degree} onChange={(e) => onChange({...data, education: data.education.map(ed => ed.id === edu.id ? {...ed, degree: e.target.value} : ed)})} placeholder="Degree" className="px-3 py-2 border rounded-xl text-xs" />
              <input value={edu.field} onChange={(e) => onChange({...data, education: data.education.map(ed => ed.id === edu.id ? {...ed, field: e.target.value} : ed)})} placeholder="Field of Study" className="px-3 py-2 border rounded-xl text-xs" />
           </div>
        </div>
      ))}
      <button onClick={addEdu} className="w-full py-3 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-bold text-xs uppercase">+ Add Education</button>
    </div>
  );
};

export const SkillsSection: React.FC<SectionProps> = ({ data, onChange }) => {
  const addSkill = () => {
    const newSkill: Skill = { id: Math.random().toString(36).substr(2, 9), name: '', level: 'Intermediate' };
    onChange({ ...data, skills: [...data.skills, newSkill] });
  };
  return (
    <div className="grid grid-cols-2 gap-4">
      {data.skills.map(skill => (
        <div key={skill.id} className="flex gap-2 items-center bg-white p-2 rounded-xl border border-slate-200">
           <input value={skill.name} onChange={(e) => onChange({...data, skills: data.skills.map(s => s.id === skill.id ? {...s, name: e.target.value} : s)})} placeholder="Skill" className="flex-1 px-2 py-1 outline-none text-xs font-bold" />
           <button onClick={() => onChange({...data, skills: data.skills.filter(s => s.id !== skill.id)})} className="text-rose-400"><Trash2 className="w-3 h-3" /></button>
        </div>
      ))}
      <button onClick={addSkill} className="col-span-full py-2 border-2 border-dashed border-slate-100 rounded-xl text-slate-300 text-[10px] uppercase font-black">+ Add Skill</button>
    </div>
  );
};

export const LanguagesSection: React.FC<SectionProps> = ({ data, onChange }) => {
  const addLang = () => {
    const newLang: Language = { id: Math.random().toString(36).substr(2, 9), name: '', level: 'Fluent' };
    onChange({ ...data, languages: [...data.languages, newLang] });
  };
  return (
     <div className="grid grid-cols-2 gap-3">
        {data.languages.map(l => (
          <div key={l.id} className="bg-slate-50 p-3 rounded-xl flex flex-col gap-1">
             <input value={l.name} onChange={(e) => onChange({...data, languages: data.languages.map(lang => lang.id === l.id ? {...lang, name: e.target.value} : lang)})} placeholder="Language" className="bg-transparent text-xs font-black outline-none" />
             <select value={l.level} onChange={(e) => onChange({...data, languages: data.languages.map(lang => lang.id === l.id ? {...lang, level: e.target.value as any} : lang)})} className="bg-transparent text-[10px] font-bold text-indigo-500 uppercase outline-none">
                <option>Basic</option>
                <option>Conversational</option>
                <option>Fluent</option>
                <option>Native</option>
             </select>
          </div>
        ))}
        <button onClick={addLang} className="col-span-full py-2 bg-indigo-50 text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest">+ Add Language</button>
     </div>
  );
};

export const ProjectsSection: React.FC<SectionProps> = ({ data, onChange }) => {
   const addProj = () => {
     const newProj: Project = { id: Math.random().toString(36).substr(2, 9), name: '', description: '', link: '' };
     onChange({ ...data, projects: [...data.projects, newProj] });
   };
   return (
     <div className="space-y-4">
        {data.projects.map(p => (
           <div key={p.id} className="p-4 border border-slate-100 rounded-2xl bg-white shadow-sm space-y-3 relative group">
              <button onClick={() => onChange({...data, projects: data.projects.filter(pr => pr.id !== p.id)})} className="absolute top-2 right-2 text-rose-500 opacity-0 group-hover:opacity-100"><Trash2 className="w-4 h-4" /></button>
              <input value={p.name} onChange={(e) => onChange({...data, projects: data.projects.map(pr => pr.id === p.id ? {...pr, name: e.target.value} : pr)})} placeholder="Project Title" className="w-full px-3 py-2 border rounded-xl font-bold" />
              <textarea value={p.description} onChange={(e) => onChange({...data, projects: data.projects.map(pr => pr.id === p.id ? {...pr, description: e.target.value} : pr)})} placeholder="What did you build?" className="w-full px-3 py-2 border rounded-xl text-xs" rows={2} />
           </div>
        ))}
        <button onClick={addProj} className="w-full py-3 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-bold text-xs uppercase">+ Add Project</button>
     </div>
   );
};
