import React from 'react';
import { ResumeData } from '@/types/resume';

interface TemplateProps {
    data: ResumeData;
}

export const Modern: React.FC<TemplateProps> = ({ data }) => {
    const { personalInfo, experience, education, skills, projects } = data;

    return (
        <div className="w-full bg-white text-gray-800 p-8 min-h-[1000px] shadow-lg">
            <header className="border-b-2 border-gray-800 pb-4 mb-6 flex justify-between items-start gap-6">
                <div className="flex-1">
                    <h1 className="text-4xl font-bold uppercase tracking-wider text-gray-900">{personalInfo.fullName}</h1>
                    <div className="mt-2 text-sm space-y-1 text-gray-600 flex flex-wrap gap-4">
                        {personalInfo.email && <span>{personalInfo.email}</span>}
                        {personalInfo.phone && <span>{personalInfo.phone}</span>}
                        {personalInfo.location && <span>{personalInfo.location}</span>}
                        {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
                        {personalInfo.website && <span>{personalInfo.website}</span>}
                    </div>
                </div>
                {personalInfo.profilePicture && (
                    <img
                        src={personalInfo.profilePicture}
                        alt="Profile"
                        className="w-24 h-24 rounded-full object-cover border-2 border-gray-900 shadow-md"
                    />
                )}
            </header>

            <section className="mb-6">
                <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
            </section>

            {experience.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-bold uppercase border-b border-gray-300 mb-4 pb-1">Experience</h2>
                    <div className="space-y-4">
                        {experience.map((exp) => (
                            <div key={exp.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-lg">{exp.position}</h3>
                                    <span className="text-sm text-gray-500 whitespace-nowrap">{exp.startDate} - {exp.current ? "Present" : exp.endDate}</span>
                                </div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="font-semibold text-gray-700">{exp.company}</span>
                                    <span className="text-sm text-gray-500 italic">{exp.location}</span>
                                </div>
                                <p className="text-sm text-gray-600 whitespace-pre-line">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {education.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-bold uppercase border-b border-gray-300 mb-4 pb-1">Education</h2>
                    <div className="space-y-4">
                        {education.map((edu) => (
                            <div key={edu.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-lg">{edu.school}</h3>
                                    <span className="text-sm text-gray-500 whitespace-nowrap">{edu.startDate} - {edu.endDate}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-700">{edu.degree}</span>
                                    <span className="text-sm text-gray-500 italic">{edu.location}</span>
                                </div>
                                {edu.description && <p className="text-sm text-gray-600 mt-1">{edu.description}</p>}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {skills.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-bold uppercase border-b border-gray-300 mb-4 pb-1">Skills</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {skills.map(skillGroup => (
                            <div key={skillGroup.id}>
                                <h3 className="font-semibold text-gray-800 mb-1">{skillGroup.category}</h3>
                                <p className="text-sm text-gray-600">{skillGroup.items.join(', ')}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {projects.length > 0 && (
                <section>
                    <h2 className="text-xl font-bold uppercase border-b border-gray-300 mb-4 pb-1">Projects</h2>
                    <div className="space-y-3">
                        {projects.map(project => (
                            <div key={project.id}>
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-bold text-gray-800">{project.name}</h3>
                                    {project.link && <a href={`https://${project.link}`} target="_blank" rel="noreferrer" className="text-blue-600 text-sm hover:underline">{project.link}</a>}
                                </div>
                                <p className="text-sm text-gray-600">{project.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

        </div>
    );
};
