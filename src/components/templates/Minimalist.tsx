import React from 'react';
import { ResumeData } from '@/types/resume';

interface TemplateProps {
    data: ResumeData;
}

export const Minimalist: React.FC<TemplateProps> = ({ data }) => {
    const { personalInfo, experience, education, skills, projects } = data;

    return (
        <div className="w-full bg-white text-gray-800 p-12 min-h-[1000px] shadow-lg font-sans">
            <header className="mb-12 flex justify-between items-start">
                <div>
                    <h1 className="text-4xl font-light tracking-tight text-gray-900 mb-4">{personalInfo.fullName}</h1>
                    <div className="text-sm text-gray-500 space-y-1">
                        <p>{personalInfo.location} • {personalInfo.email}</p>
                        <p>{personalInfo.phone} • {personalInfo.linkedin}</p>
                        <p>{personalInfo.website}</p>
                    </div>
                </div>
                {personalInfo.profilePicture && (
                    <img
                        src={personalInfo.profilePicture}
                        alt="Profile"
                        className="w-24 h-24 object-cover filter grayscale ml-6"
                    />
                )}
            </header>

            <section className="mb-10 grid grid-cols-[150px_1fr] gap-6">
                <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-1">Profile</h2>
                <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
            </section>

            {experience.length > 0 && (
                <section className="mb-10 grid grid-cols-[150px_1fr] gap-6">
                    <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-1">Experience</h2>
                    <div className="space-y-8">
                        {experience.map((exp) => (
                            <div key={exp.id}>
                                <div className="mb-2">
                                    <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                                    <p className="text-gray-600 text-sm">{exp.company}, {exp.location}</p>
                                    <p className="text-gray-400 text-xs mt-0.5">{exp.startDate} — {exp.current ? "Present" : exp.endDate}</p>
                                </div>
                                <p className="text-sm text-gray-700 leading-relaxed">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {education.length > 0 && (
                <section className="mb-10 grid grid-cols-[150px_1fr] gap-6">
                    <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-1">Education</h2>
                    <div className="space-y-6">
                        {education.map((edu) => (
                            <div key={edu.id}>
                                <h3 className="font-semibold text-gray-900">{edu.school}</h3>
                                <p className="text-sm text-gray-600">{edu.degree}</p>
                                <p className="text-xs text-gray-400 mt-1">{edu.startDate} — {edu.endDate}</p>
                                {edu.description && <p className="text-sm text-gray-700 mt-2">{edu.description}</p>}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {skills.length > 0 && (
                <section className="mb-10 grid grid-cols-[150px_1fr] gap-6">
                    <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-1">Skills</h2>
                    <div className="space-y-3">
                        {skills.map(skillGroup => (
                            <div key={skillGroup.id}>
                                <p className="text-sm font-semibold text-gray-800">{skillGroup.category}</p>
                                <p className="text-sm text-gray-600">{skillGroup.items.join(', ')}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {projects.length > 0 && (
                <section className="grid grid-cols-[150px_1fr] gap-6">
                    <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-1">Projects</h2>
                    <div className="space-y-4">
                        {projects.map(project => (
                            <div key={project.id}>
                                <div className="flex items-baseline gap-2">
                                    <h3 className="font-semibold text-gray-900">{project.name}</h3>
                                    <span className="text-xs text-blue-500">{project.link}</span>
                                </div>
                                <p className="text-sm text-gray-700 mt-1">{project.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};
