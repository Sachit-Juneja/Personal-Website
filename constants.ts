
import { PortfolioData } from './types';

export const PORTFOLIO_DATA: PortfolioData = {
  name: "Sachit Juneja",
  role: "Aspiring Polymath / AI Research & Systems",
  about: "I'm a collection of atoms currently enrolled at Waterloo, trying to convince computers to do math. My formal education says AMATH/CO/CS, but my heart says 'What happens if I click this?'. I’m fascinated by systems—whether that’s a complex neural latent space, the optimal path through a supermarket, or why some jazz notes sound 'blue'. I don't just want to build things; I want to understand the absurd beauty of why they exist in the first place.",
  skills: [
    { subject: 'Distributed Training', A: 92, fullMark: 100 },
    { subject: 'Transformer Architectures', A: 95, fullMark: 100 },
    { subject: 'Parallel Processing (YouTube + Coding)', A: 99, fullMark: 100 },
    { subject: 'CUDA / GPU Optimization', A: 91, fullMark: 100 },
    { subject: 'Finding where I left my keys', A: 40, fullMark: 100 },
    { subject: 'AeroPress Coffee Extraction', A: 98, fullMark: 100 },
  ],
  projects: [
    {
      id: 1,
      title: "Teaching Machines to Gamble",
      description: "A Reinforcement Learning project focused on market making. It’s essentially me trying to teach a computer to be less impulsive than I am during a Steam Sale.",
      tags: ["RL", "Math", "Market Chaos"],
      image: "https://images.unsplash.com/photo-1611974714851-eb607737420d?auto=format&fit=crop&q=80&w=800",
      link: "https://github.com/Sachit-Juneja",
      whitepaper: "#"
    },
    {
      id: 2,
      title: "The GPU Screamer",
      description: "A framework for massively parallelized simulations using custom CUDA kernels. It turns my room into a sauna while solving differential equations.",
      tags: ["CUDA", "C++", "HPC"],
      image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800",
      link: "https://github.com/Sachit-Juneja",
      whitepaper: "#"
    },
    {
      id: 3,
      title: "The Kevin Bacon of Data",
      description: "Using GNNs to find correlations between assets that have no business being related. Bridging structured relational data and high-dimensional embeddings.",
      tags: ["GNN", "Data Archeology", "JAX"],
      image: "https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80&w=800",
      link: "https://github.com/Sachit-Juneja"
    }
  ],
  research: [
    {
      id: 1,
      title: "Hyperbolic Markets: Is the world flat? No, it's a Pringle.",
      institution: "Neural Systems Lab",
      period: "2024 - Present",
      description: "Exploring non-Euclidean geometry in sector correlations. Investigating if financial space is actually curved (it feels like it is when I check my balance).",
      doi: "ArXiv:2405.XXXXX"
    },
    {
      id: 2,
      title: "Optimization of the Morning Routine",
      institution: "Personal Apartment",
      period: "Ongoing",
      description: "Determining the exact minimum amount of sleep required to still understand a Taylor series expansion the next morning."
    }
  ],
  experience: [
    {
      company: "The Real World",
      position: "Wiki-Rabbit-Hole Specialist",
      period: "3:00 AM - 5:00 AM",
      description: "Expert at starting with 'Quantum Mechanics' and ending up on 'History of the Unicycle'."
    },
    {
      company: "University of Waterloo",
      position: "Full-time Math Enjoyer",
      period: "2022 - 2026",
      description: "Occasionally attending lectures between sessions of deep thought and coffee consumption."
    }
  ]
};
