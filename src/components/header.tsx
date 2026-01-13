"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-lg">V</span>
                        </div>
                        <span className="font-bold text-xl text-foreground">VSTEP</span>
                    </div>

                    <nav className="hidden md:flex items-center gap-8">
                        <a href="#services" className="text-foreground hover:text-primary transition">
                            Dịch vụ
                        </a>
                        <a href="#stats" className="text-foreground hover:text-primary transition">
                            Thành tựu
                        </a>
                        <a href="#" className="text-foreground hover:text-primary transition">
                            Lịch thi
                        </a>
                        <Link
                            href="/login"
                            className="bg-primary text-white px-6 py-2 rounded-lg font-medium hover:opacity-90 transition"
                        >
                            Đăng nhập
                        </Link>
                    </nav>

                    <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {isMenuOpen && (
                    <nav className="md:hidden mt-4 flex flex-col gap-4">
                        <a href="#services" className="text-foreground hover:text-primary transition">
                            Dịch vụ
                        </a>
                        <a href="#stats" className="text-foreground hover:text-primary transition">
                            Thành tựu
                        </a>
                        <a href="#" className="text-foreground hover:text-primary transition">
                            Lịch thi
                        </a>
                        <Link
                            href="/login"
                            className="bg-primary text-white px-6 py-2 rounded-lg font-medium w-full text-center"
                        >
                            Đăng nhập
                        </Link>
                    </nav>
                )}
            </div>
        </header>
    )
}
