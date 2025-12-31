import { useState } from 'react';
import ResumeForm from '@/components/ResumeForm';
import { ResumePreview } from '@/components/ResumePreview';
import { TemplateSelector } from '@/components/TemplateSelector';

const Index = () => {
  const [selectedTemplate, setSelectedTemplate] = useState('modern');

  return (
    <div className="min-h-screen bg-black font-sans text-gray-200 relative flex flex-col">
      {/* Animated Cyber Grid Background */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none perspective-grid">
        <div className="grid-lines"></div>
      </div>

      {/* Top Bar for Template Selection */}
      <div className="flex-none z-10 border-b border-[var(--neon-blue)]/30 bg-black/80 backdrop-blur-md shadow-[0_0_20px_rgba(0,243,255,0.1)]">
        <div className="container mx-auto py-4">
          <h1 className="text-center text-3xl font-extrabold text-white tracking-[0.2em] uppercase neon-text-blue mb-4">
            RESUME BUILDER
          </h1>
          <TemplateSelector currentTemplate={selectedTemplate} onSelect={setSelectedTemplate} />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row flex-1 relative min-h-0">
        {/* Left Form Panel */}
        <div className="w-full lg:w-1/2 xl:w-2/5 p-4 sm:p-6 lg:overflow-y-auto border-b lg:border-r lg:border-b-0 border-white/10 bg-black/20 backdrop-blur-sm custom-scrollbar">
          <ResumeForm />
        </div>

        {/* Right Preview Panel - visible on all screens */}
        <div className="flex-1 bg-black/40 relative lg:overflow-y-auto custom-scrollbar">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-800/20 via-black/0 to-black/0 pointer-events-none"></div>
          <div className="w-full h-full flex justify-center items-start pt-4 pb-20">
            <ResumePreview selectedTemplate={selectedTemplate} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
