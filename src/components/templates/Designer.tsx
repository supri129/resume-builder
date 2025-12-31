import React from 'react';
import { ResumeData } from '@/types/resume';

interface TemplateProps {
    data: ResumeData;
}

export const Designer: React.FC<TemplateProps> = ({ data }) => {
    const { personalInfo, experience, education, skills, projects } = data;

    return (
        <div className="w-full bg-[#222] text-white p-0 min-h-[1000px] shadow-lg flex">
            {/* Decorative Left Strip */}
            <div className="w-6 bg-gradient-to-b from-pink-500 via-red-500 to-yellow-500 h-full"></div>

            <div className="flex-1 p-10 flex flex-col">
                <header className="mb-12 flex justify-between items-start">
                    <div>
                        <h1 className="text-6xl font-bold tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-yellow-500 w-fit">{personalInfo.fullName}</h1>
                        <p className="text-xl text-gray-400 font-light">{personalInfo.location}</p>
                        <div className="flex gap-4 mt-6 text-sm text-gray-300 font-mono">
                            {personalInfo.email && <span>&lt;{personalInfo.email} /&gt;</span>}
                            {personalInfo.phone && <span>&lt;{personalInfo.phone} /&gt;</span>}
                        </div>
                    </div>
                    {personalInfo.profilePicture && (
                        <img
                            src={personalInfo.profilePicture}
                            alt="Profile"
                            className="w-32 h-32 rounded-lg object-cover shadow-[5px_5px_0px_rgba(236,72,153,1)] border-2 border-white"
                        />
                    )}
                </header>

                <section className="mb-12 p-6 border border-gray-700 rounded-xl bg-white/5 backdrop-blur-sm">
                    <p className="text-lg font-light leading-relaxed text-gray-200">{personalInfo.summary}</p>
                </section>

                <div className="grid grid-cols-2 gap-12 flex-1">
                    <div className="space-y-12">
                        {experience.length > 0 && (
                            <section>
                                <h2 className="text-2xl font-bold mb-6 text-white border-b border-gray-700 pb-2">Experience</h2>
                                <div className="space-y-8">
                                    {experience.map(exp => (
                                        <div key={exp.id}>
                                            <h3 className="text-xl font-bold text-pink-500">{exp.position}</h3>
                                            <div className="text-white font-medium mb-1">{exp.company}</div>
                                            <div className="text-sm text-gray-500 mb-3 font-mono">{exp.startDate} - {exp.current ? "Present" : exp.endDate}</div>
                                            <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {projects.length > 0 && (
                            <section>
                                <h2 className="text-2xl font-bold mb-6 text-white border-b border-gray-700 pb-2">Projects</h2>
                                <div className="space-y-4">
                                    {projects.map(proj => (
                                        <div key={proj.id} className="p-4 bg-white/5 rounded hover:bg-white/10 transition-colors">
                                            <div className="flex justify-between items-baseline mb-1">
                                                <h3 className="font-bold text-yellow-500">{proj.name}</h3>
                                                {proj.link && <span className="text-xs text-gray-500">{proj.link}</span>}
                                            </div>
                                            <p className="text-sm text-gray-400">{proj.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    <div className="space-y-12">
                        {education.length > 0 && (
                            <section>
                                <h2 className="text-2xl font-bold mb-6 text-white border-b border-gray-700 pb-2">Education</h2>
                                <div className="space-y-6">
                                    {education.map(edu => (
                                        <div key={edu.id}>
                                            <h3 className="text-lg font-bold text-white">{edu.school}</h3>
                                            <div className="text-pink-400 text-sm">{edu.degree}</div>
                                            <div className="text-gray-500 text-xs mt-1 font-mono">{edu.startDate} - {edu.endDate}</div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {skills.length > 0 && (
                            <section>
                                <h2 className="text-2xl font-bold mb-6 text-white border-b border-gray-700 pb-2">Skills</h2>
                                <div className="flex flex-wrap gap-3">
                                    {skills.map(group => (
                                        group.items.map(item => (
                                            <span key={item} className="px-3 py-1 bg-gradient-to-tr from-pink-600 to-red-600 rounded-full text-xs font-bold tracking-wide shadow-md">{item}</span>
                                        ))
                                    ))}
                                </div>
                            </section>
                        )}

                        <section>
                            <h2 className="text-2xl font-bold mb-6 text-white border-b border-gray-700 pb-2">Online</h2>
                            <div className="space-y-3 p-4 bg-white/5 rounded">
                                {personalInfo.linkedin && <div className="text-sm text-gray-300 hover:text-white transition-colors cursor-pointer">LinkedIn: {personalInfo.linkedin}</div>}
                                {personalInfo.website && <div className="text-sm text-gray-300 hover:text-white transition-colors cursor-pointer">Portfolio: {personalInfo.website}</div>}
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};
