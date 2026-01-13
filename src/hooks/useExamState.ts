"use client"

import { useState, useEffect, useCallback } from "react"
import type { ExamAnswer, ExamState } from "@/types/exam"
import { vstepExamData } from "@/data/exam-data"

export function useExamState() {
    const [state, setState] = useState<ExamState>({
        currentSection: 0,
        currentPart: 0,
        currentQuestion: 0,
        answers: new Map<string, ExamAnswer>(),
        timeRemaining: 0,
        startTime: Date.now(),
        isSubmitted: false,
    })

    // Initialize timer based on current section
    useEffect(() => {
        const section = vstepExamData[state.currentSection]
        if (section && state.timeRemaining === 0) {
            setState((prev) => ({ ...prev, timeRemaining: section.timeLimit }))
        }
    }, [state.currentSection, state.timeRemaining])

    // Timer countdown
    useEffect(() => {
        if (state.isSubmitted || state.timeRemaining <= 0) return

        const timer = setInterval(() => {
            setState((prev) => {
                const newTime = prev.timeRemaining - 1
                if (newTime <= 0) {
                    return { ...prev, timeRemaining: 0, isSubmitted: true }
                }
                return { ...prev, timeRemaining: newTime }
            })
        }, 1000)

        return () => clearInterval(timer)
    }, [state.isSubmitted, state.timeRemaining])

    const submitAnswer = useCallback((questionId: string, answer: string | string[]) => {
        setState((prev) => {
            const newAnswers = new Map(prev.answers)
            newAnswers.set(questionId, {
                questionId,
                answer,
                timestamp: Date.now(),
            })
            return { ...prev, answers: newAnswers }
        })
    }, [])

    const changeSection = useCallback((sectionIndex: number) => {
        setState((prev) => ({
            ...prev,
            currentSection: sectionIndex,
            currentPart: 0,
            currentQuestion: 0,
            timeRemaining: vstepExamData[sectionIndex].timeLimit,
        }))
    }, [])

    const changePart = useCallback((partIndex: number) => {
        setState((prev) => ({
            ...prev,
            currentPart: partIndex,
            currentQuestion: 0,
        }))
    }, [])

    const nextQuestion = useCallback(() => {
        setState((prev) => {
            const section = vstepExamData[prev.currentSection]
            const part = section.parts[prev.currentPart]
            const nextQ = prev.currentQuestion + 1

            if (nextQ >= part.questions.length) {
                // Move to next part if available
                if (prev.currentPart < section.parts.length - 1) {
                    return {
                        ...prev,
                        currentPart: prev.currentPart + 1,
                        currentQuestion: 0,
                    }
                }
                return prev // Stay at last question
            }

            return { ...prev, currentQuestion: nextQ }
        })
    }, [])

    const previousQuestion = useCallback(() => {
        setState((prev) => {
            if (prev.currentQuestion > 0) {
                return { ...prev, currentQuestion: prev.currentQuestion - 1 }
            }
            // Move to previous part if available
            if (prev.currentPart > 0) {
                const section = vstepExamData[prev.currentSection]
                const prevPart = section.parts[prev.currentPart - 1]
                return {
                    ...prev,
                    currentPart: prev.currentPart - 1,
                    currentQuestion: prevPart.questions.length - 1,
                }
            }
            return prev
        })
    }, [])

    const submitExam = useCallback(() => {
        setState((prev) => ({ ...prev, isSubmitted: true }))
    }, [])

    const getAnsweredCount = useCallback(() => {
        return state.answers.size
    }, [state.answers])

    return {
        state,
        submitAnswer,
        changeSection,
        changePart,
        nextQuestion,
        previousQuestion,
        submitExam,
        getAnsweredCount,
    }
}
