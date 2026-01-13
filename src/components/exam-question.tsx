export type Question = {
    id: number
    type: "multiple-choice" | "short-answer" | "essay" | "speaking"
    skill: string
    question: string
    correct: string
    passage?: string
    audioUrl?: string
    options?: string[]
}

const questionBank: Record<string, Question[]> = {
    full: [
        // Listening
        {
            id: 0,
            type: "multiple-choice",
            skill: "listening",
            question: "Người phát biểu nói về vấn đề nào?",
            audioUrl: "/audio/listening-1.mp3",
            options: ["Giáo dục", "Môi trường", "Kinh tế", "Y tế"],
            correct: "Giáo dục",
        },
        {
            id: 1,
            type: "multiple-choice",
            skill: "listening",
            question: "Đâu là lợi ích chính được đề cập?",
            audioUrl: "/audio/listening-2.mp3",
            options: ["Tiết kiệm chi phí", "Tăng hiệu suất", "Cải thiện sức khỏe", "Bảo vệ môi trường"],
            correct: "Tăng hiệu suất",
        },
        // Reading
        {
            id: 2,
            type: "multiple-choice",
            skill: "reading",
            question: 'Từ "remarkable" trong bài viết có nghĩa là gì?',
            passage: `Artificial intelligence has made remarkable progress in recent years. Many scientists believe AI will revolutionize various industries. However, there are concerns about job displacement and ethical issues. Governments are beginning to develop policies to regulate AI development.`,
            options: ["Thường xuyên", "Đáng chú ý", "Kỳ quặc", "Chậm"],
            correct: "Đáng chú ý",
        },
        {
            id: 3,
            type: "multiple-choice",
            skill: "reading",
            question: "Chính phủ đang làm gì về AI?",
            passage: `Artificial intelligence has made remarkable progress in recent years. Many scientists believe AI will revolutionize various industries. However, there are concerns about job displacement and ethical issues. Governments are beginning to develop policies to regulate AI development.`,
            options: [
                "Ngừng phát triển AI",
                "Phát triển chính sách điều chỉnh",
                "Cấm công ty sử dụng AI",
                "Tài trợ AI không giới hạn",
            ],
            correct: "Phát triển chính sách điều chỉnh",
        },
        // Writing
        {
            id: 4,
            type: "essay",
            skill: "writing",
            question: "Viết một bài luận (150-200 từ) về tác động của công nghệ đến cuộc sống hàng ngày",
            correct: "",
        },
        // Speaking
        {
            id: 5,
            type: "speaking",
            skill: "speaking",
            question: "Hãy nói về công việc hoặc học tập của bạn trong 1-2 phút",
            correct: "",
        },
    ],
    listening: [
        {
            id: 0,
            type: "multiple-choice",
            skill: "listening",
            question: "Người phát biểu nói về vấn đề nào?",
            audioUrl: "/audio/listening-1.mp3",
            options: ["Giáo dục", "Môi trường", "Kinh tế", "Y tế"],
            correct: "Giáo dục",
        },
        {
            id: 1,
            type: "multiple-choice",
            skill: "listening",
            question: "Đâu là lợi ích chính được đề cập?",
            audioUrl: "/audio/listening-2.mp3",
            options: ["Tiết kiệm chi phí", "Tăng hiệu suất", "Cải thiện sức khỏe", "Bảo vệ môi trường"],
            correct: "Tăng hiệu suất",
        },
        {
            id: 2,
            type: "multiple-choice",
            skill: "listening",
            question: "Người phát biểu khuyên gì?",
            audioUrl: "/audio/listening-3.mp3",
            options: ["Tăng đầu tư", "Giảm chi tiêu", "Đợi thêm thời gian", "Hành động ngay"],
            correct: "Hành động ngay",
        },
    ],
    reading: [
        {
            id: 0,
            type: "multiple-choice",
            skill: "reading",
            question: 'Từ "remarkable" trong bài viết có nghĩa là gì?',
            passage: `Artificial intelligence has made remarkable progress in recent years. Many scientists believe AI will revolutionize various industries. However, there are concerns about job displacement and ethical issues. Governments are beginning to develop policies to regulate AI development.`,
            options: ["Thường xuyên", "Đáng chú ý", "Kỳ quặc", "Chậm"],
            correct: "Đáng chú ý",
        },
        {
            id: 1,
            type: "multiple-choice",
            skill: "reading",
            question: "Chính phủ đang làm gì về AI?",
            passage: `Artificial intelligence has made remarkable progress in recent years. Many scientists believe AI will revolutionize various industries. However, there are concerns about job displacement and ethical issues. Governments are beginning to develop policies to regulate AI development.`,
            options: [
                "Ngừng phát triển AI",
                "Phát triển chính sách điều chỉnh",
                "Cấm công ty sử dụng AI",
                "Tài trợ AI không giới hạn",
            ],
            correct: "Phát triển chính sách điều chỉnh",
        },
        {
            id: 2,
            type: "multiple-choice",
            skill: "reading",
            question: "Các nhà khoa học tin rằng AI sẽ làm gì?",
            passage: `Artificial intelligence has made remarkable progress in recent years. Many scientists believe AI will revolutionize various industries. However, there are concerns about job displacement and ethical issues. Governments are beginning to develop policies to regulate AI development.`,
            options: ["Gây hại cho xã hội", "Cách mạng hóa các ngành công nghiệp", "Không có tác động", "Giảm năng suất"],
            correct: "Cách mạng hóa các ngành công nghiệp",
        },
    ],
    writing: [
        {
            id: 0,
            type: "essay",
            skill: "writing",
            question: "Viết một bài luận (150-200 từ) về tác động của công nghệ đến cuộc sống hàng ngày",
            correct: "",
        },
        {
            id: 1,
            type: "essay",
            skill: "writing",
            question:
                'Hãy viết một bài luận (150-200 từ) trả lời câu hỏi: "Bạn thích sống ở thành phố hay nông thôn và vì sao?"',
            correct: "",
        },
        {
            id: 2,
            type: "essay",
            skill: "writing",
            question: "Viết một bài luận (150-200 từ) về tầm quan trọng của tiếng Anh trong thế giới hiện đại",
            correct: "",
        },
    ],
    speaking: [
        {
            id: 0,
            type: "speaking",
            skill: "speaking",
            question: "Hãy nói về công việc hoặc học tập của bạn trong 1-2 phút",
            correct: "",
        },
        {
            id: 1,
            type: "speaking",
            skill: "speaking",
            question: "Mô tả một kỳ nghỉ hoặc chuyến du lịch yêu thích của bạn (1-2 phút)",
            correct: "",
        },
        {
            id: 2,
            type: "speaking",
            skill: "speaking",
            question: "Nói về một người bạn hoặc gia đình thân thiết của bạn (1-2 phút)",
            correct: "",
        },
    ],
}

export default class ExamQuestions {
    static getQuestionsBySkill(skill: string): Question[] {
        return questionBank[skill as keyof typeof questionBank] || questionBank.full
    }
}
