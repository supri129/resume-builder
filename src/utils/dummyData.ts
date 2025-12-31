import { ResumeData } from "../types/resume";

export const dummyData: ResumeData = {
    personalInfo: {
        fullName: "Sarah Morrison",
        email: "sarah.morrison@example.com",
        phone: "+1 (555) 123-4567",
        location: "San Francisco, CA",
        linkedin: "linkedin.com/in/sarahmorrison",
        website: "sarahmorrison.design",
        summary: "Strategic Product Designer with over 8 years of experience in creating user-centered digital products. Proven track record of leading design teams and delivering high-impact solutions for FinTech and E-commerce leaders. Passionate about detail, accessibility, and modern aesthetics.",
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
            description: "Leading the design system for a suite of enterprise SaaS tools. Reduced design-to-development handoff time by 40% using Figma tokens and automated workflows.\nMentoring junior designers and collaborating with cross-functional teams to define product vision.\n• Implemented accessible UI components used across 5 major product lines.",
        },
        {
            id: "exp-2",
            company: "Global Shop Inc.",
            position: "UX Designer",
            location: "Austin, TX",
            startDate: "Jun 2017",
            endDate: "Dec 2020",
            current: false,
            description: "Redesigned the mobile checkout process, resulting in a 15% increase in conversion rate.\nConducted extensive user research and usability testing to validate design decisions across 3 major product lines.\n• Collaborated closely with engineering to ensure high-fidelity implementation of designs.",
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
            description: "Specialized in user research and cognitive psychology. Completed thesis on inclusive design for aging populations.",
        },
        {
            id: "edu-2",
            school: "University of Texas",
            degree: "Bachelor of Fine Arts in Graphic Design",
            location: "Austin, TX",
            startDate: "2011",
            endDate: "2015",
            description: "Dean's List for all semesters. Captain of the Design Collective student organization.",
        }
    ],
    skills: [
        {
            id: "skill-1",
            category: "Design",
            items: ["Product Design", "UI/UX", "Design Systems", "Prototyping", "User Research", "Visual Design"],
        },
        {
            id: "skill-2",
            category: "Technical",
            items: ["React.js", "Tailwind CSS", "TypeScript", "Vite", "HTML/CSS", "Framer Motion"],
        }
    ],
    projects: [
        {
            id: "proj-1",
            name: "EcoTrack Mobile App",
            link: "github.com/sarahm/ecotrack",
            description: "A comprehensive sustainability tracking app that helps users monitor their carbon footprint and discover eco-friendly local businesses.",
        },
        {
            id: "proj-2",
            name: "Lumina Design System",
            link: "lumina.design",
            description: "An open-source design system built for speed and accessibility, currently used by over 500 developers worldwide.",
        }
    ],
};
