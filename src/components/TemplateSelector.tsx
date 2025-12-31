import React from 'react';
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface TemplateSelectorProps {
    currentTemplate: string;
    onSelect: (id: string) => void;
}

export const templates = [
    { id: 'modern', name: 'Modern' },
    { id: 'professional', name: 'Professional' },
    { id: 'minimalist', name: 'Minimalist' },
    { id: 'creative', name: 'Creative' },
    { id: 'simple', name: 'Simple' },
    { id: 'executive', name: 'Executive' },
    { id: 'tech', name: 'Tech' },
    { id: 'classic', name: 'Classic' },
    { id: 'elegant', name: 'Elegant' },
    { id: 'bold', name: 'Bold' },
    { id: 'compact', name: 'Compact' },
    { id: 'timeline', name: 'Timeline' },
    { id: 'grid', name: 'Grid' },
    { id: 'corporate', name: 'Corporate' },
    { id: 'designer', name: 'Designer' },
];

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({ currentTemplate, onSelect }) => {
    return (
        <div className="w-full py-4">
            <ScrollArea className="w-full whitespace-nowrap">
                <div className="flex w-max space-x-4 px-4 pb-4">
                    {templates.map((template) => (
                        <Button
                            key={template.id}
                            variant="outline"
                            className={cn(
                                "flex flex-col items-center justify-center w-32 h-20 transition-all duration-300 border-white/20 bg-black/40 hover:bg-white/10 hover:border-[var(--neon-blue)]/50",
                                currentTemplate === template.id ?
                                    "ring-2 ring-[var(--neon-blue)] border-[var(--neon-blue)] shadow-[0_0_15px_rgba(0,243,255,0.4)] bg-black/60 scale-105" :
                                    ""
                            )}
                            onClick={() => onSelect(template.id)}
                        >
                            <span className={cn(
                                "font-semibold text-white",
                                currentTemplate === template.id && "text-[var(--neon-blue)]"
                            )}>{template.name}</span>
                        </Button>
                    ))}
                </div>
                <ScrollBar orientation="horizontal" className="bg-white/10" />
            </ScrollArea>
        </div>
    );
};
