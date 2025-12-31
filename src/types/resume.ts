export interface ResumeData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    website: string;
    summary: string;
    profilePicture?: string;
  };
  experience: Array<{
    id: string;
    company: string;
    position: string;
    location: string;
    startDate: string;
    endDate: string;
    current: boolean;
    description: string;
  }>;
  education: Array<{
    id: string;
    school: string;
    degree: string;
    location: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
  skills: Array<{
    id: string;
    category: string;
    items: string[];
  }>;
  projects: Array<{
    id: string;
    name: string;
    link: string;
    description: string;
  }>;
}

export const initialResumeState: ResumeData = {
  personalInfo: {
    fullName: "Sarah Morrison",
    email: "sarah.morrison@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/sarahmorrison",
    website: "sarahmorrison.design",
    summary: "Strategic Product Designer with over 8 years of experience in creating user-centered digital products. Proven track record of leading design teams and delivering high-impact solutions for FinTech and E-commerce leaders.",
    profilePicture: "/profile.png",
  },
  experience: [
    {
      id: "exp-1",
      company: "TechNova Solutions",
      position: "Senior Product Designer",
      location: "San Francisco, CA",
      startDate: "Jan 2021",
      endDate: "Present",
      current: true,
      description: "Leading the design system for a suite of enterprise SaaS tools. Reduced design-to-development handoff time by 40% using Figma tokens and automated workflows.",
    }
  ],
  education: [
    {
      id: "edu-1",
      school: "Stanford University",
      degree: "Master of Science in Human-Computer Interaction",
      location: "Stanford, CA",
      startDate: "2015",
      endDate: "2017",
      description: "Specialized in user research and cognitive psychology.",
    }
  ],
  skills: [
    {
      id: "skill-1",
      category: "Design",
      items: ["Product Design", "UI/UX", "Design Systems"],
    }
  ],
  projects: [
    {
      id: "proj-1",
      name: "EcoTrack Mobile App",
      link: "github.com/sarahm/ecotrack",
      description: "A comprehensive sustainability tracking app that helps users monitor their carbon footprint.",
    }
  ],
};
