import React from 'react';
import { ResumeData } from '@/types/resume';

interface TemplateProps {
    data: ResumeData;
}

export const Grid: React.FC<TemplateProps> = ({ data }) => {
    const { personalInfo, experience, education, skills, projects } = data;

    return (
        <div className="w-full bg-slate-50 text-slate-800 p-8 min-h-[1000px] shadow-lg font-sans">
            <header className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 mb-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    {personalInfo.profilePicture && (
                        <img
                            src={personalInfo.profilePicture}
                            alt="Profile"
                            className="w-20 h-20 rounded-lg object-cover border border-slate-200"
                        />
                    )}
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">{personalInfo.fullName}</h1>
                        <p className="text-slate-500 mt-1">{personalInfo.location} • {personalInfo.email}</p>
                    </div>
                </div>
                <div className="text-right text-sm">
                    {personalInfo.phone && <p>{personalInfo.phone}</p>}
                    {personalInfo.linkedin && <p className="text-blue-600">{personalInfo.linkedin}</p>}
                    {personalInfo.website && <p className="text-blue-600">{personalInfo.website}</p>}
                </div>
            </header>

            {/* Summary Box */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 mb-6">
                <h2 className="text-sm font-bold uppercase text-slate-400 mb-2">Profile</h2>
                <p className="text-slate-700">{personalInfo.summary}</p>
            </div>

            <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6">
                    {/* Experience Column */}
                    {experience.length > 0 && (
                        <section>
                            <h2 className="flex items-center gap-2 font-bold text-slate-800 mb-4 bg-slate-200 p-2 rounded">
                                <span>Briefcase Icon Place</span> Work Experience
                            </h2>
                            <div className="space-y-4">
                                {experience.map(exp => (
                                    <div key={exp.id} className="bg-white p-4 rounded border border-slate-200">
                                        <h3 className="font-bold text-slate-900">{exp.position}</h3>
                                        <div className="text-sm text-blue-600 font-medium">{exp.company}</div>
                                        <div className="text-xs text-slate-400 mb-2">{exp.startDate} - {exp.current ? "Present" : exp.endDate}</div>
                                        <p className="text-sm text-slate-600">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                <div className="space-y-6">
                    {/* Education & Projects Column */}
                    {education.length > 0 && (
                        <section>
                            <h2 className="flex items-center gap-2 font-bold text-slate-800 mb-4 bg-slate-200 p-2 rounded">
                                <span>Cap Icon Place</span> Education
                            </h2>
                            <div className="space-y-4">
                                {education.map(edu => (
                                    <div key={edu.id} className="bg-white p-4 rounded border border-slate-200">
                                        <h3 className="font-bold text-slate-900">{edu.school}</h3>
                                        <div className="text-sm text-slate-700">{edu.degree}</div>
                                        <div className="text-xs text-slate-400">{edu.startDate} - {edu.endDate}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {projects.length > 0 && (
                        <section>
                            <h2 className="flex items-center gap-2 font-bold text-slate-800 mb-4 bg-slate-200 p-2 rounded">
                                <span>Folder Icon Place</span> Projects
                            </h2>
                            <div className="space-y-4">
                                {projects.map(proj => (
                                    <div key={proj.id} className="bg-white p-4 rounded border border-slate-200">
                                        <h3 className="font-bold text-slate-900">{proj.name}</h3>
                                        {proj.link && <div className="text-xs text-blue-500 mb-1">{proj.link}</div>}
                                        <p className="text-sm text-slate-600">{proj.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {skills.length > 0 && (
                        <section>
                            <h2 className="flex items-center gap-2 font-bold text-slate-800 mb-4 bg-slate-200 p-2 rounded">
                                <span>Star Icon Place</span> Skills
                            </h2>
                            <div className="bg-white p-4 rounded border border-slate-200">
                                {skills.map(group => (
                                    <div key={group.id} className="mb-2 last:mb-0">
                                        <span className="font-bold text-xs uppercase text-slate-500 block mb-1">{group.category}</span>
                                        <div className="flex flex-wrap gap-1">
                                            {group.items.map(item => (
                                                <span key={item} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs">{item}</span>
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
