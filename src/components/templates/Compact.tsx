import React from 'react';
import { ResumeData } from '@/types/resume';

interface TemplateProps {
    data: ResumeData;
}

export const Compact: React.FC<TemplateProps> = ({ data }) => {
    const { personalInfo, experience, education, skills, projects } = data;

    return (
        <div className="w-full bg-white text-gray-800 p-6 min-h-[1000px] shadow-lg text-xs leading-tight">
            <header className="flex justify-between items-center border-b border-gray-400 pb-2 mb-4">
                <div className="flex items-center gap-4">
                    {personalInfo.profilePicture && (
                        <img
                            src={personalInfo.profilePicture}
                            alt="Profile"
                            className="w-16 h-16 rounded object-cover border border-gray-400"
                        />
                    )}
                    <div>
                        <h1 className="text-2xl font-bold uppercase">{personalInfo.fullName}</h1>
                        <p className="text-gray-600">{personalInfo.summary}</p>
                    </div>
                </div>
                <div className="text-right text-xs">
                    <p>{personalInfo.email}</p>
                    <p>{personalInfo.phone}</p>
                    <p>{personalInfo.location}</p>
                    {personalInfo.linkedin && <p>{personalInfo.linkedin}</p>}
                    <p>{personalInfo.website}</p>
                </div>
            </header>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    {experience.length > 0 && (
                        <section className="mb-4">
                            <h2 className="font-bold border-b border-gray-300 mb-2 uppercase text-xs">Experience</h2>
                            <div className="space-y-3">
                                {experience.map(exp => (
                                    <div key={exp.id}>
                                        <div className="flex justify-between font-bold">
                                            <span>{exp.company}</span>
                                            <span>{exp.startDate}-{exp.current ? "Present" : exp.endDate}</span>
                                        </div>
                                        <div className="italic mb-1">{exp.position}</div>
                                        <p className="text-gray-600">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {projects.length > 0 && (
                        <section className="mb-4">
                            <h2 className="font-bold border-b border-gray-300 mb-2 uppercase text-xs">Projects</h2>
                            <div className="space-y-2">
                                {projects.map(proj => (
                                    <div key={proj.id}>
                                        <div className="flex justify-between font-bold">
                                            <span>{proj.name}</span>
                                            {proj.link && <span className="font-normal text-blue-800">{proj.link}</span>}
                                        </div>
                                        <p className="text-gray-600">{proj.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                <div>
                    {education.length > 0 && (
                        <section className="mb-4">
                            <h2 className="font-bold border-b border-gray-300 mb-2 uppercase text-xs">Education</h2>
                            <div className="space-y-2">
                                {education.map(edu => (
                                    <div key={edu.id}>
                                        <div className="flex justify-between font-bold">
                                            <span>{edu.school}</span>
                                            <span>{edu.startDate}-{edu.endDate}</span>
                                        </div>
                                        <div>{edu.degree}</div>
                                        <div className="text-gray-500">{edu.location}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {skills.length > 0 && (
                        <section className="mb-4">
                            <h2 className="font-bold border-b border-gray-300 mb-2 uppercase text-xs">Skills</h2>
                            <div className="space-y-2">
                                {skills.map(group => (
                                    <div key={group.id} className="grid grid-cols-[80px_1fr]">
                                        <span className="font-semibold">{group.category}</span>
                                        <span className="text-gray-600">{group.items.join(', ')}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Add more sections here if needed to balance columns */}
                </div>
            </div>
        </div>
    );
};
