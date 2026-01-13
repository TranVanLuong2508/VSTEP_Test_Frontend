// Utility functions for VSTEP Exam System

export function formatTime(seconds: number): string {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    return `${hours}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
}

export function calculateProgress(answeredCount: number, totalCount: number): number {
    if (totalCount === 0) return 0
    return Math.round((answeredCount / totalCount) * 100)
}

export function countWords(text: string): number {
    return text.trim().split(/\s+/).filter((word) => word.length > 0).length
}

export function validateAnswer(answer: string | string[] | undefined): boolean {
    if (!answer) return false
    if (Array.isArray(answer)) return answer.length > 0
    return answer.trim().length > 0
}

export function getNextSection(currentSection: number, totalSections: number): number | null {
    if (currentSection >= totalSections - 1) return null
    return currentSection + 1
}

export function getNextPart(
    currentPart: number,
    totalParts: number
): { nextPart: number | null; isLastPart: boolean } {
    const isLastPart = currentPart >= totalParts - 1
    const nextPart = isLastPart ? null : currentPart + 1
    return { nextPart, isLastPart }
}

export function canNavigateToSection(
    targetSection: number,
    currentSection: number
): boolean {
    // Can only navigate forward or to current section
    // Cannot go back to previous sections
    return targetSection >= currentSection
}
