export interface Project {
  id: string;
  repoName?: string;
  title: string;
  description: string;
  image: string;
  link: string;
  liveUrl?: string;
  tags: string[];
}

export interface PortfolioData {
  name: string;
  role: string;
  bio: string;
  email: string;
  github: string;
  githubUsername: string;
  linkedin: string;
  projects: Project[];
  hackathons: Array<{ id: string; title: string; description: string; image: string }>;
  skills: { category: string; items: string[] }[];
  career: Array<{
    id: string;
    role: string;
    company: string;
    date: string;
    description: string;
    technologies: string[];
  }>;
  achievements?: Array<{ id: string; title: string; issuer?: string; date?: string; image?: string }>;
}

export const portfolioData: PortfolioData = {
  name: "Ojasvi Bhardwaj",
  role: "Software Engineer",
  bio: "I build fast, scalable, and visually stunning web applications with modern technologies. Obsessed with performance and user experience.",
  email: "madhavsharmaqy16@gmail.com",
  github: "https://github.com/madhav7802",
  githubUsername: "madhav7802",
  linkedin: "https://linkedin.com/in/ojasvi-bhardwaj-b3ba93396",
  projects: [
    {
      id: "ultron-ai-assistant",
      repoName: "ultron-ai-assistant",
      title: "ULTRON AI Assistant",
      description:
        "Standalone local Ollama Chrome MV3 extension and web portal for privacy-first, on-device AI workflows.",
      image: "https://opengraph.githubassets.com/1/madhav7802/ultron-ai-assistant",
      link: "https://github.com/madhav7802/ultron-ai-assistant",
      tags: ["TypeScript", "Chrome MV3", "Ollama"],
    },
    {
      id: "rag-model---demo-",
      repoName: "rag-model---demo-",
      title: "Enterprise RAG Pipeline",
      description:
        "Production-ready Retrieval-Augmented Generation architecture built with Python, LangChain, OpenAI, and MongoDB Atlas Vector Search.",
      image: "https://opengraph.githubassets.com/1/madhav7802/rag-model---demo-",
      link: "https://github.com/madhav7802/rag-model---demo-",
      tags: ["Python", "LangChain", "MongoDB Atlas"],
    },
    {
      id: "portfolio-",
      repoName: "portfolio-",
      title: "3D Interactive Portfolio",
      description:
        "Interactive 3D developer portfolio built with Next.js, Motion, Spline, and WebGL fluid and shader systems.",
      image: "https://opengraph.githubassets.com/1/madhav7802/portfolio-",
      link: "https://github.com/madhav7802/portfolio-",
      liveUrl: "https://portfolio-bice-delta-puut41i2cl.vercel.app",
      tags: ["Next.js", "TypeScript", "WebGL"],
    },
    {
      id: "qskill-",
      repoName: "qskill-",
      title: "QSkill Full-Stack Suite",
      description:
        "Full-stack web modules featuring reusable UI components, interactive project filtering, and responsive state.",
      image: "https://opengraph.githubassets.com/1/madhav7802/qskill-",
      link: "https://github.com/madhav7802/qskill-",
      tags: ["JavaScript", "HTML5", "CSS3"],
    },
    {
      id: "vs-code-projects",
      repoName: "vs-code-projects",
      title: "Elevator Simulation System",
      description:
        "Dynamic elevator dispatching and request-scheduling simulation engineered in C++ for systems efficiency.",
      image: "https://opengraph.githubassets.com/1/madhav7802/vs-code-projects",
      link: "https://github.com/madhav7802/vs-code-projects",
      tags: ["C++", "Systems", "Algorithms"],
    },
    {
      id: "forage-midas",
      repoName: "forage-midas",
      title: "JPMC Forage Midas",
      description:
        "Project repository for the JPMorgan Chase & Co. Advanced Software Engineering Forage simulation program.",
      image: "https://opengraph.githubassets.com/1/madhav7802/forage-midas",
      link: "https://github.com/madhav7802/forage-midas",
      tags: ["Java", "Software Engineering", "Forage"],
    },
  ],
  hackathons: [],
  skills: [],
  career: [],
  achievements: [],
};
