
export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
  whitepaper?: string;
}

export interface Research {
  id: number;
  title: string;
  institution: string;
  period: string;
  description: string;
  doi?: string;
}

export interface Skill {
  subject: string;
  A: number;
  fullMark: number;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface PortfolioData {
  name: string;
  role: string;
  about: string;
  skills: Skill[];
  projects: Project[];
  research: Research[];
  experience: {
    company: string;
    position: string;
    period: string;
    description: string;
  }[];
}
