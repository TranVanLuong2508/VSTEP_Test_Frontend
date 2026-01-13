"use client"

import { useState, useRef } from "react"
import { Mic, Square } from "lucide-react"
import type { ExamPart, ExamQuestion } from "@/types/exam"

interface SpeakingSectionProps {
    part: ExamPart
    answers: Map<string, any>
    onAnswerChange: (questionId: string, answer: string) => void
}

export default function SpeakingSection({ part, answers, onAnswerChange }: SpeakingSectionProps) {
    const [isRecording, setIsRecording] = useState(false)
    const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0)
    const mediaRecorderRef = useRef<MediaRecorder | null>(null)
    const chunksRef = useRef<Blob[]>([])

    const currentQuestion = part.questions[currentQuestionIdx]

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
            const mediaRecorder = new MediaRecorder(stream)
            mediaRecorderRef.current = mediaRecorder
            chunksRef.current = []

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    chunksRef.current.push(e.data)
                }
            }

            mediaRecorder.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: "audio/webm" })
                const url = URL.createObjectURL(blob)
                onAnswerChange(currentQuestion.id, url)
                stream.getTracks().forEach((track) => track.stop())
            }

            mediaRecorder.start()
            setIsRecording(true)
        } catch (err) {
            console.error("Microphone error:", err)
            alert("Không thể truy cập microphone")
        }
    }

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop()
            setIsRecording(false)
        }
    }

    return (
        <div className="space-y-6">
            {/* Instructions */}
            <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-bold mb-2">PART {part.partNumber}</h3>
                <p className="text-sm text-gray-700">{part.instructions}</p>
            </div>

            {/* Question */}
            <div className="bg-white p-6 rounded-lg border">
                <h4 className="font-bold mb-4">
                    Question {currentQuestionIdx + 1}: {currentQuestion.question}
                </h4>

                {/* Recording Interface */}
                <div className="flex flex-col items-center gap-6 py-8">
                    <button
                        onClick={isRecording ? stopRecording : startRecording}
                        className={`w-24 h-24 rounded-full flex items-center justify-center transition ${isRecording
                                ? "bg-red-500 text-white animate-pulse"
                                : "bg-blue-500 text-white hover:bg-blue-600"
                            }`}
                    >
                        {isRecording ? <Square size={40} /> : <Mic size={40} />}
                    </button>

                    <p className="text-sm font-medium">
                        {isRecording ? "Đang ghi âm..." : "Nhấn để bắt đầu ghi âm"}
                    </p>

                    {currentQuestion.timeLimit && (
                        <p className="text-xs text-gray-600">
                            Thời gian: {Math.floor(currentQuestion.timeLimit / 60)} phút
                        </p>
                    )}

                    {/* Playback */}
                    {answers.get(currentQuestion.id)?.answer && !isRecording && (
                        <div className="w-full max-w-md">
                            <p className="text-sm font-medium mb-2">Bản ghi âm của bạn:</p>
                            <audio src={answers.get(currentQuestion.id).answer} controls className="w-full" />
                        </div>
                    )}
                </div>

                {/* Navigation */}
                <div className="flex justify-between mt-6">
                    <button
                        onClick={() => setCurrentQuestionIdx(Math.max(0, currentQuestionIdx - 1))}
                        disabled={currentQuestionIdx === 0}
                        className="px-6 py-2 border rounded-lg disabled:opacity-50"
                    >
                        ← Previous
                    </button>
                    <button
                        onClick={() =>
                            setCurrentQuestionIdx(Math.min(part.questions.length - 1, currentQuestionIdx + 1))
                        }
                        disabled={currentQuestionIdx === part.questions.length - 1}
                        className="px-6 py-2 border rounded-lg disabled:opacity-50"
                    >
                        Next →
                    </button>
                </div>
            </div>
        </div>
    )
}
