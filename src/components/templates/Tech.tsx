import React from 'react';
import { ResumeData } from '@/types/resume';

interface TemplateProps {
    data: ResumeData;
}

export const Tech: React.FC<TemplateProps> = ({ data }) => {
    const { personalInfo, experience, education, skills, projects } = data;

    return (
        <div className="w-full bg-[#1e1e1e] text-[#d4d4d4] p-8 min-h-[1000px] font-mono text-sm shadow-lg border-t-4 border-[#007acc]">
            <div className="mb-8">
                <div className="flex justify-between items-start mb-4">
                    <h1 className="text-[#569cd6] text-3xl font-bold mb-2">
                        <span className="text-[#d4d4d4]">&lt;</span>
                        {personalInfo.fullName}
                        <span className="text-[#d4d4d4]"> /&gt;</span>
                    </h1>
                    {personalInfo.profilePicture && (
                        <img
                            src={personalInfo.profilePicture}
                            alt="Profile"
                            className="w-24 h-24 rounded-full object-cover border-2 border-[#569cd6] p-1"
                        />
                    )}
                </div>
                <div className="flex flex-wrap gap-4 text-[#ce9178]">
                    {personalInfo.email && <span>"{personalInfo.email}"</span>}
                    {personalInfo.phone && <span>"{personalInfo.phone}"</span>}
                    {personalInfo.linkedin && <span>"{personalInfo.linkedin}"</span>}
                    {personalInfo.website && <span>"{personalInfo.website}"</span>}
                    {personalInfo.location && <span>"{personalInfo.location}"</span>}
                </div>
            </div>

            <div className="space-y-8">
                <section>
                    <h2 className="text-[#c586c0] font-bold text-lg mb-2">// Summary</h2>
                    <p className="border-l-2 border-[#4ec9b0] pl-4 text-[#9cdcfe]">{personalInfo.summary}</p>
                </section>

                {skills.length > 0 && (
                    <section>
                        <h2 className="text-[#c586c0] font-bold text-lg mb-2">// Skills</h2>
                        <div className="bg-[#252526] p-4 rounded border border-[#3c3c3c]">
                            {skills.map(s => (
                                <div key={s.id} className="mb-2 last:mb-0">
                                    <span className="text-[#4ec9b0] font-bold">const</span> <span className="text-[#dcdcaa]">{s.category.replace(/\s+/g, '')}</span> = [<span className="text-[#ce9178]">{s.items.map(i => `'${i}'`).join(', ')}</span>];
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {experience.length > 0 && (
                    <section>
                        <h2 className="text-[#c586c0] font-bold text-lg mb-2">// Experience</h2>
                        <div className="space-y-6 pl-4 border-l border-[#3c3c3c]">
                            {experience.map(exp => (
                                <div key={exp.id} className="relative">
                                    <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-[#007acc]"></div>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="text-[#dcdcaa] font-bold text-base">{exp.position}</h3>
                                        <span className="text-[#6a9955] text-xs">/* {exp.startDate} - {exp.current ? "Present" : exp.endDate} */</span>
                                    </div>
                                    <div className="text-[#4ec9b0] mb-2">@ {exp.company}</div>
                                    <p className="text-[#808080]">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {projects.length > 0 && (
                    <section>
                        <h2 className="text-[#c586c0] font-bold text-lg mb-2">// Projects</h2>
                        <div className="grid grid-cols-1 gap-4">
                            {projects.map(proj => (
                                <div key={proj.id} className="bg-[#2d2d2d] p-3 rounded">
                                    <div className="flex justify-between">
                                        <h3 className="text-[#9cdcfe] font-bold">{proj.name}</h3>
                                        <a href={`https://${proj.link}`} className="text-[#ce9178] hover:underline text-xs">{proj.link}</a>
                                    </div>
                                    <p className="text-[#808080] mt-1">{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div >
    );
};
