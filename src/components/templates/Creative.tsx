import React from 'react';
import { ResumeData } from '@/types/resume';

interface TemplateProps {
    data: ResumeData;
}

export const Creative: React.FC<TemplateProps> = ({ data }) => {
    const { personalInfo, experience, education, skills, projects } = data;

    return (
        <div className="w-full bg-white text-gray-800 min-h-[1000px] shadow-lg flex">
            {/* Left Sidebar */}
            <aside className="w-1/3 bg-gray-900 text-white p-6 flex flex-col">
                <div className="mb-8">
                    {personalInfo.profilePicture ? (
                        <img
                            src={personalInfo.profilePicture}
                            alt="Profile"
                            className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-2 border-white"
                        />
                    ) : (
                        <div className="w-32 h-32 bg-gray-700 rounded-full mx-auto mb-4 overflow-hidden flex items-center justify-center text-4xl font-bold border-2 border-white">
                            {personalInfo.fullName.charAt(0)}
                        </div>
                    )}
                    <h1 className="text-2xl font-bold text-center tracking-wide mb-2">{personalInfo.fullName}</h1>
                    <p className="text-center text-gray-400 text-sm italic">{personalInfo.email}</p>
                </div>

                <div className="space-y-6">
                    <div>
                        <h3 className="text-gray-400 uppercase text-xs font-bold tracking-widest mb-3 border-b border-gray-700 pb-1">Contact</h3>
                        <div className="text-sm space-y-2 text-gray-300">
                            <p>{personalInfo.phone}</p>
                            <p>{personalInfo.location}</p>
                            <p>{personalInfo.linkedin}</p>
                            <p>{personalInfo.website}</p>
                        </div>
                    </div>

                    {skills.length > 0 && (
                        <div>
                            <h3 className="text-gray-400 uppercase text-xs font-bold tracking-widest mb-3 border-b border-gray-700 pb-1">Skills</h3>
                            <div className="space-y-4">
                                {skills.map(group => (
                                    <div key={group.id}>
                                        <p className="text-sm font-semibold text-white mb-1">{group.category}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {group.items.map(item => (
                                                <span key={item} className="bg-gray-800 px-2 py-1 rounded text-xs text-gray-300 border border-gray-700">{item}</span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {education.length > 0 && (
                        <div>
                            <h3 className="text-gray-400 uppercase text-xs font-bold tracking-widest mb-3 border-b border-gray-700 pb-1">Education</h3>
                            <div className="space-y-4">
                                {education.map(edu => (
                                    <div key={edu.id}>
                                        <div className="text-sm font-bold text-white">{edu.school}</div>
                                        <div className="text-xs text-gray-400">{edu.degree}</div>
                                        <div className="text-xs text-gray-500 italic mt-1">{edu.startDate} - {edu.endDate}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </aside>

            {/* Main Content */}
            <main className="w-2/3 p-10 bg-gray-50">
                <section className="mb-10">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <span className="w-2 h-8 bg-blue-600 rounded-sm"></span>
                        About Me
                    </h2>
                    <p className="text-gray-600 leading-relaxed text-sm">{personalInfo.summary}</p>
                </section>

                {experience.length > 0 && (
                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                            <span className="w-2 h-8 bg-blue-600 rounded-sm"></span>
                            Experience
                        </h2>
                        <div className="space-y-8 border-l-2 border-gray-200 ml-1 pl-6">
                            {experience.map(exp => (
                                <div key={exp.id} className="relative">
                                    <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-blue-600 border-2 border-white"></span>
                                    <h3 className="text-xl font-bold text-gray-800">{exp.position}</h3>
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-blue-600 font-semibold text-sm">{exp.company}</span>
                                        <span className="text-gray-400 text-xs">{exp.startDate} - {exp.current ? "Present" : exp.endDate}</span>
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {projects.length > 0 && (
                    <section>
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                            <span className="w-2 h-8 bg-blue-600 rounded-sm"></span>
                            Projects
                        </h2>
                        <div className="grid gap-4">
                            {projects.map(proj => (
                                <div key={proj.id} className="bg-white p-4 rounded shadow-sm border border-gray-100">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-bold text-gray-800">{proj.name}</h3>
                                        <span className="text-xs text-blue-500">{proj.link}</span>
                                    </div>
                                    <p className="text-sm text-gray-600">{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

            </main>
        </div>
    );
};
