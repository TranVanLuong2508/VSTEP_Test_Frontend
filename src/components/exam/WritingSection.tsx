"use client"

import { useState, useEffect } from "react"
import type { ExamPart, ExamQuestion } from "@/types/exam"
import { countWords } from "@/utils/exam-utils"

interface WritingSectionProps {
    part: ExamPart
    answers: Map<string, any>
    onAnswerChange: (questionId: string, answer: string) => void
}

export default function WritingSection({ part, answers, onAnswerChange }: WritingSectionProps) {
    const question = part.questions[0]
    const [text, setText] = useState(answers.get(question.id)?.answer || "")
    const wordCount = countWords(text)

    useEffect(() => {
        const timer = setTimeout(() => {
            onAnswerChange(question.id, text)
        }, 500)
        return () => clearTimeout(timer)
    }, [text, question.id, onAnswerChange])

    return (
        <div className="space-y-6">
            {/* Instructions */}
            <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-bold mb-2">PART {part.partNumber}</h3>
                <p className="text-sm text-gray-700">{part.instructions}</p>
            </div>

            {/* Question */}
            <div className="bg-white p-6 rounded-lg border">
                <h4 className="font-bold mb-4">{question.question}</h4>

                {question.instructions && (
                    <div className="bg-blue-50 p-4 rounded-lg mb-4 border-l-4 border-blue-500">
                        <p className="text-sm whitespace-pre-line">{question.instructions}</p>
                    </div>
                )}

                {/* Text Editor */}
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <label className="font-medium text-sm">Your answer:</label>
                        <span className="text-sm text-gray-600">
                            Word count: <span className="font-bold">{wordCount}</span>
                        </span>
                    </div>
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Write your answer here..."
                        className="w-full h-96 p-4 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none resize-none font-sans"
                    />
                    <p className="text-xs text-gray-500">
                        Minimum words required: {question.wordLimit || 0}
                    </p>
                </div>
            </div>
        </div>
    )
}
