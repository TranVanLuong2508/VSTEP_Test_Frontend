"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useExamState } from "@/hooks/useExamState"
import { vstepExamData } from "@/data/exam-data"
import { getNextPart } from "@/utils/exam-utils"
import ExamHeader from "@/components/exam/ExamHeader"
import ExamNavigation from "@/components/exam/ExamNavigation"
import ListeningSection from "@/components/exam/ListeningSection"
import ReadingSection from "@/components/exam/ReadingSection"
import WritingSection from "@/components/exam/WritingSection"
import SpeakingSection from "@/components/exam/SpeakingSection"
import ConfirmModal from "@/components/exam/ConfirmModal"

export default function ExamTestPage() {
    const router = useRouter()
    const { state, submitAnswer, changeSection, changePart, submitExam, getAnsweredCount } =
        useExamState()

    const [showConfirmModal, setShowConfirmModal] = useState(false)
    const [pendingAction, setPendingAction] = useState<(() => void) | null>(null)
    const [showMenu, setShowMenu] = useState(true)

    const currentSection = vstepExamData[state.currentSection]
    const currentPart = currentSection.parts[state.currentPart]

    const handleSectionChange = (sectionIndex: number) => {
        if (sectionIndex > state.currentSection) {
            setPendingAction(() => () => changeSection(sectionIndex))
            setShowConfirmModal(true)
        } else {
            changeSection(sectionIndex)
        }
    }

    const handleContinue = () => {
        const { nextPart, isLastPart } = getNextPart(
            state.currentPart,
            currentSection.parts.length
        )

        if (isLastPart) {
            // Moving to next section
            if (state.currentSection < vstepExamData.length - 1) {
                setPendingAction(() => () => changeSection(state.currentSection + 1))
                setShowConfirmModal(true)
            }
        } else if (nextPart !== null) {
            changePart(nextPart)
        }
    }

    const handleConfirmAction = () => {
        if (pendingAction) {
            pendingAction()
            setPendingAction(null)
        }
        setShowConfirmModal(false)
    }

    const handleSubmitExam = () => {
        if (confirm("Bạn có chắc chắn muốn nộp bài?")) {
            submitExam()
            router.push("/exam/results")
        }
    }

    const renderSection = () => {
        const sectionName = currentSection.name

        switch (sectionName) {
            case "Listening":
                return (
                    <ListeningSection
                        part={currentPart}
                        answers={state.answers}
                        onAnswerChange={submitAnswer}
                    />
                )
            case "Reading":
                return (
                    <ReadingSection
                        part={currentPart}
                        answers={state.answers}
                        onAnswerChange={submitAnswer}
                    />
                )
            case "Writing":
                return (
                    <WritingSection
                        part={currentPart}
                        answers={state.answers}
                        onAnswerChange={submitAnswer}
                    />
                )
            case "Speaking":
                return (
                    <SpeakingSection
                        part={currentPart}
                        answers={state.answers}
                        onAnswerChange={submitAnswer}
                    />
                )
            default:
                return null
        }
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <ExamHeader
                timeRemaining={state.timeRemaining}
                answeredCount={getAnsweredCount()}
                totalQuestions={currentSection.totalQuestions}
                onSubmit={handleSubmitExam}
            />

            {/* Navigation */}
            {showMenu && (
                <ExamNavigation
                    sections={vstepExamData}
                    currentSection={state.currentSection}
                    currentPart={state.currentPart}
                    onSectionChange={handleSectionChange}
                    onPartChange={changePart}
                />
            )}

            {/* Main Content */}
            <div className="container mx-auto px-4 py-8 max-w-5xl">
                {renderSection()}

                {/* Action Buttons */}
                <div className="flex justify-between items-center mt-8 pt-6 border-t">
                    <button
                        onClick={() => setShowMenu(!showMenu)}
                        className="px-6 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition"
                    >
                        {showMenu ? "Ẩn menu" : "Hiện menu"}
                    </button>

                    <div className="flex gap-3">
                        <button className="px-6 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition">
                            Lưu bài
                        </button>
                        <button
                            onClick={handleContinue}
                            className="px-6 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition"
                        >
                            Tiếp tục
                        </button>
                    </div>
                </div>
            </div>

            {/* Confirm Modal */}
            <ConfirmModal
                isOpen={showConfirmModal}
                title="Chuyển kỹ năng"
                message="Bạn có chắc chắn muốn chuyển sang kỹ năng tiếp theo không?"
                warning="Sau khi chuyển kỹ năng, bạn không thể quay lại kỹ năng trước đó."
                onConfirm={handleConfirmAction}
                onCancel={() => {
                    setShowConfirmModal(false)
                    setPendingAction(null)
                }}
            />
        </div>
    )
}
