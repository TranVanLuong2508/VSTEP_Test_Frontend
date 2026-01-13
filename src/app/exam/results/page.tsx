"use client"

import { useRouter } from "next/navigation"
import { CheckCircle } from "lucide-react"

export default function ExamResultsPage() {
    const router = useRouter()

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-8 text-center">
                <div className="flex justify-center mb-6">
                    <CheckCircle size={80} className="text-green-500" />
                </div>

                <h1 className="text-3xl font-bold mb-4">Nộp bài thành công!</h1>
                <p className="text-gray-600 mb-8">
                    Bài thi của bạn đã được nộp. Kết quả sẽ được gửi qua email trong vòng 24 giờ.
                </p>

                <div className="bg-blue-50 p-6 rounded-lg mb-8">
                    <h3 className="font-bold mb-4">Thông tin bài thi</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="text-left">
                            <p className="text-gray-600">Thời gian làm bài:</p>
                            <p className="font-bold">2 giờ 30 phút</p>
                        </div>
                        <div className="text-left">
                            <p className="text-gray-600">Số câu đã trả lời:</p>
                            <p className="font-bold">--/--</p>
                        </div>
                    </div>
                </div>

                <div className="flex gap-4 justify-center">
                    <button
                        onClick={() => router.push("/")}
                        className="px-8 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition"
                    >
                        Về trang chủ
                    </button>
                    <button
                        onClick={() => router.push("/exam/prepare")}
                        className="px-8 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition"
                    >
                        Thi lại
                    </button>
                </div>
            </div>
        </div>
    )
}
