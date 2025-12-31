import React from 'react';
import { ResumeData } from '@/types/resume';

interface TemplateProps {
    data: ResumeData;
}

export const Bold: React.FC<TemplateProps> = ({ data }) => {
    const { personalInfo, experience, education, skills, projects } = data;

    return (
        <div className="w-full bg-white text-black min-h-[1000px] shadow-lg font-sans">
            <header className="bg-black text-white p-12 text-center">
                {personalInfo.profilePicture && (
                    <img
                        src={personalInfo.profilePicture}
                        alt="Profile"
                        className="w-32 h-32 rounded-full object-cover mx-auto mb-6 border-4 border-white"
                    />
                )}
                <h1 className="text-6xl font-black uppercase tracking-tighter mb-4">{personalInfo.fullName}</h1>
                <p className="text-xl font-light text-gray-300 track-wide mb-8">{personalInfo.location}</p>
                <div className="flex justify-center gap-6 text-sm font-bold uppercase tracking-widest">
                    {personalInfo.email && <span className="border-b-2 border-transparent hover:border-white transition-colors">{personalInfo.email}</span>}
                    {personalInfo.phone && <span className="border-b-2 border-transparent hover:border-white transition-colors">{personalInfo.phone}</span>}
                    {personalInfo.linkedin && <span className="border-b-2 border-transparent hover:border-white transition-colors">{personalInfo.linkedin}</span>}
                    {personalInfo.website && <span className="border-b-2 border-transparent hover:border-white transition-colors">{personalInfo.website}</span>}
                </div>
            </header>

            <div className="p-12">
                <section className="mb-12">
                    <p className="text-2xl font-light leading-relaxed text-gray-800 border-l-4 border-black pl-6">{personalInfo.summary}</p>
                </section>

                <div className="grid grid-cols-2 gap-12">
                    <div>
                        {experience.length > 0 && (
                            <section className="mb-10">
                                <h2 className="text-4xl font-black uppercase mb-8">Work</h2>
                                <div className="space-y-8">
                                    {experience.map(exp => (
                                        <div key={exp.id} className="border-t-4 border-black pt-4">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="text-xl font-bold">{exp.position}</h3>
                                                <span className="font-bold whitespace-nowrap">{exp.startDate} / {exp.current ? "Present" : exp.endDate}</span>
                                            </div>
                                            <div className="text-lg font-medium mb-3">{exp.company}</div>
                                            <p className="text-gray-700">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    <div>
                        {education.length > 0 && (
                            <section className="mb-10">
                                <h2 className="text-4xl font-black uppercase mb-8">Edu</h2>
                                <div className="space-y-8">
                                    {education.map(edu => (
                                        <div key={edu.id} className="border-t-4 border-black pt-4">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="text-xl font-bold">{edu.school}</h3>
                                                <span className="font-bold whitespace-nowrap">{edu.startDate} / {edu.endDate}</span>
                                            </div>
                                            <div className="text-lg font-medium text-gray-700">{edu.degree}</div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {skills.length > 0 && (
                            <section>
                                <h2 className="text-4xl font-black uppercase mb-8">Skill</h2>
                                <div className="space-y-6">
                                    {skills.map(group => (
                                        <div key={group.id} className="border-t-4 border-black pt-4">
                                            <h3 className="text-lg font-bold mb-2">{group.category}</h3>
                                            <div className="flex flex-wrap gap-2">
                                                {group.items.map(item => (
                                                    <span key={item} className="bg-black text-white px-3 py-1 text-sm font-bold">{item}</span>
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
        </div>
    );
};
