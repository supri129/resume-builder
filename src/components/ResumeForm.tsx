import React, { useState } from 'react';
import { useResume } from '@/context/ResumeContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Plus, Trash2, Sparkles } from 'lucide-react';
import { dummyData } from '@/utils/dummyData';
import { Checkbox } from '@/components/ui/checkbox';

const ResumeForm = () => {
    const { resumeData, setResumeData } = useResume();

    const handlePersonalInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setResumeData((prev) => ({
            ...prev,
            personalInfo: { ...prev.personalInfo, [name]: value },
        }));
    };

    // Generic handler for array items (Experience, Education, etc.)
    const handleArrayChange = (
        section: 'experience' | 'education' | 'projects',
        index: number,
        field: string,
        value: any
    ) => {
        setResumeData((prev) => {
            const newArray = [...prev[section]];
            // @ts-ignore - dynamic access is tricky with strict TS, safely handled by generic
            newArray[index] = { ...newArray[index], [field]: value };
            return { ...prev, [section]: newArray };
        });
    };

    const addItem = (section: 'experience' | 'education' | 'projects' | 'skills') => {
        setResumeData((prev) => {
            const id = Math.random().toString(36).substr(2, 9);
            let newItem: any;

            switch (section) {
                case 'experience':
                    newItem = {
                        id,
                        company: '',
                        position: '',
                        location: '',
                        startDate: '',
                        endDate: '',
                        current: false,
                        description: '',
                    };
                    break;
                case 'education':
                    newItem = {
                        id,
                        school: '',
                        degree: '',
                        location: '',
                        startDate: '',
                        endDate: '',
                        description: '',
                    };
                    break;
                case 'projects':
                    newItem = {
                        id,
                        name: '',
                        link: '',
                        description: '',
                    };
                    break;
                case 'skills':
                    newItem = {
                        id,
                        category: 'New Category',
                        items: [],
                    };
                    break;
                default:
                    return prev;
            }

            return {
                ...prev,
                [section]: [...prev[section], newItem],
            };
        });
    };

    const removeItem = (section: 'experience' | 'education' | 'projects' | 'skills', index: number) => {
        setResumeData((prev) => {
            const newArray = [...prev[section]];
            newArray.splice(index, 1);
            return { ...prev, [section]: newArray };
        });
    };

    const addSkillItem = (skillIndex: number, item: string) => {
        if (!item.trim()) return;
        setResumeData((prev) => {
            const newSkills = [...prev.skills];
            newSkills[skillIndex] = {
                ...newSkills[skillIndex],
                items: [...newSkills[skillIndex].items, item.trim()]
            };
            return { ...prev, skills: newSkills };
        });
    };

    const removeSkillItem = (skillIndex: number, itemIndex: number) => {
        setResumeData((prev) => {
            const newSkills = [...prev.skills];
            const newItems = [...newSkills[skillIndex].items];
            newItems.splice(itemIndex, 1);
            newSkills[skillIndex] = { ...newSkills[skillIndex], items: newItems };
            return { ...prev, skills: newSkills };
        });
    };




    return (
        <div className="space-y-6 glass-panel p-6 rounded-xl text-gray-200">
            <div className="space-y-2 border-l-4 border-[var(--neon-pink)] pl-4">
                <h2 className="text-2xl font-bold tracking-tight text-white">Edit Resume</h2>
                <div className="flex justify-between items-center w-full">
                    <p className="text-gray-400 text-sm">Enter the details below. The preview updates instantly.</p>
                    <Button
                        onClick={() => setResumeData(dummyData)}
                        variant="outline"
                        size="sm"
                        className="border-[var(--neon-blue)] text-[var(--neon-blue)] hover:bg-[var(--neon-blue)]/10 text-xs gap-2"
                    >
                        <Sparkles className="w-3 h-3" /> Load Dummy Data
                    </Button>
                </div>
            </div>

            <Accordion type="single" collapsible defaultValue="personal-info" className="w-full space-y-4">

                {/* Personal Info */}
                <AccordionItem value="personal-info" className="border border-white/10 rounded-lg overflow-hidden bg-black/20">
                    <AccordionTrigger className="px-4 py-3 hover:bg-white/5 hover:text-[var(--neon-blue)] transition-colors text-lg font-semibold">
                        Personal Information
                    </AccordionTrigger>
                    <AccordionContent className="p-4 space-y-4 bg-black/40">
                        <div className="flex flex-col items-center mb-6">
                            <label htmlFor="profilePic" className="cursor-pointer group relative w-24 h-24 rounded-full overflow-hidden border-2 border-[var(--neon-blue)] shadow-[0_0_10px_var(--neon-blue)] bg-black/50 hover:shadow-[0_0_20px_var(--neon-blue)] transition-all">
                                {resumeData.personalInfo.profilePicture ? (
                                    <img src={resumeData.personalInfo.profilePicture} alt="Profile" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="flex items-center justify-center h-full text-[var(--neon-blue)] group-hover:scale-110 transition-transform">
                                        <span className="text-2xl">+</span>
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="text-xs text-white">Upload</span>
                                </div>
                            </label>
                            <input
                                type="file"
                                id="profilePic"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        const reader = new FileReader();
                                        reader.onloadend = () => {
                                            handlePersonalInfoChange({ target: { name: 'profilePicture', value: reader.result } } as any);
                                        };
                                        reader.readAsDataURL(file);
                                    }
                                }}
                            />
                            <span className="text-xs text-gray-500 mt-2">Click to add profile photo</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Full Name</Label>
                                <Input className="bg-white/5 border-white/10 focus:border-[var(--neon-blue)] focus:ring-1 focus:ring-[var(--neon-blue)] text-white placeholder:text-gray-600" id="fullName" name="fullName" value={resumeData.personalInfo.fullName} onChange={handlePersonalInfoChange} placeholder="e.g. John Doe" />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Email</Label>
                                <Input className="bg-white/5 border-white/10 focus:border-[var(--neon-blue)] focus:ring-1 focus:ring-[var(--neon-blue)] text-white placeholder:text-gray-600" id="email" name="email" value={resumeData.personalInfo.email} onChange={handlePersonalInfoChange} placeholder="e.g. john@example.com" />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Phone</Label>
                                <Input className="bg-white/5 border-white/10 focus:border-[var(--neon-blue)] focus:ring-1 focus:ring-[var(--neon-blue)] text-white placeholder:text-gray-600" id="phone" name="phone" value={resumeData.personalInfo.phone} onChange={handlePersonalInfoChange} placeholder="e.g. +1 234 567 890" />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Location</Label>
                                <Input className="bg-white/5 border-white/10 focus:border-[var(--neon-blue)] focus:ring-1 focus:ring-[var(--neon-blue)] text-white placeholder:text-gray-600" id="location" name="location" value={resumeData.personalInfo.location} onChange={handlePersonalInfoChange} placeholder="e.g. New York, NY" />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs uppercase text-gray-500 font-bold tracking-wider">LinkedIn</Label>
                                <Input className="bg-white/5 border-white/10 focus:border-[var(--neon-blue)] focus:ring-1 focus:ring-[var(--neon-blue)] text-white placeholder:text-gray-600" id="linkedin" name="linkedin" value={resumeData.personalInfo.linkedin} onChange={handlePersonalInfoChange} placeholder="linkedin.com/in/..." />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Website</Label>
                                <Input className="bg-white/5 border-white/10 focus:border-[var(--neon-blue)] focus:ring-1 focus:ring-[var(--neon-blue)] text-white placeholder:text-gray-600" id="website" name="website" value={resumeData.personalInfo.website} onChange={handlePersonalInfoChange} placeholder="yourportfolio.com" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Professional Summary</Label>
                            <Textarea className="bg-white/5 border-white/10 focus:border-[var(--neon-blue)] focus:ring-1 focus:ring-[var(--neon-blue)] text-white placeholder:text-gray-600" id="summary" name="summary" value={resumeData.personalInfo.summary} onChange={handlePersonalInfoChange} rows={4} placeholder="Briefly describe your professional background..." />
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Experience */}
                <AccordionItem value="experience" className="border border-white/10 rounded-lg overflow-hidden bg-black/20">
                    <AccordionTrigger className="px-4 py-3 hover:bg-white/5 hover:text-[var(--neon-purple)] transition-colors text-lg font-semibold">
                        Experience
                    </AccordionTrigger>
                    <AccordionContent className="p-4 space-y-6 bg-black/40">
                        {resumeData.experience.map((exp, index) => (
                            <div key={exp.id} className="relative p-4 border border-white/10 rounded-lg bg-white/5 space-y-4 transition-all hover:border-[var(--neon-purple)]/50">
                                <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-red-500 hover:text-red-400 hover:bg-red-950/30" onClick={() => removeItem('experience', index)}>
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label className="text-xs text-gray-400">Company</Label>
                                        <Input className="bg-black/20 border-white/10 text-white" value={exp.company} onChange={(e) => handleArrayChange('experience', index, 'company', e.target.value)} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-xs text-gray-400">Position</Label>
                                        <Input className="bg-black/20 border-white/10 text-white" value={exp.position} onChange={(e) => handleArrayChange('experience', index, 'position', e.target.value)} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-xs text-gray-400">Start Date</Label>
                                        <Input className="bg-black/20 border-white/10 text-white" value={exp.startDate} onChange={(e) => handleArrayChange('experience', index, 'startDate', e.target.value)} />
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center">
                                            <Label className="text-xs text-gray-400">End Date</Label>
                                            <div className="flex items-center space-x-2">
                                                <Checkbox
                                                    id={`current-${exp.id}`}
                                                    checked={exp.current}
                                                    onCheckedChange={(checked) => handleArrayChange('experience', index, 'current', !!checked)}
                                                    className="border-white/20 data-[state=checked]:bg-[var(--neon-purple)]"
                                                />
                                                <Label htmlFor={`current-${exp.id}`} className="text-[10px] text-gray-500 uppercase cursor-pointer">Current</Label>
                                            </div>
                                        </div>
                                        <Input
                                            className="bg-black/20 border-white/10 text-white disabled:opacity-50"
                                            value={exp.endDate}
                                            onChange={(e) => handleArrayChange('experience', index, 'endDate', e.target.value)}
                                            disabled={exp.current}
                                            placeholder={exp.current ? "Present" : ""}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs text-gray-400">Description</Label>
                                    <Textarea className="bg-black/20 border-white/10 text-white" value={exp.description} onChange={(e) => handleArrayChange('experience', index, 'description', e.target.value)} rows={3} />
                                </div>
                            </div>
                        ))}
                        <Button variant="outline" className="w-full border-dashed border-[var(--neon-purple)] text-[var(--neon-purple)] hover:bg-[var(--neon-purple)] hover:text-white transition-all duration-300" onClick={() => addItem('experience')}>
                            <Plus className="w-4 h-4 mr-2" /> Add Experience
                        </Button>
                    </AccordionContent>
                </AccordionItem>

                {/* Education */}
                <AccordionItem value="education" className="border border-white/10 rounded-lg overflow-hidden bg-black/20">
                    <AccordionTrigger className="px-4 py-3 hover:bg-white/5 hover:text-[var(--neon-green)] transition-colors text-lg font-semibold">
                        Education
                    </AccordionTrigger>
                    <AccordionContent className="p-4 space-y-6 bg-black/40">
                        {resumeData.education.map((edu, index) => (
                            <div key={edu.id} className="relative p-4 border border-white/10 rounded-lg bg-white/5 space-y-4 transition-all hover:border-[var(--neon-green)]/50">
                                <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-red-500 hover:text-red-400 hover:bg-red-950/30" onClick={() => removeItem('education', index)}>
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label className="text-xs text-gray-400">School/University</Label>
                                        <Input className="bg-black/20 border-white/10 text-white" value={edu.school} onChange={(e) => handleArrayChange('education', index, 'school', e.target.value)} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-xs text-gray-400">Degree</Label>
                                        <Input className="bg-black/20 border-white/10 text-white" value={edu.degree} onChange={(e) => handleArrayChange('education', index, 'degree', e.target.value)} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-xs text-gray-400">Location</Label>
                                        <Input className="bg-black/20 border-white/10 text-white" value={edu.location} onChange={(e) => handleArrayChange('education', index, 'location', e.target.value)} />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label className="text-xs text-gray-400">Start Date</Label>
                                            <Input className="bg-black/20 border-white/10 text-white" value={edu.startDate} onChange={(e) => handleArrayChange('education', index, 'startDate', e.target.value)} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-xs text-gray-400">End Date</Label>
                                            <Input className="bg-black/20 border-white/10 text-white" value={edu.endDate} onChange={(e) => handleArrayChange('education', index, 'endDate', e.target.value)} />
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs text-gray-400">Description</Label>
                                    <Textarea className="bg-black/20 border-white/10 text-white" value={edu.description} onChange={(e) => handleArrayChange('education', index, 'description', e.target.value)} rows={2} />
                                </div>
                            </div>
                        ))}
                        <Button variant="outline" className="w-full border-dashed border-[var(--neon-green)] text-[var(--neon-green)] hover:bg-[var(--neon-green)] hover:text-white transition-all duration-300" onClick={() => addItem('education')}>
                            <Plus className="w-4 h-4 mr-2" /> Add Education
                        </Button>
                    </AccordionContent>
                </AccordionItem>

                {/* Projects */}
                <AccordionItem value="projects" className="border border-white/10 rounded-lg overflow-hidden bg-black/20">
                    <AccordionTrigger className="px-4 py-3 hover:bg-white/5 hover:text-[var(--neon-yellow)] transition-colors text-lg font-semibold">
                        Projects
                    </AccordionTrigger>
                    <AccordionContent className="p-4 space-y-6 bg-black/40">
                        {resumeData.projects.map((proj, index) => (
                            <div key={proj.id} className="relative p-4 border border-white/10 rounded-lg bg-white/5 space-y-4 transition-all hover:border-[var(--neon-yellow)]/50">
                                <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-red-500 hover:text-red-400 hover:bg-red-950/30" onClick={() => removeItem('projects', index)}>
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label className="text-xs text-gray-400">Project Name</Label>
                                        <Input className="bg-black/20 border-white/10 text-white" value={proj.name} onChange={(e) => handleArrayChange('projects', index, 'name', e.target.value)} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-xs text-gray-400">Link</Label>
                                        <Input className="bg-black/20 border-white/10 text-white" value={proj.link} onChange={(e) => handleArrayChange('projects', index, 'link', e.target.value)} />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs text-gray-400">Description</Label>
                                    <Textarea className="bg-black/20 border-white/10 text-white" value={proj.description} onChange={(e) => handleArrayChange('projects', index, 'description', e.target.value)} rows={3} />
                                </div>
                            </div>
                        ))}
                        <Button variant="outline" className="w-full border-dashed border-[var(--neon-yellow)] text-[var(--neon-yellow)] hover:bg-[var(--neon-yellow)] hover:text-white transition-all duration-300" onClick={() => addItem('projects')}>
                            <Plus className="w-4 h-4 mr-2" /> Add Project
                        </Button>
                    </AccordionContent>
                </AccordionItem>

                {/* Skills */}
                <AccordionItem value="skills" className="border border-white/10 rounded-lg overflow-hidden bg-black/20">
                    <AccordionTrigger className="px-4 py-3 hover:bg-white/5 hover:text-cyan-400 transition-colors text-lg font-semibold">
                        Skills
                    </AccordionTrigger>
                    <AccordionContent className="p-4 space-y-6 bg-black/40">
                        {resumeData.skills.map((skill, index) => (
                            <div key={skill.id} className="relative p-4 border border-white/10 rounded-lg bg-white/5 space-y-4 transition-all hover:border-cyan-400/50">
                                <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-red-500 hover:text-red-400 hover:bg-red-950/30" onClick={() => removeItem('skills', index)}>
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                                <div className="space-y-2">
                                    <Label className="text-xs text-gray-400">Category Name</Label>
                                    <Input
                                        className="bg-black/20 border-white/10 text-white"
                                        value={skill.category}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            setResumeData(prev => {
                                                const newSkills = [...prev.skills];
                                                newSkills[index] = { ...newSkills[index], category: val };
                                                return { ...prev, skills: newSkills };
                                            });
                                        }}
                                        placeholder="e.g. Frontend, Tools, Languages"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs text-gray-400">Skills List</Label>
                                    <div className="flex flex-wrap gap-2 mb-2 min-h-[2rem]">
                                        {skill.items.map((item, itemIdx) => (
                                            <div key={itemIdx} className="bg-white/10 hover:bg-white/20 text-white px-2 py-1 rounded-md text-sm flex items-center gap-1 transition-colors">
                                                {item}
                                                <button onClick={() => removeSkillItem(index, itemIdx)} className="hover:text-red-400 ml-1">×</button>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex gap-2">
                                        <Input
                                            className="bg-black/20 border-white/10 text-white flex-1"
                                            placeholder="Type a skill and press Enter"
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    e.preventDefault();
                                                    addSkillItem(index, e.currentTarget.value);
                                                    e.currentTarget.value = '';
                                                }
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                        <Button variant="outline" className="w-full border-dashed border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-white transition-all duration-300" onClick={() => addItem('skills')}>
                            <Plus className="w-4 h-4 mr-2" /> Add Skill Category
                        </Button>
                    </AccordionContent>
                </AccordionItem>

            </Accordion>
        </div>
    );
};

export default ResumeForm;
