import React from 'react';
import { ResumeData } from '@/types/resume';

interface TemplateProps {
    data: ResumeData;
}

export const Professional: React.FC<TemplateProps> = ({ data }) => {
    const { personalInfo, experience, education, skills, projects } = data;

    return (
        <div className="w-full bg-white text-gray-800 p-10 min-h-[1000px] shadow-lg font-serif">
            <div className="text-center border-b-2 border-gray-900 pb-6 mb-8">
                {personalInfo.profilePicture && (
                    <img
                        src={personalInfo.profilePicture}
                        alt="Profile"
                        className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-2 border-gray-800"
                    />
                )}
                <h1 className="text-5xl font-bold text-gray-900 mb-2">{personalInfo.fullName}</h1>
                <div className="text-sm flex justify-center gap-4 text-gray-700 font-medium">
                    {personalInfo.email && <span>{personalInfo.email}</span>}
                    {personalInfo.phone && <span>•</span>}
                    {personalInfo.phone && <span>{personalInfo.phone}</span>}
                    {personalInfo.location && <span>•</span>}
                    {personalInfo.location && <span>{personalInfo.location}</span>}
                </div>
                <div className="text-sm flex justify-center gap-4 text-gray-700 mt-1">
                    {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
                    {personalInfo.website && <span>•</span>}
                    {personalInfo.website && <span>{personalInfo.website}</span>}
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {/* Main Content */}
                <div>
                    <section className="mb-6">
                        <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 mb-3 text-gray-800">Professional Summary</h2>
                        <p className="text-gray-700 leading-relaxed text-justify">{personalInfo.summary}</p>
                    </section>

                    {experience.length > 0 && (
                        <section className="mb-6">
                            <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 mb-4 text-gray-800">Work Experience</h2>
                            <div className="space-y-5">
                                {experience.map((exp) => (
                                    <div key={exp.id}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="font-bold text-lg text-gray-900">{exp.company}</h3>
                                            <span className="text-sm text-gray-600 italic">{exp.startDate} – {exp.current ? "Present" : exp.endDate}</span>
                                        </div>
                                        <div className="text-md font-semibold text-gray-700 mb-2">{exp.position}, {exp.location}</div>
                                        <p className="text-sm text-gray-700 leading-relaxed">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {education.length > 0 && (
                        <section className="mb-6">
                            <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 mb-4 text-gray-800">Education</h2>
                            <div className="space-y-4">
                                {education.map((edu) => (
                                    <div key={edu.id}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="font-bold text-lg text-gray-900">{edu.school}</h3>
                                            <span className="text-sm text-gray-600 italic">{edu.startDate} – {edu.endDate}</span>
                                        </div>
                                        <div className="text-md font-medium text-gray-800">{edu.degree}</div>
                                        <div className="text-sm text-gray-600 italic mb-1">{edu.location}</div>
                                        {edu.description && <p className="text-sm text-gray-700">{edu.description}</p>}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {projects.length > 0 && (
                        <section className="mb-6">
                            <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 mb-4 text-gray-800">Projects</h2>
                            <div className="grid grid-cols-1 gap-4">
                                {projects.map(project => (
                                    <div key={project.id}>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="font-bold text-gray-900">{project.name}</h3>
                                            {project.link && <span className="text-xs text-gray-500">({project.link})</span>}
                                        </div>
                                        <p className="text-sm text-gray-700">{project.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {skills.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 mb-4 text-gray-800">Skills</h2>
                            <div className="flex flex-wrap gap-x-8 gap-y-2">
                                {skills.map(skillGroup => (
                                    <div key={skillGroup.id}>
                                        <span className="font-bold text-gray-900 mr-2">{skillGroup.category}:</span>
                                        <span className="text-gray-700">{skillGroup.items.join(', ')}</span>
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
