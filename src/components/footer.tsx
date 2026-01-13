import { Mail, Phone } from "lucide-react"

export default function Footer() {
    return (
        <footer className="bg-primary text-white py-12 px-4">
            <div className="container mx-auto max-w-5xl">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="font-bold mb-4">Về VSTEP</h3>
                        <ul className="space-y-2 text-sm opacity-90">
                            <li>
                                <a href="#" className="hover:opacity-100 transition">
                                    Giới thiệu
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:opacity-100 transition">
                                    Liên hệ
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:opacity-100 transition">
                                    Blog
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold mb-4">Dịch vụ</h3>
                        <ul className="space-y-2 text-sm opacity-90">
                            <li>
                                <a href="#" className="hover:opacity-100 transition">
                                    Thi thử
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:opacity-100 transition">
                                    Luyện đề
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:opacity-100 transition">
                                    Khóa học
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold mb-4">Hỗ trợ</h3>
                        <ul className="space-y-2 text-sm opacity-90">
                            <li>
                                <a href="#" className="hover:opacity-100 transition">
                                    FAQ
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:opacity-100 transition">
                                    Hướng dẫn
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:opacity-100 transition">
                                    Điều khoản
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold mb-4">Liên hệ</h3>
                        <div className="space-y-2 text-sm opacity-90">
                            <div className="flex items-center gap-2">
                                <Phone size={16} />
                                <span>(+84) 902 710 030</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail size={16} />
                                <span>info@vstep.vn</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/20 pt-8">
                    <div className="flex flex-col sm:flex-row items-center justify-between">
                        <div className="flex items-center gap-2 mb-4 sm:mb-0">
                            <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                                <span className="text-primary font-bold">V</span>
                            </div>
                            <span className="font-bold">VSTEP Platform</span>
                        </div>
                        <p className="text-sm opacity-80">© 2026 VSTEP. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}
