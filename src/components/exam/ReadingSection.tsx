"use client"

import type { ExamPart, ExamQuestion } from "@/types/exam"

interface ReadingSectionProps {
    part: ExamPart
    answers: Map<string, any>
    onAnswerChange: (questionId: string, answer: string) => void
}

export default function ReadingSection({ part, answers, onAnswerChange }: ReadingSectionProps) {
    return (
        <div className="space-y-6">
            {/* Instructions */}
            <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-bold mb-2">PART {part.partNumber}</h3>
                <p className="text-sm text-gray-700 whitespace-pre-line">{part.instructions}</p>
            </div>

            {/* Passage (if exists) */}
            {part.questions[0]?.passage && (
                <div className="bg-gray-50 p-6 rounded-lg border">
                    <p className="text-gray-800 whitespace-pre-line leading-relaxed">
                        {part.questions[0].passage}
                    </p>
                </div>
            )}

            {/* Questions */}
            <div className="space-y-6">
                {part.questions.map((question: ExamQuestion, idx: number) => (
                    <div key={question.id} className="bg-white p-6 rounded-lg border">
                        <h4 className="font-bold mb-4">
                            Question {idx + 1}: {question.question}
                        </h4>

                        {question.type === "multiple-choice" && question.options && (
                            <div className="space-y-2">
                                {question.options.map((option, optIdx) => (
                                    <label
                                        key={optIdx}
                                        className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition"
                                    >
                                        <input
                                            type="radio"
                                            name={question.id}
                                            value={option}
                                            checked={answers.get(question.id)?.answer === option}
                                            onChange={(e) => onAnswerChange(question.id, e.target.value)}
                                            className="w-4 h-4"
                                        />
                                        <span>{option}</span>
                                    </label>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}
