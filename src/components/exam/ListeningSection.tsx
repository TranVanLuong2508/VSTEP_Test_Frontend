"use client"

import { useState, useRef } from "react"
import { Play, Pause, Volume2 } from "lucide-react"
import type { ExamPart, ExamQuestion } from "@/types/exam"

interface ListeningSectionProps {
    part: ExamPart
    answers: Map<string, any>
    onAnswerChange: (questionId: string, answer: string) => void
}

export default function ListeningSection({ part, answers, onAnswerChange }: ListeningSectionProps) {
    const [isPlaying, setIsPlaying] = useState(false)
    const [currentTime, setCurrentTime] = useState(0)
    const [duration, setDuration] = useState(0)
    const audioRef = useRef<HTMLAudioElement>(null)

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause()
            } else {
                audioRef.current.play()
            }
            setIsPlaying(!isPlaying)
        }
    }

    const handleTimeUpdate = () => {
        if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime)
        }
    }

    const handleLoadedMetadata = () => {
        if (audioRef.current) {
            setDuration(audioRef.current.duration)
        }
    }

    const formatTime = (time: number) => {
        const mins = Math.floor(time / 60)
        const secs = Math.floor(time % 60)
        return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
    }

    return (
        <div className="space-y-6">
            {/* Instructions */}
            <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-bold mb-2">PART {part.partNumber}</h3>
                <p className="text-sm text-gray-700 whitespace-pre-line">{part.instructions}</p>
            </div>

            {/* Audio Player */}
            {part.questions[0]?.audioUrl && (
                <div className="bg-purple-900 text-white p-4 rounded-lg">
                    <div className="flex items-center gap-4 mb-2">
                        <button
                            onClick={togglePlay}
                            className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition"
                        >
                            {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
                        </button>
                        <div className="flex-1">
                            <div className="flex justify-between text-sm mb-1">
                                <span>--:--</span>
                                <span>{formatTime(duration)}</span>
                            </div>
                            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-white transition-all"
                                    style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                                />
                            </div>
                        </div>
                        <Volume2 size={20} />
                    </div>
                    <p className="text-sm italic">
                        *Nhấn Play để bắt đầu bài nghe. Khi đã bắt đầu, không thể tạm dừng. Thí sinh chỉ được
                        nghe một lần.
                    </p>
                    <audio
                        ref={audioRef}
                        src={part.questions[0].audioUrl}
                        onTimeUpdate={handleTimeUpdate}
                        onLoadedMetadata={handleLoadedMetadata}
                        onEnded={() => setIsPlaying(false)}
                    />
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
