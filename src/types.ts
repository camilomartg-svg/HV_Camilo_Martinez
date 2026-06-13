export interface Project {
  id: string;
  name: string;
  location: string;
  type: string;
  status: string;
  role: string;
  description: string;
  achievements: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
  iconName: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  achievements: string[];
  reference?: {
    name: string;
    phone: string;
  };
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  details: string[];
}
