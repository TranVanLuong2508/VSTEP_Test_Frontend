"use client"

import { useState, useRef } from "react"
import { Mic, Volume2 } from "lucide-react"

export default function PrepareMicrophone() {
    const [isRecording, setIsRecording] = useState(false)
    const [audioURL, setAudioURL] = useState<string>("")
    const mediaRecorderRef = useRef<MediaRecorder | null>(null)
    const chunksRef = useRef<Blob[]>([])

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
            const mediaRecorder = new MediaRecorder(stream)
            mediaRecorderRef.current = mediaRecorder
            chunksRef.current = []

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    chunksRef.current.push(e.data)
                }
            }

            mediaRecorder.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: "audio/webm" })
                const url = URL.createObjectURL(blob)
                setAudioURL(url)
                stream.getTracks().forEach((track) => track.stop())
            }

            mediaRecorder.start()
            setIsRecording(true)
        } catch (err) {
            console.error("Microphone error:", err)
            alert("Không thể truy cập microphone. Vui lòng kiểm tra quyền truy cập.")
        }
    }

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop()
            setIsRecording(false)
        }
    }

    return (
        <div className="flex flex-col items-center gap-4">
            <div className="flex gap-3">
                <button
                    onClick={isRecording ? stopRecording : startRecording}
                    className={`px-6 py-2 rounded-lg font-medium transition flex items-center gap-2 ${isRecording
                            ? "bg-red-500 text-white hover:bg-red-600"
                            : "bg-pink-500 text-white hover:bg-pink-600"
                        }`}
                >
                    <Mic size={18} />
                    {isRecording ? "Đang ghi..." : "Thử âm"}
                </button>

                {audioURL && !isRecording && (
                    <button className="px-6 py-2 bg-blue-400 text-white rounded-lg font-medium hover:bg-blue-500 transition flex items-center gap-2">
                        <Volume2 size={18} />
                        Nghe lại
                    </button>
                )}
            </div>

            {audioURL && !isRecording && (
                <audio src={audioURL} controls className="w-full max-w-md" />
            )}

            <div className="text-sm text-gray-600 space-y-1">
                <p>- Bước 1: Nghe đoạn audio mẫu bên dưới.</p>
                <p>- Bước 2: Bấm mic sát miệng.</p>
                <p>- Bước 3: Bấm "Thử âm" → sau đó "Nghe lại".</p>
            </div>
        </div>
    )
}
