"use client"

import { useEffect, useRef, useState } from "react"
import { Camera } from "lucide-react"

export default function PrepareCamera() {
    const videoRef = useRef<HTMLVideoElement>(null)
    const [stream, setStream] = useState<MediaStream | null>(null)
    const [error, setError] = useState<string>("")

    useEffect(() => {
        async function startCamera() {
            try {
                const mediaStream = await navigator.mediaDevices.getUserMedia({
                    video: true,
                    audio: false,
                })
                setStream(mediaStream)
                if (videoRef.current) {
                    videoRef.current.srcObject = mediaStream
                }
            } catch (err) {
                setError("Không thể truy cập camera. Vui lòng kiểm tra quyền truy cập.")
                console.error("Camera error:", err)
            }
        }

        startCamera()

        return () => {
            if (stream) {
                stream.getTracks().forEach((track) => track.stop())
            }
        }
    }, [])

    return (
        <div className="flex flex-col items-center gap-4">
            <div className="relative w-64 h-48 bg-gray-900 rounded-lg overflow-hidden">
                {error ? (
                    <div className="absolute inset-0 flex items-center justify-center text-white text-sm p-4 text-center">
                        {error}
                    </div>
                ) : (
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover"
                    />
                )}
                <div className="absolute bottom-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
                    <Camera size={12} />
                    Camera
                </div>
            </div>
        </div>
    )
}
