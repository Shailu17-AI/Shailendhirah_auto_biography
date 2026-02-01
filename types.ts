import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Education {
  degree: string;
  institution: string;
  year?: string;
  description?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
  icon: LucideIcon;
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  github?: string;
  image: string;
  featured?: boolean;
}

export interface Certificate {
  title: string;
  issuer: string;
  date?: string;
  image?: string;
  link?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: LucideIcon;
}