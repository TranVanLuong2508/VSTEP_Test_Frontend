"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import PrepareCamera from "@/components/exam/PrepareCamera"
import PrepareMicrophone from "@/components/exam/PrepareMicrophone"
import { studentInfo } from "@/data/exam-data"

export default function PreparePage() {
    const router = useRouter()
    const [currentStep, setCurrentStep] = useState(1)

    const handleStartExam = () => {
        router.push("/exam/test")
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4 max-w-5xl">
                {/* Header */}
                <div className="text-center mb-8">
                    <p className="text-gray-600 text-sm mb-4">
                        Vui lòng kiểm tra micro, tai nghe/loa trước khi bắt đầu nhận đề.
                    </p>
                </div>

                {/* Main Content */}
                <div className="bg-white rounded-lg shadow-lg p-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                        {/* Step 1: Exam Structure */}
                        <div className="text-center">
                            <div
                                className={`w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold ${currentStep === 1 ? "bg-blue-500" : "bg-gray-300"
                                    }`}
                            >
                                1
                            </div>
                            <h3 className="font-bold mb-2">CẤU TRÚC BÀI THI</h3>
                            <div className="text-sm text-left space-y-1 text-gray-700">
                                <p>Kỹ năng 1: NGHE – 3 phần (47 phút)</p>
                                <p>Kỹ năng 2: ĐỌC – 4 phần (60 phút)</p>
                                <p>Kỹ năng 3: VIẾT – 2 phần (60 phút)</p>
                                <p>Kỹ năng 4: NÓI – 3 phần (12 phút)</p>
                            </div>
                        </div>

                        {/* Step 2: Audio Check */}
                        <div className="text-center">
                            <div
                                className={`w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold ${currentStep === 2 ? "bg-blue-500" : "bg-gray-300"
                                    }`}
                            >
                                2
                            </div>
                            <h3 className="font-bold mb-4">KIỂM TRA ÂM THANH</h3>
                            <PrepareMicrophone />
                        </div>

                        {/* Step 3: Instructions */}
                        <div className="text-center">
                            <div
                                className={`w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold ${currentStep === 3 ? "bg-blue-500" : "bg-gray-300"
                                    }`}
                            >
                                3
                            </div>
                            <h3 className="font-bold mb-2">LƯU Ý</h3>
                            <div className="text-sm text-left space-y-1 text-gray-700">
                                <p>- Khi hết thời gian một kỹ năng, hệ thống tự động chuyển tiếp.</p>
                                <p>
                                    - Bấm "TIẾP TỤC" để sang part hoặc kỹ năng kế tiếp.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Student Info & Camera */}
                    <div className="border-t pt-8 mt-8">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                            {/* Camera */}
                            <div className="flex-shrink-0">
                                <PrepareCamera />
                            </div>

                            {/* Student Info */}
                            <div className="flex-1 space-y-2">
                                <h3 className="font-bold text-lg mb-4">Thông tin thí sinh</h3>
                                <div className="space-y-1 text-sm">
                                    <p>
                                        <span className="font-medium">Họ tên:</span> {studentInfo.name}
                                    </p>
                                    <p>
                                        <span className="font-medium">Tài khoản:</span> {studentInfo.accountId}
                                    </p>
                                    <p>
                                        <span className="font-medium">Loại tài khoản:</span> {studentInfo.accountType}
                                    </p>
                                    <p>
                                        <span className="font-medium">Mã lượt thi:</span> {studentInfo.examCode}
                                    </p>
                                </div>

                                <div className="pt-6">
                                    <button
                                        onClick={handleStartExam}
                                        className="w-full bg-green-500 text-white py-3 px-8 rounded-lg font-bold text-lg hover:bg-green-600 transition"
                                    >
                                        NHẬN ĐỀ
                                    </button>
                                    <p className="text-xs text-center mt-2 text-gray-600">
                                        hoặc quay lại{" "}
                                        <a href="/" className="text-blue-500 hover:underline">
                                            trang quản lý tài khoản
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Step Navigation */}
                <div className="flex justify-center gap-2 mt-6">
                    {[1, 2, 3].map((step) => (
                        <button
                            key={step}
                            onClick={() => setCurrentStep(step)}
                            className={`w-3 h-3 rounded-full transition ${currentStep === step ? "bg-blue-500" : "bg-gray-300"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}
