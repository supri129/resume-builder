import React from 'react';
import { ResumeData } from '@/types/resume';

interface TemplateProps {
    data: ResumeData;
}

export const Executive: React.FC<TemplateProps> = ({ data }) => {
    const { personalInfo, experience, education, skills, projects } = data;

    return (
        <div className="w-full bg-[#f8f9fa] text-slate-800 min-h-[1000px] shadow-lg flex flex-col">
            <header className="bg-slate-800 text-white p-10">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-4xl font-serif tracking-wide mb-2">{personalInfo.fullName}</h1>
                        <p className="text-slate-300 text-lg mb-6 max-w-2xl">{personalInfo.summary}</p>
                    </div>
                    {personalInfo.profilePicture && (
                        <img
                            src={personalInfo.profilePicture}
                            alt="Profile"
                            className="w-28 h-28 rounded-md object-cover border-2 border-slate-600"
                        />
                    )}
                </div>

                <div className="flex flex-wrap gap-6 text-sm text-slate-400 border-t border-slate-700 pt-6">
                    <div className="flex items-center gap-2">
                        <span>📧</span> {personalInfo.email}
                    </div>
                    <div className="flex items-center gap-2">
                        <span>📱</span> {personalInfo.phone}
                    </div>
                    <div className="flex items-center gap-2">
                        <span>📍</span> {personalInfo.location}
                    </div>
                    {personalInfo.linkedin && (
                        <div className="flex items-center gap-2">
                            <span>💼</span> {personalInfo.linkedin}
                        </div>
                    )}
                </div>
            </header>

            <div className="p-10 grid grid-cols-3 gap-10 flex-1">
                {/* Main Column */}
                <div className="col-span-2 space-y-10">
                    {experience.length > 0 && (
                        <section>
                            <h2 className="text-xl font-bold text-slate-800 border-b-2 border-slate-200 pb-2 mb-6 tracking-tight">EXPERIENCE</h2>
                            <div className="space-y-8">
                                {experience.map(exp => (
                                    <div key={exp.id}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="text-lg font-bold text-slate-700">{exp.position}</h3>
                                            <span className="text-sm font-medium text-slate-500">{exp.startDate} - {exp.current ? "Present" : exp.endDate}</span>
                                        </div>
                                        <div className="text-slate-600 font-medium mb-3">{exp.company}, {exp.location}</div>
                                        <p className="text-slate-600 text-sm leading-relaxed">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {projects.length > 0 && (
                        <section>
                            <h2 className="text-xl font-bold text-slate-800 border-b-2 border-slate-200 pb-2 mb-6 tracking-tight">KEY PROJECTS</h2>
                            <div className="grid gap-6">
                                {projects.map(proj => (
                                    <div key={proj.id} className="bg-white p-4 rounded border border-slate-200 shadow-sm">
                                        <h3 className="font-bold text-slate-700 mb-1">{proj.name}</h3>
                                        {proj.link && <div className="text-xs text-blue-600 mb-2">{proj.link}</div>}
                                        <p className="text-sm text-slate-600">{proj.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Side Column */}
                <div className="space-y-10">
                    {education.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold text-slate-800 border-b-2 border-slate-200 pb-2 mb-4 tracking-tight">EDUCATION</h2>
                            <div className="space-y-6">
                                {education.map(edu => (
                                    <div key={edu.id}>
                                        <div className="font-bold text-slate-700 text-sm">{edu.school}</div>
                                        <div className="text-slate-600 text-sm">{edu.degree}</div>
                                        <div className="text-slate-500 text-xs mt-1">{edu.startDate} - {edu.endDate}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {skills.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold text-slate-800 border-b-2 border-slate-200 pb-2 mb-4 tracking-tight">EXPERTISE</h2>
                            <div className="space-y-5">
                                {skills.map(group => (
                                    <div key={group.id}>
                                        <div className="font-bold text-slate-700 text-xs uppercase mb-2">{group.category}</div>
                                        <div className="flex flex-wrap gap-2">
                                            {group.items.map(item => (
                                                <span key={item} className="bg-slate-200 text-slate-700 text-xs px-2 py-1 rounded">{item}</span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};
