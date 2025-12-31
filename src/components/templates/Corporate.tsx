import React from 'react';
import { ResumeData } from '@/types/resume';

interface TemplateProps {
    data: ResumeData;
}

export const Corporate: React.FC<TemplateProps> = ({ data }) => {
    const { personalInfo, experience, education, skills, projects } = data;

    return (
        <div className="w-full bg-white text-gray-800 min-h-[1000px] shadow-lg font-serif">
            <header className="bg-[#0f172a] text-white p-12">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-4xl font-bold uppercase tracking-widest mb-4">{personalInfo.fullName}</h1>
                        <div className="flex flex-wrap gap-6 text-sm text-gray-300">
                            <span>{personalInfo.location}</span>
                            <span className="text-gray-500">|</span>
                            <span>{personalInfo.email}</span>
                            <span className="text-gray-500">|</span>
                            <span>{personalInfo.phone}</span>
                        </div>
                    </div>
                    {personalInfo.profilePicture && (
                        <img
                            src={personalInfo.profilePicture}
                            alt="Profile"
                            className="w-28 h-28 object-cover border-4 border-white/10"
                        />
                    )}
                </div>
                {personalInfo.summary && <p className="mt-8 text-gray-300 leading-relaxed max-w-3xl">{personalInfo.summary}</p>}
            </header>

            <div className="p-12 grid grid-cols-[1fr_250px] gap-12">
                <div className="space-y-10">
                    {experience.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold text-[#0f172a] uppercase border-b-2 border-[#0f172a] pb-2 mb-6">Experience</h2>
                            <div className="space-y-8">
                                {experience.map(exp => (
                                    <div key={exp.id}>
                                        <div className="flex justify-between items-baseline mb-2">
                                            <h3 className="text-xl font-bold text-gray-900">{exp.position}</h3>
                                            <span className="text-sm font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded">{exp.startDate} - {exp.current ? "Present" : exp.endDate}</span>
                                        </div>
                                        <div className="text-lg text-[#334155] font-medium mb-3">{exp.company}, {exp.location}</div>
                                        <p className="text-gray-700 leading-relaxed">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {projects.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold text-[#0f172a] uppercase border-b-2 border-[#0f172a] pb-2 mb-6">Projects</h2>
                            <div className="space-y-6">
                                {projects.map(proj => (
                                    <div key={proj.id}>
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-lg font-bold text-gray-900">{proj.name}</h3>
                                            {proj.link && <a href={`https://${proj.link}`} className="text-sm text-blue-700 hover:underline">{proj.link}</a>}
                                        </div>
                                        <p className="text-gray-700 leading-relaxed">{proj.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                <div className="space-y-10">
                    {education.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold text-[#0f172a] uppercase border-b-2 border-[#0f172a] pb-2 mb-6">Education</h2>
                            <div className="space-y-6">
                                {education.map(edu => (
                                    <div key={edu.id}>
                                        <div className="font-bold text-gray-900">{edu.school}</div>
                                        <div className="text-sm text-gray-600 mb-1">{edu.degree}</div>
                                        <div className="text-xs text-gray-500 italic">{edu.startDate} - {edu.endDate}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {skills.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold text-[#0f172a] uppercase border-b-2 border-[#0f172a] pb-2 mb-6">Skills</h2>
                            <div className="space-y-6">
                                {skills.map(group => (
                                    <div key={group.id}>
                                        <h3 className="font-bold text-gray-800 text-sm mb-2">{group.category}</h3>
                                        <div className="flex flex-col gap-1">
                                            {group.items.map(item => (
                                                <span key={item} className="text-sm text-gray-600 border-b border-gray-100 pb-1">{item}</span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {(personalInfo.linkedin || personalInfo.website) && (
                        <section>
                            <h2 className="text-lg font-bold text-[#0f172a] uppercase border-b-2 border-[#0f172a] pb-2 mb-6">Social</h2>
                            <div className="space-y-2 text-sm">
                                {personalInfo.linkedin && <div className="break-words">{personalInfo.linkedin}</div>}
                                {personalInfo.website && <div className="break-words">{personalInfo.website}</div>}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};
