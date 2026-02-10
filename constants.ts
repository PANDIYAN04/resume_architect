
import { ResumeData, ResumeConfig } from './types';

export const INITIAL_RESUME_DATA: ResumeData = {
  personalInfo: {
    fullName: 'Jonathan Doe',
    jobTitle: 'Senior Software Engineer',
    email: 'hello@example.com',
    phone: '+1 (555) 000-0000',
    location: 'San Francisco, CA',
    website: 'johndoe.dev',
    linkedin: 'linkedin.com/in/johndoe',
    summary: 'Strategic and results-driven Software Engineer with over 8 years of experience in building scalable web applications. Expert in React, Node.js, and Cloud Architecture.',
  },
  experience: [
    {
      id: '1',
      company: 'Tech Solutions Inc.',
      position: 'Lead Developer',
      startDate: '2020',
      endDate: 'Present',
      current: true,
      description: 'Led a team of 15 engineers in developing a multi-tenant SaaS platform used by over 100k users. Improved system performance by 40% through infrastructure optimization.',
    }
  ],
  education: [
    {
      id: 'edu1',
      school: 'Stanford University',
      degree: 'B.S. Computer Science',
      field: 'Software Systems',
      startDate: '2012',
      endDate: '2016',
    }
  ],
  skills: [
    { id: 's1', name: 'React', level: 'Expert' },
    { id: 's2', name: 'TypeScript', level: 'Expert' },
  ],
  projects: [],
  certificates: [],
  languages: [{ id: 'l1', name: 'English', level: 'Native' }],
  interests: ['Cloud Architecture', 'Open Source', 'UI/UX Design'],
};

export const INITIAL_CONFIG: ResumeConfig = {
  layout: 'modern',
  primaryColor: '#4f46e5',
  fontFamily: 'Inter',
  spacing: 'normal',
};

export const COLOR_PRESETS = [
  { name: 'Classic Indigo', value: '#4f46e5' },
  { name: 'Midnight Slate', value: '#1e293b' },
  { name: 'Royal Emerald', value: '#059669' },
  { name: 'Deep Rose', value: '#e11d48' },
  { name: 'Ocean Sky', value: '#0ea5e9' },
  { name: 'Golden Amber', value: '#d97706' },
  { name: 'Electric Violet', value: '#7c3aed' },
  { name: 'Jet Black', value: '#000000' },
  { name: 'Teal Dream', value: '#0d9488' },
  { name: 'Crimson', value: '#991b1b' },
  { name: 'Bronze', value: '#92400e' },
  { name: 'Forest', value: '#166534' },
];

export const FONT_PRESETS = [
  { name: 'Inter (Modern)', value: 'Inter' },
  { name: 'Montserrat (Bold)', value: 'Montserrat' },
  { name: 'Playfair (Classic)', value: 'Playfair Display' },
  { name: 'Lora (Elegant)', value: 'Lora' },
  { name: 'Open Sans (Clean)', value: 'Open Sans' },
  { name: 'Roboto Mono (Tech)', value: 'Roboto Mono' },
];

export const LAYOUTS = [
  { id: 'modern', name: 'Modern Header', description: 'Contemporary look with a centered bold header.' },
  { id: 'sidebar', name: 'Side Accent', description: 'Maximize space with a vertical information sidebar.' },
  { id: 'executive', name: 'Corporate Elite', description: 'Clean, spacious, and perfect for senior leadership.' },
  { id: 'classic', name: 'Timeless Academic', description: 'Centered serif typography for a high-end feel.' },
  { id: 'minimalist', name: 'Ultra Light', description: 'Focus purely on readability and white space.' },
  { id: 'academic', name: 'The Researcher', description: 'Denser layout designed for CVs and long histories.' },
  { id: 'bold', name: 'High Impact', description: 'High contrast design that stands out from the pile.' },
  { id: 'grid', name: 'Matrix Layout', description: 'A unique tiled approach for creative professionals.' },
];

export const SECTIONS = [
  { id: 'personal', label: 'Identity' },
  { id: 'experience', label: 'History' },
  { id: 'skills', label: 'Expertise' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Awards' },
  { id: 'languages', label: 'Languages' },
  { id: 'extra', label: 'AI Tools' },
];
