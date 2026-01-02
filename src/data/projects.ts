export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  liveLink: string;
  githubLink: string;
  icon: string;
}

export const projects: Project[] = [
  {
    id: "ai-jobhunter",
    title: "AI JobHunter",
    description: "Instant Resume Analysis & Employability Score. Upload your CV and let our AI Agent find your skill gaps before the recruiters do.",
    techStack: ["React", "OpenAI", "PDF Analysis"],
    liveLink: "https://jobhunter-peregrine.vercel.app",
    githubLink: "https://github.com/Swalihmonut/ai-jobhunter",
    icon: "document"
  },
  {
    id: "nukhba-ai-tutor",
    title: "Nukhba AI Tutor",
    description: "Voice-First Conversational AI for Exam Prep. Speaks Arabic & English to help you crack NET JRF & Gulf Interviews.",
    techStack: ["Voice AI", "RTL Support", "Mobile-First"],
    liveLink: "https://nukhba-peregrine.vercel.app",
    githubLink: "#",
    icon: "microphone"
  }
];

