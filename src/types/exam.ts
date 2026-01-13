// Type definitions for VSTEP Exam System

export type QuestionType = "multiple-choice" | "essay" | "speaking" | "audio-recording"

export interface ExamQuestion {
    id: string
    type: QuestionType
    question: string
    instructions?: string
    passage?: string
    audioUrl?: string
    options?: string[]
    correctAnswer?: string
    timeLimit?: number // in seconds
    wordLimit?: number // for essay questions
}

export interface ExamPart {
    id: string
    partNumber: number
    title: string
    instructions: string
    questions: ExamQuestion[]
    timeLimit?: number
}

export interface ExamSection {
    id: string
    name: "Listening" | "Reading" | "Writing" | "Speaking"
    displayName: string
    parts: ExamPart[]
    totalQuestions: number
    timeLimit: number // in seconds
}

export interface ExamAnswer {
    questionId: string
    answer: string | string[]
    audioBlob?: Blob
    timestamp: number
}

export interface ExamState {
    currentSection: number
    currentPart: number
    currentQuestion: number
    answers: Map<string, ExamAnswer>
    timeRemaining: number
    startTime: number
    isSubmitted: boolean
}

export interface StudentInfo {
    name: string
    accountId: string
    accountType: string
    examCode: string
}
