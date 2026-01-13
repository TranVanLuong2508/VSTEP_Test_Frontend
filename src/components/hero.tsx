"use client"

import Link from "next/link"

export default function Hero() {
    return (
        <section className="bg-gradient-to-br from-primary to-accent py-20 px-4">
            <div className="container mx-auto max-w-4xl">
                <div className="text-center">
                    <div className="mb-4 inline-block bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium">
                        🎉 Khai giảng lớp B1 cấp tốc từ 17/01/2026
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Ôn luyện và thi thử VSTEP trực tuyến</h1>
                    <p className="text-lg text-white/90 mb-8">
                        Truy cập ngân hàng đề thi VSTEP mới nhất, luyện 4 kỹ năng, xem kết quả ngay. Mô phỏng 100% thi chính thức.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/exam/prepare"
                            className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition inline-block text-center"
                        >
                            Vào thi thử miễn phí
                        </Link>
                        <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition">
                            Xem lịch thi VSTEP
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}
