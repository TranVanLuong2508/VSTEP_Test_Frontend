"use client"

import Header from "@/components/header"
import Hero from "@/components/hero"
import Services from "@/components/service"
import ExamStats from "@/components/exam-stats"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Services />
      <ExamStats />
      <Footer />
    </div>
  )
}
