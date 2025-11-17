export interface User {
  name: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  about: About;
}

export interface About {
  summary: string;
}

export interface Experience {
  title: string;
  position: string;
  company: string;
  companyUrl: string;
  location: string;
  startDate: string;
  endDate: string;
  duration: string;
  description: string;
  responsibilities: string[];
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
}

export interface PersonalProject {
  id: string;
  title: string;
  description: string;
  tags: string[];
  url: string;    
  repo: string;    
  featured?: boolean; 
}


export interface Education {
  degree: string;
  institute: string;
  cgpa: string;
  year: string;
}

export interface Skills {
  frontendFrameworks: string[];
  frontendTechnologies: string[];
  backendTechnologies: string[];
  databases: string[];
  versionControl: string[];
}

export interface PortfolioData {
  user: User;
  experience: Experience[];
  projects: Project[];
  education: Education[];
  skills: Skills;
}