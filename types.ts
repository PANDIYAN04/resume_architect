
export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  summary: string;
  profileImage?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

export interface Skill {
  id: string;
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
}

export interface Project {
  id: string;
  name: string;
  description: string;
  link: string;
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  date: string;
  imageUrl?: string;
}

export interface Language {
  id: string;
  name: string;
  level: 'Basic' | 'Conversational' | 'Fluent' | 'Native';
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  certificates: Certificate[];
  languages: Language[];
  interests: string[];
}

export type ResumeLayout = 'modern' | 'classic' | 'sidebar' | 'executive' | 'minimalist' | 'academic' | 'bold' | 'grid';
export type ResumeFont = 'Inter' | 'Playfair Display' | 'Montserrat' | 'Lora' | 'Open Sans' | 'Roboto Mono';

export interface ResumeConfig {
  layout: ResumeLayout;
  primaryColor: string;
  fontFamily: ResumeFont;
  spacing: 'compact' | 'normal' | 'relaxed';
}

export interface AppState {
  resumeData: ResumeData;
  config: ResumeConfig;
  activeSection: string;
}
