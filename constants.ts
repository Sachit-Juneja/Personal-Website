
import { PortfolioData } from './types';

export const PORTFOLIO_DATA: PortfolioData = {
  name: "Sachit Juneja",
  role: "Applied Math & CS @ UWaterloo | AI Systems & Quantitative Research",
  about: "I bridge the gap between high-level mathematical theory and high-performance software. Currently a Joint Honours student in Applied Mathematics & Combinatorics & Optimization at the University of Waterloo. I’m fascinated by systems—from building C++ deep learning frameworks from scratch to engineering agentic AI for enterprise infrastructure. My focus lies at the intersection of non-Euclidean geometry, market micro-structure, and efficient compute.",
  skills: [
    { subject: 'C++ / CUDA', A: 95, fullMark: 100 },
    { subject: 'Quantitative Modeling', A: 92, fullMark: 100 },
    { subject: 'Deep Learning (JAX/Torch)', A: 94, fullMark: 100 },
    { subject: 'Combinatorics & Opt', A: 90, fullMark: 100 },
    { subject: 'Distributed Systems', A: 88, fullMark: 100 },
    { subject: 'AeroPress Extraction', A: 98, fullMark: 100 }, // Kept the coffee flex
  ],
  projects: [
    {
      id: 1,
      title: "MacTensor",
      description: "A high-performance deep learning library built from scratch in C++. Implements core tensor operations, autograd, and backpropagation to understand the low-level mechanics of neural computation.",
      tags: ["C++", "HPC", "Linear Algebra"],
      image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800",
      link: "https://github.com/Sachit-Juneja/MacTensor",
      whitepaper: "#"
    },
    {
      id: 2,
      title: "RL Trading Strategy Simulator",
      description: "A reinforcement learning environment focused on market making and arbitrage. Backtests algorithmic strategies against historical market data to optimize alpha generation in chaotic environments.",
      tags: ["Python", "RL", "Quantitative Finance"],
      image: "https://images.unsplash.com/photo-1611974714851-eb607737420d?auto=format&fit=crop&q=80&w=800",
      link: "https://github.com/Sachit-Juneja",
      whitepaper: "#"
    },
    {
      id: 3,
      title: "Polymarket Arbitrage Bot",
      description: "Real-time execution engine designed to identify and capture price discrepancies across prediction markets using statistical arbitrage models.",
      tags: ["Algorithms", "Market Chaos", "Real-time Systems"],
      image: "https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80&w=800",
      link: "https://github.com/Sachit-Juneja"
    }
  ],
  research: [
    {
      id: 1,
      title: "AI Regulatory Consultant (Project Bindwell)",
      institution: "WAT.ai x Bindwell (YC W25)",
      period: "2025 - Present",
      description: "Leading the development of an AI-driven regulatory consultant for a YC-backed startup, focusing on RAG pipelines and legal document embedding strategies.",
      doi: "Ongoing"
    },
    {
      id: 2,
      title: "Hyperbolic Markets",
      institution: "UWaterloo / Neural Systems",
      period: "2024 - Present",
      description: "Investigating the application of non-Euclidean geometry in modeling sector correlations and high-dimensional financial embeddings.",
      doi: "Internal"
    }
  ],
  experience: [
    {
      company: "TD Bank",
      position: "Software Engineering Co-op",
      period: "Jan 2026 - Present",
      description: "Building scalable backend services and enterprise software solutions. Focused on high-availability systems and modernizing core infrastructure."
    },
    {
      company: "Birlasoft",
      position: "Data Science Intern",
      period: "May 2025 - Dec 2025",
      description: "Developed agentic AI systems and anomaly detection models. Optimized GenAI workflows for industrial scale under Rajesh Siraskar."
    },
    {
      company: "Alpha Data",
      position: "Cybersecurity & AI Intern",
      period: "Apr 2024 - Sept 2024",
      description: "Implemented AI-driven threat detection models and automated security auditing protocols."
    }
  ]
};
