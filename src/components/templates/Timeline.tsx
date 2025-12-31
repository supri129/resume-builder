import React from 'react';
import { ResumeData } from '@/types/resume';

interface TemplateProps {
    data: ResumeData;
}

export const Timeline: React.FC<TemplateProps> = ({ data }) => {
    const { personalInfo, experience, education, skills, projects } = data;

    return (
        <div className="w-full bg-[#fcfcfc] text-[#333] min-h-[1000px] shadow-lg font-sans relative">
            <div className="bg-[#2c3e50] h-32 w-full absolute top-0 left-0 z-0"></div>

            <div className="relative z-10 px-10 pt-10">
                <header className="bg-white p-8 shadow-md rounded-lg mb-10 flex flex-col md:flex-row justify-between items-center relative overflow-hidden">
                    <div className="flex items-center gap-6 relative z-10">
                        {personalInfo.profilePicture && (
                            <img
                                src={personalInfo.profilePicture}
                                alt="Profile"
                                className="w-24 h-24 rounded-full object-cover border-4 border-[#2c3e50]"
                            />
                        )}
                        <div>
                            <h1 className="text-3xl font-bold text-[#2c3e50] mb-2">{personalInfo.fullName}</h1>
                            <p className="text-[#7f8c8d] max-w-lg">{personalInfo.summary}</p>
                        </div>
                    </div>
                    <div className="mt-4 md:mt-0 text-right text-sm text-[#7f8c8d] space-y-1">
                        <p>{personalInfo.email}</p>
                        <p>{personalInfo.phone}</p>
                        <p>{personalInfo.location}</p>
                        {personalInfo.linkedin && <p>{personalInfo.linkedin}</p>}
                        {personalInfo.website && <p>{personalInfo.website}</p>}
                    </div>
                </header>

                <div className="grid grid-cols-[1fr_2px_1fr] gap-8">
                    <div className="space-y-12 py-4">
                        {/* Left Column Content (e.g., Experience) */}
                        {experience.length > 0 && (
                            <section>
                                <h2 className="text-xl font-bold text-[#e74c3c] mb-6 text-right">Experience</h2>
                                <div className="space-y-8">
                                    {experience.map(exp => (
                                        <div key={exp.id} className="text-right relative">
                                            <div className="absolute top-1 -right-[41px] w-4 h-4 bg-[#e74c3c] rounded-full border-4 border-white z-10"></div>
                                            <h3 className="font-bold text-[#2c3e50]">{exp.position}</h3>
                                            <div className="text-sm font-semibold text-[#34495e]">{exp.company}</div>
                                            <div className="text-xs text-[#95a5a6] mb-2">{exp.startDate} - {exp.current ? "Present" : exp.endDate}</div>
                                            <p className="text-sm text-[#7f8c8d]">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Central Line */}
                    <div className="bg-[#bdc3c7] w-[2px] h-full relative">
                        {/* Dots handled in individual items */}
                    </div>

                    <div className="space-y-12 py-4">
                        {/* Right Column Content (e.g., Education, Projects, Skills) */}

                        {education.length > 0 && (
                            <section>
                                <h2 className="text-xl font-bold text-[#3498db] mb-6 text-left">Education</h2>
                                <div className="space-y-8">
                                    {education.map(edu => (
                                        <div key={edu.id} className="text-left relative">
                                            <div className="absolute top-1 -left-[41px] w-4 h-4 bg-[#3498db] rounded-full border-4 border-white z-10"></div>
                                            <h3 className="font-bold text-[#2c3e50]">{edu.school}</h3>
                                            <div className="text-sm font-semibold text-[#34495e]">{edu.degree}</div>
                                            <div className="text-xs text-[#95a5a6]">{edu.startDate} - {edu.endDate}</div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {projects.length > 0 && (
                            <section>
                                <h2 className="text-xl font-bold text-[#f1c40f] mb-6 text-left">Projects</h2>
                                <div className="space-y-6">
                                    {projects.map(proj => (
                                        <div key={proj.id} className="text-left relative">
                                            <div className="absolute top-1 -left-[41px] w-4 h-4 bg-[#f1c40f] rounded-full border-4 border-white z-10"></div>
                                            <h3 className="font-bold text-[#2c3e50]">{proj.name}</h3>
                                            {proj.link && <div className="text-xs text-[#3498db] mb-1">{proj.link}</div>}
                                            <p className="text-sm text-[#7f8c8d]">{proj.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {skills.length > 0 && (
                            <section>
                                <h2 className="text-xl font-bold text-[#9b59b6] mb-6 text-left">Skills</h2>
                                <div className="text-left relative pl-0">
                                    <div className="absolute top-1 -left-[41px] w-4 h-4 bg-[#9b59b6] rounded-full border-4 border-white z-10"></div>
                                    <div className="space-y-4">
                                        {skills.map(group => (
                                            <div key={group.id}>
                                                <div className="font-bold text-[#2c3e50] text-sm">{group.category}</div>
                                                <div className="text-sm text-[#7f8c8d]">{group.items.join(', ')}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </section>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
