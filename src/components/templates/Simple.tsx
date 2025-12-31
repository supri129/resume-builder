import React from 'react';
import { ResumeData } from '@/types/resume';

interface TemplateProps {
    data: ResumeData;
}

export const Simple: React.FC<TemplateProps> = ({ data }) => {
    const { personalInfo, experience, education, skills, projects } = data;

    return (
        <div className="w-full bg-white text-black p-8 min-h-[1000px] font-sans">
            <header className="border-b border-black pb-4 mb-6">
                <div className="flex justify-between items-start">
                    <h1 className="text-3xl font-bold truncate">{personalInfo.fullName}</h1>
                    {personalInfo.profilePicture && (
                        <img
                            src={personalInfo.profilePicture}
                            alt="Profile"
                            className="w-20 h-20 object-cover border border-gray-300 ml-4"
                        />
                    )}
                </div>
                <div className="mt-2 text-sm flex flex-wrap gap-x-4">
                    <span>{personalInfo.email}</span>
                    <span>{personalInfo.phone}</span>
                    <span>{personalInfo.location}</span>
                    {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
                    {personalInfo.website && <span>{personalInfo.website}</span>}
                </div>
            </header>

            <div className="space-y-6">
                <div>
                    <h2 className="font-bold text-lg mb-2">Summary</h2>
                    <p className="text-sm">{personalInfo.summary}</p>
                </div>

                {experience.length > 0 && (
                    <div>
                        <h2 className="font-bold text-lg mb-2">Experience</h2>
                        <div className="space-y-4">
                            {experience.map(exp => (
                                <div key={exp.id}>
                                    <div className="flex justify-between font-semibold text-sm">
                                        <span>{exp.company} - {exp.position}</span>
                                        <span>{exp.startDate} - {exp.current ? "Present" : exp.endDate}</span>
                                    </div>
                                    <div className="text-xs text-gray-600 mb-1">{exp.location}</div>
                                    <p className="text-sm">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {education.length > 0 && (
                    <div>
                        <h2 className="font-bold text-lg mb-2">Education</h2>
                        <div className="space-y-4">
                            {education.map(edu => (
                                <div key={edu.id}>
                                    <div className="flex justify-between font-semibold text-sm">
                                        <span>{edu.school}</span>
                                        <span>{edu.startDate} - {edu.endDate}</span>
                                    </div>
                                    <div className="text-sm">{edu.degree}</div>
                                    <div className="text-xs text-gray-600">{edu.location}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {skills.length > 0 && (
                    <div>
                        <h2 className="font-bold text-lg mb-2">Skills</h2>
                        <div className="text-sm">
                            {skills.map(s => (
                                <div key={s.id} className="mb-1">
                                    <span className="font-semibold">{s.category}:</span> {s.items.join(', ')}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {projects.length > 0 && (
                    <div>
                        <h2 className="font-bold text-lg mb-2">Projects</h2>
                        <div className="space-y-3">
                            {projects.map(p => (
                                <div key={p.id}>
                                    <div className="text-sm font-semibold">{p.name} <span className="font-normal text-xs text-gray-500">[{p.link}]</span></div>
                                    <p className="text-sm">{p.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
