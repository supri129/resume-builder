import React, { useRef, useState, useEffect } from 'react';
import { useResume } from '@/context/ResumeContext';
import { Button } from './ui/button';
import { Download } from 'lucide-react';
import { Modern } from './templates/Modern';
import { Professional } from './templates/Professional';
import { Minimalist } from './templates/Minimalist';
import { Creative } from './templates/Creative';
import { Simple } from './templates/Simple';
import { Executive } from './templates/Executive';
import { Tech } from './templates/Tech';
import { Classic } from './templates/Classic';
import { Elegant } from './templates/Elegant';
import { Bold } from './templates/Bold';
import { Compact } from './templates/Compact';
import { Timeline } from './templates/Timeline';
import { Grid } from './templates/Grid';
import { Corporate } from './templates/Corporate';
import { Designer } from './templates/Designer';

interface ResumePreviewProps {
    selectedTemplate: string;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ selectedTemplate }) => {
    const { resumeData } = useResume();
    const containerRef = useRef<HTMLDivElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(1);

    useEffect(() => {
        const handleResize = () => {
            if (wrapperRef.current) {
                const containerWidth = wrapperRef.current.offsetWidth - 32; // padding
                const paperWidth = 794; // 210mm in pixels (approx)
                const newScale = Math.min(1, containerWidth / paperWidth);
                setScale(newScale);
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const renderTemplate = () => {
        switch (selectedTemplate) {
            case 'modern':
                return <Modern data={resumeData} />;
            case 'professional':
                return <Professional data={resumeData} />;
            case 'minimalist':
                return <Minimalist data={resumeData} />;
            case 'creative':
                return <Creative data={resumeData} />;
            case 'simple':
                return <Simple data={resumeData} />;
            case 'executive':
                return <Executive data={resumeData} />;
            case 'tech':
                return <Tech data={resumeData} />;
            case 'classic':
                return <Classic data={resumeData} />;
            case 'elegant':
                return <Elegant data={resumeData} />;
            case 'bold':
                return <Bold data={resumeData} />;
            case 'compact':
                return <Compact data={resumeData} />;
            case 'timeline':
                return <Timeline data={resumeData} />;
            case 'grid':
                return <Grid data={resumeData} />;
            case 'corporate':
                return <Corporate data={resumeData} />;
            case 'designer':
                return <Designer data={resumeData} />;
            default:
                return <Modern data={resumeData} />; // Fallback to modern for now
        }
    };

    return (
        <div
            ref={wrapperRef}
            className="flex-1 w-full flex flex-col items-center no-scrollbar relative"
            style={{ padding: '2rem' }}
        >
            <div className="w-full flex justify-end mb-8 no-print sticky top-0 z-50">
                <Button
                    onClick={() => window.print()}
                    className="bg-[var(--neon-purple)] hover:bg-[var(--neon-purple)]/80 text-white gap-2 shadow-[0_0_20px_rgba(189,0,255,0.4)] transition-all hover:scale-105"
                >
                    <Download className="w-4 h-4" /> Download PDF
                </Button>
            </div>

            <div
                className="no-print flex justify-center"
                style={{
                    width: '100%',
                    height: `${297 * scale}mm`,
                    minHeight: `${297 * scale}mm`,
                }}
            >
                <div
                    id="resume-preview-root"
                    ref={containerRef}
                    className="bg-white shadow-2xl transition-all duration-300 ease-in-out"
                    style={{
                        width: '210mm',
                        minHeight: '297mm',
                        transform: `scale(${scale})`,
                        transformOrigin: 'top center',
                    }}
                >
                    {renderTemplate()}
                </div>
            </div>

            {/* Print only - no scaling, full size */}
            <div className="hidden print:block w-[210mm] h-auto">
                {renderTemplate()}
            </div>
        </div>
    );
};
