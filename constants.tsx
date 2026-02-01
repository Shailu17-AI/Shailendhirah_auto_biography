import { 
  Code, 
  Cloud, 
  ShieldCheck, 
  Brain, 
  Palette, 
  Users, 
  Github, 
  Linkedin, 
  Twitter,
  Phone,
  MessageCircle
} from 'lucide-react';
import { Education, Project, SkillCategory, Certificate, SocialLink } from './types';

export const OWNER = {
  name: "Shailendhirah A",
  title: "Full Stack Developer | Iot | Cybersecurity | IT Support",
  subtitle: "AI & Data Science Enthusiast | Creative Designer | Team Lead",
  about: "I am a passionate fast learner who loves exploring emerging technologies and leading teams to build impactful digital solutions. My journey bridges the gap between complex backend architecture, secure cloud infrastructure, and intuitive frontend design.",
  emails: ["shailendhirah@gmail.com", "shailendhirah.a@icloud.com"],
  phone: "+91 80155 22329",
  phoneRaw: "918015522329", // Format for tel: and wa.me links
  profileImage: "https://github.com/Shailu17-AI.png"
};

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Contact', href: '#contact' },
];

export const EDUCATION: Education[] = [
  {
    degree: "Associate Trainee (Internship)",
    institution: "Technosprint Info Solution",
    year: "Sep 2025 - Present",
    description: "Actively gaining hands-on experience in full-stack development, applying industry-standard technologies and best practices to build scalable and efficient applications."
  },
  {
    degree: "B.Tech in Computer & Communication Engineering",
    institution: "Sri Manakula Vinayakar Engineering College, Puducherry",
    year: "2025 - 2029",
    description: "Focusing on advanced computing, network security, and software development methodologies."
  },
  {
    degree: "Higher Secondary (12th)",
    institution: "Aditya Vidyashram, Puducherry",
    year:"2025",
    description: "Specialized in Computer Science, with basic knowledge of programming, and computer technologies. Learning new software skills, and improving problem-solving abilities through projects and practice."
  },
  {
    degree: "Secondary School (10th)",
    institution: "Kendriya Vidyalaya, Puducherry",
    year:"2023",
    description: "Foundation in Science and Technology."
  }
];

export const SKILLS: SkillCategory[] = [
  {
    title: "Development",
    icon: Code,
    skills: ["HTML, CSS, JS", "Python", "Full Stack Architecture", "C","Date Stucture","MySQL"]
  },
  {
    title: "Cloud & Security",
    icon: Cloud,
    skills: ["AWS Services", "Cybersecurity Protocols", "Network Security"]
  },
  {
    title: "AI & Data",
    icon: Brain,
    skills: ["Data Science", "Pandas & NumPy", "Data Visualization", "KNN & K-Means", "Python for DS"]
  },
  {
    title: "Creative & Lead",
    icon: Palette,
    skills: ["UI/UX Design", "Canva Design", "Adobe Premiere Pro", "Team Leadership"]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Weather Patterns Analysis & Prediction",
    description: "A comprehensive AI project analyzing historical weather data to predict future patterns. Implemented using Python, Pandas, and Machine Learning algorithms like KNN and K-Means. Includes rich data visualization for trend analysis.",
    technologies: ["Python", "Pandas", "Data Science","Numpy"],
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqyc8lW_AcmsVuxxAS8EoePSQNr-44QUhzcw&s$0",
    link: "https://sharayeh.com/public-view/bed24bf7-bdc3-48db-95cc-7b22ccafa132"
  },
  {
    title: "Pathfinder",
    featured: true,
    description: "Automated deployment pipelines for high-availability web applications using AWS services. Ensures security best practices and cost optimization.",
    technologies: ["React","CSS","JS","HTML","AI"],
    image: "https://img.freepik.com/free-vector/decision-making-abstract-concept-illustration-problem-solving-skill-leadership-decision-making-framework-tree-analysis-rational-approach-business-management_335657-52.jpg?semt=ais_user_personalization&w=740&q=80",
    link: "https://pathfinder-sample.vercel.app",
    github: "https://github.com/Shailu17-AI/Pathfinder_sample?tab=readme-ov-file$0"
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    title: "Data Science & AI Certificate – IIT Madras",
    issuer: "IIT Madras",
    date: "October 2024",
    image: "https://img.sanishtech.com/u/ef393034cf5ae3283f0c47d6462c2a93.jpg", // User to replace with actual certificate URL
  }
];

export const SOCIALS: SocialLink[] = [
  { platform: "GitHub", url: "https://github.com/Shailu17-AI", icon: Github },
  { platform: "LinkedIn", url: "https://www.linkedin.com/in/shailendhirah-a-8167142a0/", icon: Linkedin },
];