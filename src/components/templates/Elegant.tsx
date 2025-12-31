import React from 'react';
import { ResumeData } from '@/types/resume';

interface TemplateProps {
    data: ResumeData;
}

export const Elegant: React.FC<TemplateProps> = ({ data }) => {
    const { personalInfo, experience, education, skills, projects } = data;

    return (
        <div className="w-full bg-[#fdfbf7] text-[#4a4a4a] p-12 min-h-[1000px] shadow-lg font-serif border-l-[12px] border-[#c5a47e]">
            <header className="mb-10 flex justify-between items-end border-b border-[#e5e5e5] pb-6">
                <div className="flex items-center gap-6">
                    {personalInfo.profilePicture && (
                        <img
                            src={personalInfo.profilePicture}
                            alt="Profile"
                            className="w-24 h-24 rounded-full object-cover border border-[#c5a47e]"
                        />
                    )}
                    <div>
                        <h1 className="text-4xl text-[#2c2c2c] mb-2 tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>{personalInfo.fullName}</h1>
                        <p className="text-[#c5a47e] uppercase tracking-widest text-sm font-semibold">Resume</p>
                    </div>
                </div>
                <div className="text-right text-sm space-y-1 text-[#666]">
                    <p>{personalInfo.email}</p>
                    <p>{personalInfo.phone}</p>
                    <p>{personalInfo.location}</p>
                </div>
            </header>

            <div className="grid grid-cols-[2fr_1fr] gap-10">
                <div className="space-y-8">
                    <section>
                        <h2 className="text-[#c5a47e] font-bold uppercase tracking-widest text-xs mb-4">Profile</h2>
                        <p className="text-sm leading-7">{personalInfo.summary}</p>
                    </section>

                    {experience.length > 0 && (
                        <section>
                            <h2 className="text-[#c5a47e] font-bold uppercase tracking-widest text-xs mb-6">Experience</h2>
                            <div className="space-y-8">
                                {experience.map(exp => (
                                    <div key={exp.id}>
                                        <h3 className="text-lg text-[#2c2c2c] mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>{exp.position}</h3>
                                        <div className="text-xs font-bold uppercase tracking-wider text-[#999] mb-3">{exp.company} | {exp.startDate} - {exp.current ? "Present" : exp.endDate}</div>
                                        <p className="text-sm leading-6">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {projects.length > 0 && (
                        <section>
                            <h2 className="text-[#c5a47e] font-bold uppercase tracking-widest text-xs mb-6">Key Projects</h2>
                            <div className="space-y-4">
                                {projects.map(proj => (
                                    <div key={proj.id}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="font-bold text-[#2c2c2c] text-sm">{proj.name}</h3>
                                            <span className="text-xs text-[#c5a47e]">{proj.link}</span>
                                        </div>
                                        <p className="text-sm leading-6">{proj.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                <div className="space-y-8">
                    {education.length > 0 && (
                        <section>
                            <h2 className="text-[#c5a47e] font-bold uppercase tracking-widest text-xs mb-6">Education</h2>
                            <div className="space-y-6">
                                {education.map(edu => (
                                    <div key={edu.id}>
                                        <div className="text-sm font-bold text-[#2c2c2c]">{edu.school}</div>
                                        <div className="text-xs text-[#666] mb-1">{edu.startDate} - {edu.endDate}</div>
                                        <div className="text-sm italic">{edu.degree}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {skills.length > 0 && (
                        <section>
                            <h2 className="text-[#c5a47e] font-bold uppercase tracking-widest text-xs mb-6">Skills</h2>
                            <div className="space-y-4">
                                {skills.map(group => (
                                    <div key={group.id}>
                                        <div className="text-xs font-bold uppercase mb-2 text-[#2c2c2c]">{group.category}</div>
                                        <div className="text-sm leading-6">{group.items.join(', ')}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    <section>
                        <h2 className="text-[#c5a47e] font-bold uppercase tracking-widest text-xs mb-6">Connect</h2>
                        <div className="space-y-2 text-sm">
                            {personalInfo.linkedin && <a href={`https://${personalInfo.linkedin}`} className="block hover:text-[#c5a47e]">LinkedIn</a>}
                            {personalInfo.website && <a href={`https://${personalInfo.website}`} className="block hover:text-[#c5a47e]">Portfolio</a>}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};
