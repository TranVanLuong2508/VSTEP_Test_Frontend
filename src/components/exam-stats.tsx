export default function ExamStats() {
    const stats = [
        { label: "Lượt thi đã thực hiện", value: "7.200.000+" },
        { label: "Thí sinh luyện tập", value: "1.900.000+" },
        { label: "Đơn vị hợp tác", value: "35+" },
        { label: "Câu hỏi & đề thi", value: "6.000+" },
    ]

    return (
        <section id="stats" className="py-16 px-4">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Thành tựu của chúng tôi</h2>
                    <p className="text-gray-600">Hệ thống luyện thi VSTEP trực tuyến hàng đầu</p>
                </div>

                <div className="grid md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                            <p className="text-gray-600">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
