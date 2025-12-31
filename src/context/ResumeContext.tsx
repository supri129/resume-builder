import React, { createContext, useContext, useState, ReactNode } from "react";
import { ResumeData } from "../types/resume";
import { dummyData } from "../utils/dummyData";

interface ResumeContextType {
    resumeData: ResumeData;
    setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
    updateNestedState: (section: keyof ResumeData, path: string, value: any) => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const ResumeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [resumeData, setResumeData] = useState<ResumeData>(dummyData);

    const updateNestedState = (section: keyof ResumeData, path: string, value: any) => {
        setResumeData((prev) => {
            const newState = { ...prev };
            // This is a simplified handler, for deep nesting we might need a better clone
            // or library like immer, but for now strict typing helps.
            // Ideally we handle specific sections differently or use a library.
            // For this simple app, we can just replace the whole section or specific logic in component.
            // Re-thinking: simpler to just expose setResumeData and let components handle updates,
            // or provide specific helper methods.
            return newState;
        });
    };

    return (
        <ResumeContext.Provider value={{ resumeData, setResumeData, updateNestedState }}>
            {children}
        </ResumeContext.Provider>
    );
};

export const useResume = () => {
    const context = useContext(ResumeContext);
    if (!context) {
        throw new Error("useResume must be used within a ResumeProvider");
    }
    return context;
};
