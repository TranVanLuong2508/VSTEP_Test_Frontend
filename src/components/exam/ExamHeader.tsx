"use client"

import { formatTime } from "@/utils/exam-utils"
import { studentInfo } from "@/data/exam-data"

interface ExamHeaderProps {
    timeRemaining: number
    answeredCount: number
    totalQuestions: number
    onSubmit: () => void
}

export default function ExamHeader({
    timeRemaining,
    answeredCount,
    totalQuestions,
    onSubmit,
}: ExamHeaderProps) {
    return (
        <div className="bg-white border-b shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3">
                <div className="flex items-center justify-between">
                    {/* Student Name */}
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white">
                            🔥
                        </div>
                        <span className="font-medium">{studentInfo.name}</span>
                    </div>

                    {/* Timer */}
                    <div className="flex items-center gap-6">
                        <div className="bg-blue-500 text-white px-4 py-2 rounded-lg font-mono font-bold">
                            {formatTime(timeRemaining)}
                        </div>

                        {/* Progress */}
                        <div className="text-sm">
                            Đã trả lời: <span className="font-bold">{answeredCount}/{totalQuestions}</span>
                        </div>

                        {/* Submit Button */}
                        <button
                            onClick={onSubmit}
                            className="bg-blue-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-600 transition"
                        >
                            Nộp bài
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
