"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { ArrowLeft, Download } from "lucide-react"

interface ExamResultsProps {
    skill: string
    answers: Record<number, string>
    questions: any[]
    onRetry: () => void
}

export default function ExamResults({ skill, answers, questions, onRetry }: ExamResultsProps) {
    // Calculate score
    const correctAnswers = questions.filter((q) => answers[q.id] === q.correct).length
    const score = Math.round((correctAnswers / questions.length) * 100)

    // Determine level
    const getLevel = (score: number) => {
        if (score >= 85) return { level: "A2+", color: "text-green-600" }
        if (score >= 70) return { level: "A2", color: "text-blue-600" }
        if (score >= 55) return { level: "B1-", color: "text-yellow-600" }
        return { level: "Below A2", color: "text-red-600" }
    }

    const level = getLevel(score)

    const chartData = [
        { name: "Đúng", value: correctAnswers, fill: "#0066cc" },
        { name: "Sai", value: questions.length - correctAnswers, fill: "#ff6b6b" },
    ]

    const skillTitles: Record<string, string> = {
        full: "Thi thử VSTEP toàn bộ",
        listening: "Phần nghe",
        reading: "Phần đọc",
        writing: "Phần viết",
        speaking: "Phần nói",
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary to-accent py-8 px-4">
            <div className="container mx-auto max-w-2xl">
                <button onClick={onRetry} className="flex items-center gap-2 text-white hover:opacity-80 transition mb-8">
                    <ArrowLeft size={20} />
                    <span>Quay lại</span>
                </button>

                <div className="bg-white rounded-lg shadow-2xl p-8 mb-6">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold mb-2">Kết quả bài thi</h1>
                        <p className="text-gray-600">{skillTitles[skill]}</p>
                    </div>

                    {/* Score Display */}
                    <div className="text-center mb-8">
                        <div className="inline-block">
                            <div className="w-40 h-40 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4">
                                <div className="text-center">
                                    <div className="text-5xl font-bold text-white">{score}</div>
                                    <div className="text-white text-sm">/ 100</div>
                                </div>
                            </div>
                        </div>
                        <div className={`text-4xl font-bold ${level.color}`}>{level.level}</div>
                        <p className="text-gray-600 mt-2">
                            Bạn trả lời đúng {correctAnswers}/{questions.length} câu
                        </p>
                    </div>

                    {/* Chart */}
                    <div className="mb-8">
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="value" fill="#0066cc" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Detailed Breakdown */}
                    <div className="bg-gray-50 rounded-lg p-6 mb-8">
                        <h3 className="font-bold text-lg mb-4">Chi tiết kết quả</h3>
                        <div className="space-y-3">
                            {questions.map((q, idx) => (
                                <div
                                    key={idx}
                                    className="flex items-center justify-between p-3 border-l-4 border-transparent hover:border-primary bg-white"
                                >
                                    <div>
                                        <p className="font-medium">
                                            Câu {idx + 1}: {q.question.substring(0, 50)}...
                                        </p>
                                        <p className="text-sm text-gray-600">Câu trả lời: {answers[q.id] || "Không có câu trả lời"}</p>
                                    </div>
                                    <div className={`font-bold ${answers[q.id] === q.correct ? "text-green-600" : "text-red-600"}`}>
                                        {answers[q.id] === q.correct ? "✓ Đúng" : "✗ Sai"}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button
                            onClick={onRetry}
                            className="flex-1 bg-primary text-white px-6 py-3 rounded-lg font-bold hover:opacity-90 transition"
                        >
                            Làm bài khác
                        </button>
                        <button className="flex-1 border-2 border-primary text-primary px-6 py-3 rounded-lg font-bold hover:bg-primary/5 transition flex items-center justify-center gap-2">
                            <Download size={20} />
                            Tải kết quả
                        </button>
                    </div>

                    {/* Tips */}
                    <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
                        <h4 className="font-bold text-blue-900 mb-2">💡 Gợi ý cải thiện</h4>
                        <ul className="text-blue-800 space-y-1 text-sm">
                            <li>• Làm bài thêm lần nữa để ôn tập các phần yếu</li>
                            <li>• Xem lại các câu trả lời sai để hiểu rõ hơn</li>
                            <li>• Tham gia lớp học để được hướng dẫn chi tiết</li>
                            <li>• Luyện tập hàng ngày để cải thiện kỹ năng</li>
                        </ul>
                    </div>
                </div>

                {/* Footer CTA */}
                <div className="text-center text-white">
                    <p className="mb-4">Muốn cải thiện thêm? Hãy tham gia lớp học VSTEP B1 cấp tốc của chúng tôi!</p>
                    <button className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition">
                        Xem thêm khóa học
                    </button>
                </div>
            </div>
        </div>
    )
}
