"use client"

import type { ExamSection } from "@/types/exam"

interface ExamNavigationProps {
    sections: ExamSection[]
    currentSection: number
    currentPart: number
    onSectionChange: (sectionIndex: number) => void
    onPartChange: (partIndex: number) => void
}

export default function ExamNavigation({
    sections,
    currentSection,
    currentPart,
    onSectionChange,
    onPartChange,
}: ExamNavigationProps) {
    const section = sections[currentSection]

    return (
        <div className="bg-gray-100 border-b">
            {/* Section Tabs */}
            <div className="container mx-auto px-4">
                <div className="flex gap-2 overflow-x-auto py-2">
                    {sections.map((sec, idx) => (
                        <button
                            key={sec.id}
                            onClick={() => onSectionChange(idx)}
                            className={`px-4 py-2 rounded-t-lg font-medium whitespace-nowrap transition ${currentSection === idx
                                    ? "bg-blue-500 text-white"
                                    : "bg-white text-gray-700 hover:bg-gray-50"
                                }`}
                        >
                            {sec.displayName} - {sec.totalQuestions}
                        </button>
                    ))}
                </div>
            </div>

            {/* Part Navigation */}
            <div className="bg-white border-t">
                <div className="container mx-auto px-4 py-3">
                    <div className="flex gap-2 overflow-x-auto">
                        {section.parts.map((part, idx) => (
                            <button
                                key={part.id}
                                onClick={() => onPartChange(idx)}
                                className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition ${currentPart === idx
                                        ? "bg-orange-400 text-white"
                                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                                    }`}
                            >
                                Part {part.partNumber}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
