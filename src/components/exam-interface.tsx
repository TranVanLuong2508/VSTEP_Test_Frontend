"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Clock, Volume2, Mic, Send } from "lucide-react"
import ExamQuestions from "./exam-question"
import ExamResults from "./exam-results"

interface ExamInterfaceProps {
    skill: string
    onExit: () => void
}

export default function ExamInterface({ skill, onExit }: ExamInterfaceProps) {
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [answers, setAnswers] = useState<Record<number, string>>({})
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [timeRemaining, setTimeRemaining] = useState(3600) // 1 hour
    const [isRecording, setIsRecording] = useState(false)

    const questions = ExamQuestions.getQuestionsBySkill(skill)

    useEffect(() => {
        if (isSubmitted) return

        const timer = setInterval(() => {
            setTimeRemaining((prev) => {
                if (prev <= 0) {
                    setIsSubmitted(true)
                    return 0
                }
                return prev - 1
            })
        }, 1000)

        return () => clearInterval(timer)
    }, [isSubmitted])

    const handleAnswerChange = (questionId: number, answer: string) => {
        setAnswers((prev) => ({
            ...prev,
            [questionId]: answer,
        }))
    }

    const handleSubmit = () => {
        setIsSubmitted(true)
    }

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
    }

    if (isSubmitted) {
        return <ExamResults skill={skill} answers={answers} questions={questions} onRetry={onExit} />
    }

    const skillTitles: Record<string, string> = {
        full: "Thi thử VSTEP toàn bộ 4 kỹ năng",
        listening: "Phần nghe (Listening)",
        reading: "Phần đọc (Reading)",
        writing: "Phần viết (Writing)",
        speaking: "Phần nói (Speaking)",
    }

    const currentQ = questions[currentQuestion]

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-primary text-white sticky top-0 z-40">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <button onClick={onExit} className="flex items-center gap-2 hover:opacity-80 transition">
                            <ArrowLeft size={20} />
                            <span>Thoát</span>
                        </button>
                        <div className="text-center">
                            <h1 className="font-bold">{skillTitles[skill]}</h1>
                            <p className="text-sm text-white/80">
                                Câu {currentQuestion + 1}/{questions.length}
                            </p>
                        </div>
                        <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                            <Clock size={20} />
                            <span className="font-mono font-bold">{formatTime(timeRemaining)}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-8 max-w-4xl">
                <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
                    {/* Question */}
                    <div className="mb-8">
                        <h2 className="text-xl font-bold mb-4">{currentQ.question}</h2>

                        {currentQ.passage && (
                            <div className="bg-gray-50 p-6 rounded-lg mb-6">
                                <p className="text-gray-700 whitespace-pre-line">{currentQ.passage}</p>
                            </div>
                        )}

                        {currentQ.audioUrl && (
                            <div className="flex items-center gap-4 mb-6 p-4 bg-secondary/10 rounded-lg">
                                <button className="flex items-center gap-2 bg-secondary text-white px-4 py-2 rounded-lg hover:opacity-90 transition">
                                    <Volume2 size={20} />
                                    Phát âm thanh
                                </button>
                                <span className="text-sm text-gray-600">Nghe phần audio</span>
                            </div>
                        )}
                    </div>

                    {/* Answer Options */}
                    {currentQ.type === "multiple-choice" && (
                        <div className="space-y-3 mb-8">
                            {currentQ.options?.map((option, idx) => (
                                <label
                                    key={idx}
                                    className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary hover:bg-gray-50 transition"
                                >
                                    <input
                                        type="radio"
                                        name={`question-${currentQuestion}`}
                                        value={option}
                                        checked={answers[currentQuestion] === option}
                                        onChange={(e) => handleAnswerChange(currentQuestion, e.target.value)}
                                        className="w-4 h-4"
                                    />
                                    <span className="ml-3">{option}</span>
                                </label>
                            ))}
                        </div>
                    )}

                    {currentQ.type === "short-answer" && (
                        <div className="mb-8">
                            <input
                                type="text"
                                placeholder="Nhập câu trả lời của bạn..."
                                value={answers[currentQuestion] || ""}
                                onChange={(e) => handleAnswerChange(currentQuestion, e.target.value)}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition"
                            />
                        </div>
                    )}

                    {currentQ.type === "essay" && (
                        <div className="mb-8">
                            <textarea
                                placeholder="Viết bài luận của bạn..."
                                value={answers[currentQuestion] || ""}
                                onChange={(e) => handleAnswerChange(currentQuestion, e.target.value)}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition"
                                rows={8}
                            />
                        </div>
                    )}

                    {currentQ.type === "speaking" && (
                        <div className="flex items-center justify-center p-8 mb-8 bg-gray-50 rounded-lg">
                            <button
                                onClick={() => setIsRecording(!isRecording)}
                                className={`flex items-center gap-3 px-8 py-4 rounded-lg font-bold transition ${isRecording ? "bg-red-500 text-white animate-pulse" : "bg-secondary text-white hover:opacity-90"
                                    }`}
                            >
                                <Mic size={24} />
                                {isRecording ? "Đang ghi âm..." : "Bắt đầu ghi âm"}
                            </button>
                        </div>
                    )}
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between">
                    <button
                        onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                        disabled={currentQuestion === 0}
                        className="px-6 py-2 border-2 border-gray-300 rounded-lg font-medium disabled:opacity-50 hover:border-primary transition"
                    >
                        ← Câu trước
                    </button>

                    <div className="text-center">
                        {/* Progress bar */}
                        <div className="w-48 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-primary transition-all duration-300"
                                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                            />
                        </div>
                        <p className="text-sm text-gray-600 mt-2">
                            {currentQuestion + 1}/{questions.length} câu
                        </p>
                    </div>

                    {currentQuestion === questions.length - 1 ? (
                        <button
                            onClick={handleSubmit}
                            className="bg-primary text-white px-8 py-2 rounded-lg font-bold hover:opacity-90 transition flex items-center gap-2"
                        >
                            <Send size={18} />
                            Nộp bài
                        </button>
                    ) : (
                        <button
                            onClick={() => setCurrentQuestion(Math.min(questions.length - 1, currentQuestion + 1))}
                            className="px-6 py-2 border-2 border-gray-300 rounded-lg font-medium hover:border-primary transition"
                        >
                            Câu tiếp →
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}
