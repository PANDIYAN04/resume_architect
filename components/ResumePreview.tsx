
import React from 'react';
import { ResumeData, ResumeConfig } from '../types';
import { 
  Mail, Phone, MapPin, Globe, Linkedin, GraduationCap, Briefcase, 
  Award, FolderOpen, ExternalLink, MessageSquare, Heart, CheckCircle2
} from 'lucide-react';

interface ResumePreviewProps {
  data: ResumeData;
  config: ResumeConfig;
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ data, config }) => {
  const { personalInfo, experience, education, skills, projects, certificates, languages, interests } = data;
  const { layout, primaryColor, fontFamily } = config;

  const getSpacingClass = () => {
    switch(config.spacing) {
      case 'compact': return 'space-y-2';
      case 'relaxed': return 'space-y-6';
      default: return 'space-y-4';
    }
  };

  const SectionHeader = ({ title, icon: Icon }: { title: string, icon: any }) => (
    <div className="flex items-center gap-2 mb-3 border-b-2 pb-1" style={{ borderColor: `${primaryColor}15` }}>
      <Icon className="w-4 h-4" style={{ color: primaryColor }} />
      <h3 className="text-sm font-black uppercase tracking-[0.15em]" style={{ color: primaryColor }}>{title}</h3>
    </div>
  );

  const renderContent = () => (
    <div className={getSpacingClass()}>
      {/* Summary */}
      {personalInfo.summary && (
        <section>
          <SectionHeader title="Profile" icon={MessageSquare} />
          <p className="text-xs leading-relaxed text-slate-700 text-justify">{personalInfo.summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section>
          <SectionHeader title="Experience" icon={Briefcase} />
          <div className="space-y-4">
            {experience.map(exp => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="text-xs font-black text-slate-900">{exp.position}</h4>
                  <span className="text-[10px] font-bold text-slate-400">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <p className="text-[10px] font-bold uppercase mb-1" style={{ color: primaryColor }}>{exp.company}</p>
                <p className="text-[10px] leading-relaxed text-slate-600 whitespace-pre-line">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section>
          <SectionHeader title="Projects" icon={FolderOpen} />
          <div className="grid grid-cols-1 gap-3">
            {projects.map(proj => (
              <div key={proj.id} className="p-2 bg-slate-50/50 rounded border border-slate-100">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="text-xs font-bold text-slate-900">{proj.name}</h4>
                  {proj.link && <ExternalLink className="w-3 h-3 text-indigo-500" />}
                </div>
                <p className="text-[10px] text-slate-600">{proj.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section>
          <SectionHeader title="Education" icon={GraduationCap} />
          <div className="space-y-3">
            {education.map(edu => (
              <div key={edu.id} className="flex justify-between">
                <div>
                  <h4 className="text-xs font-black text-slate-900">{edu.degree}</h4>
                  <p className="text-[10px] text-slate-600">{edu.school} {edu.field && `• ${edu.field}`}</p>
                </div>
                <span className="text-[10px] font-bold text-slate-400">{edu.startDate} — {edu.endDate}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );

  const renderSidebar = () => (
    <div className="space-y-6">
      {/* Contact info in sidebar for sidebar layout */}
      <section>
        <SectionHeader title="Contact" icon={Mail} />
        <div className="space-y-2 text-[10px]">
          {personalInfo.email && <div className="flex items-center gap-2"><Mail className="w-3 h-3 opacity-50" /> {personalInfo.email}</div>}
          {personalInfo.phone && <div className="flex items-center gap-2"><Phone className="w-3 h-3 opacity-50" /> {personalInfo.phone}</div>}
          {personalInfo.location && <div className="flex items-center gap-2"><MapPin className="w-3 h-3 opacity-50" /> {personalInfo.location}</div>}
          {personalInfo.website && <div className="flex items-center gap-2"><Globe className="w-3 h-3 opacity-50" /> {personalInfo.website}</div>}
        </div>
      </section>

      {/* Skills */}
      {skills.length > 0 && (
        <section>
          <SectionHeader title="Expertise" icon={Award} />
          <div className="flex flex-wrap gap-1.5">
            {skills.map(skill => (
              <span key={skill.id} className="px-2 py-0.5 bg-slate-100 text-slate-700 text-[9px] font-black uppercase rounded tracking-wider">
                {skill.name}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <section>
          <SectionHeader title="Languages" icon={MessageSquare} />
          <div className="space-y-1.5">
            {languages.map(l => (
              <div key={l.id} className="flex justify-between items-center text-[9px]">
                <span className="font-bold">{l.name}</span>
                <span className="text-slate-400 italic">{l.level}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certificates */}
      {certificates.length > 0 && (
        <section>
          <SectionHeader title="Certifications" icon={CheckCircle2} />
          <div className="space-y-2">
            {certificates.map(cert => (
              <div key={cert.id} className="flex gap-2 items-start">
                 {cert.imageUrl ? (
                   <img src={cert.imageUrl} className="w-6 h-6 object-contain grayscale" />
                 ) : (
                   <div className="w-6 h-6 bg-slate-100 rounded flex items-center justify-center">
                     <Award className="w-3 h-3 text-slate-300" />
                   </div>
                 )}
                 <div>
                    <h5 className="text-[9px] font-black leading-none mb-0.5">{cert.name}</h5>
                    <p className="text-[8px] text-slate-400">{cert.issuer} • {cert.date}</p>
                 </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );

  return (
    <div className="print-area w-full max-w-[210mm] min-h-[297mm] bg-white shadow-2xl origin-top transition-all duration-300 overflow-hidden flex"
         style={{ fontFamily: `'${fontFamily}', sans-serif` }}>
      
      {layout === 'sidebar' ? (
        <>
          <aside className="w-[32%] bg-slate-50 border-r border-slate-100 p-8">
            {personalInfo.profileImage && (
              <div className="mb-8 w-full aspect-square rounded-2xl overflow-hidden shadow-lg border-2 border-white ring-4 ring-slate-100">
                <img src={personalInfo.profileImage} className="w-full h-full object-cover" />
              </div>
            )}
            <div className="mb-10">
              <h1 className="text-2xl font-black uppercase tracking-tight text-slate-900 leading-none mb-2">{personalInfo.fullName}</h1>
              <p className="text-xs font-black uppercase tracking-[0.2em]" style={{ color: primaryColor }}>{personalInfo.jobTitle}</p>
            </div>
            {renderSidebar()}
          </aside>
          <main className="flex-1 p-10 bg-white">
            {renderContent()}
          </main>
        </>
      ) : layout === 'executive' ? (
        <div className="w-full">
           <header className="bg-slate-900 p-12 text-white flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-black uppercase tracking-tighter mb-1">{personalInfo.fullName}</h1>
                <p className="text-lg font-bold uppercase tracking-widest text-indigo-400">{personalInfo.jobTitle}</p>
              </div>
              <div className="text-right text-[10px] font-bold opacity-70">
                <p>{personalInfo.email}</p>
                <p>{personalInfo.phone}</p>
                <p>{personalInfo.location}</p>
              </div>
           </header>
           <div className="p-12 grid grid-cols-12 gap-12">
              <div className="col-span-8">{renderContent()}</div>
              <div className="col-span-4">{renderSidebar()}</div>
           </div>
        </div>
      ) : (
        <div className="w-full p-12">
          <header className="text-center mb-10 pb-10 border-b border-slate-100">
            <h1 className="text-4xl font-black uppercase tracking-tighter text-slate-900 mb-2">{personalInfo.fullName}</h1>
            <div className="flex justify-center gap-4 text-[10px] font-black uppercase tracking-widest text-slate-400">
               <span>{personalInfo.email}</span>
               <span>•</span>
               <span>{personalInfo.phone}</span>
               <span>•</span>
               <span>{personalInfo.location}</span>
            </div>
            <div className="mt-4 inline-block px-4 py-1 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest">
              {personalInfo.jobTitle}
            </div>
          </header>
          <div className="grid grid-cols-12 gap-10">
             <div className="col-span-8">{renderContent()}</div>
             <div className="col-span-4 border-l border-slate-50 pl-10">{renderSidebar()}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumePreview;
