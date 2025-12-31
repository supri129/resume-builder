import React from 'react';
import { ResumeData } from '@/types/resume';

interface TemplateProps {
    data: ResumeData;
}

export const Classic: React.FC<TemplateProps> = ({ data }) => {
    const { personalInfo, experience, education, skills, projects } = data;

    return (
        <div className="w-full bg-white text-gray-900 p-12 min-h-[1000px] shadow-lg font-serif">
            <div className="text-center mb-8">
                {personalInfo.profilePicture && (
                    <img
                        src={personalInfo.profilePicture}
                        alt="Profile"
                        className="w-28 h-28 mx-auto mb-4 border border-gray-400 p-1"
                    />
                )}
                <h1 className="text-3xl font-bold uppercase tracking-widest mb-4 border-b-2 border-gray-900 inline-block pb-2">{personalInfo.fullName}</h1>
                <div className="text-sm text-gray-700 space-y-1">
                    <p>{personalInfo.location} | {personalInfo.phone} | {personalInfo.email}</p>
                    {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
                    {personalInfo.website && <span> | {personalInfo.website}</span>}
                </div>
            </div>

            <div className="space-y-6">
                {/* Summary */}
                <section>
                    <h2 className="text-center font-bold text-sm uppercase tracking-widest mb-3 bg-gray-100 py-1">Professional Profile</h2>
                    <p className="text-justify text-sm leading-relaxed">{personalInfo.summary}</p>
                </section>

                {/* Experience */}
                {experience.length > 0 && (
                    <section>
                        <h2 className="text-center font-bold text-sm uppercase tracking-widest mb-4 bg-gray-100 py-1">Work Experience</h2>
                        <div className="space-y-5">
                            {experience.map(exp => (
                                <div key={exp.id}>
                                    <div className="flex justify-between font-bold text-sm mb-1">
                                        <span>{exp.company}, {exp.location}</span>
                                        <span>{exp.startDate} - {exp.current ? "Present" : exp.endDate}</span>
                                    </div>
                                    <div className="italic text-sm mb-2">{exp.position}</div>
                                    <ul className="list-disc list-outside ml-4 text-sm space-y-1">
                                        <li className="pl-1">{exp.description}</li>
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Education */}
                {education.length > 0 && (
                    <section>
                        <h2 className="text-center font-bold text-sm uppercase tracking-widest mb-4 bg-gray-100 py-1">Education</h2>
                        <div className="space-y-3">
                            {education.map(edu => (
                                <div key={edu.id}>
                                    <div className="flex justify-between font-bold text-sm">
                                        <span>{edu.school}, {edu.location}</span>
                                        <span>{edu.startDate} - {edu.endDate}</span>
                                    </div>
                                    <div className="italic text-sm">{edu.degree}</div>
                                    {edu.description && <div className="text-sm mt-1">{edu.description}</div>}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Skills - Simple List */}
                {skills.length > 0 && (
                    <section>
                        <h2 className="text-center font-bold text-sm uppercase tracking-widest mb-4 bg-gray-100 py-1">Skills</h2>
                        <div className="text-sm text-center">
                            {skills.map(s => (
                                <div key={s.id} className="mb-1">
                                    <span className="font-bold">{s.category}:</span> {s.items.join(', ')}
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};
