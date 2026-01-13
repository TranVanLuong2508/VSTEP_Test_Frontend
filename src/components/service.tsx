"use client"

import Link from "next/link"
import { Headphones, BookOpen, PenTool, Mic } from "lucide-react"

export default function Services() {
    const services = [
        {
            icon: Headphones,
            title: "Nghe (Listening)",
            description: "Luyện kỹ năng nghe theo đề thi chính thức",
            skill: "listening",
        },
        {
            icon: BookOpen,
            title: "Đọc (Reading)",
            description: "Luyện đọc hiểu từ dễ đến khó",
            skill: "reading",
        },
        {
            icon: PenTool,
            title: "Viết (Writing)",
            description: "Viết bài luận được chấm bởi giám khảo",
            skill: "writing",
        },
        {
            icon: Mic,
            title: "Nói (Speaking)",
            description: "Phát âm và trả lời câu hỏi nói",
            skill: "speaking",
        },
    ]

    return (
        <section id="services" className="py-16 px-4 bg-gray-50">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Dịch vụ của chúng tôi</h2>
                    <p className="text-gray-600 text-lg">Luyện tập 4 kỹ năng với giao diện mô phỏng thực tế</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {services.map((service) => {
                        const Icon = service.icon
                        return (
                            <div key={service.skill} className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition">
                                <Icon className="w-12 h-12 text-primary mb-4" />
                                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                                <p className="text-gray-600 mb-6">{service.description}</p>
                                <Link
                                    href="/exam/prepare"
                                    className="text-primary font-semibold hover:text-accent transition inline-block"
                                >
                                    Luyện ngay →
                                </Link>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
