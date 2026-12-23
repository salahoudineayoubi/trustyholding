import React, { useEffect, useRef, useState } from "react"
import Skeleton from "@mui/material/Skeleton"
import { useReducedMotion } from "framer-motion"
import { cloudinaryImage, cloudinaryVideo } from "@utils/cloudinary_image"
import { photo, video as videoSrc, pexelsUrl, type PhotoSlot, type VideoSlot } from "@constants/media"

function posterUrl(p: { cloudinary?: string; pexels?: number }) {
  return p.cloudinary ? cloudinaryImage(p.cloudinary, { width: 1920 }) : p.pexels ? pexelsUrl(p.pexels, 1920) : undefined
}

// Full-bleed background: muted looping video over its poster, dark gradient for legibility.
// Skeleton (wave) until the poster is loaded; the video fades in once it can play.
// No video for reduced-motion users or data-saver connections (poster only).
export default function BackgroundMedia({ videoSlot, imageSlot, imagePosition, overlay = "strong" }: { videoSlot?: VideoSlot; imageSlot?: PhotoSlot; imagePosition?: string; overlay?: "strong" | "soft" | "left" }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLVideoElement>(null)
  const [posterLoaded, setPosterLoaded] = useState(false)
  const [videoReady, setVideoReady] = useState(false)
  const saveData = typeof navigator !== "undefined" && (navigator as any).connection?.saveData
  const v = videoSlot ? videoSrc(videoSlot) : null
  const poster = posterUrl(imageSlot ? photo(imageSlot) : v ? v.poster : {})
  const play = Boolean(v) && !reduce && !saveData

  useEffect(() => { if (play && ref.current) ref.current.play().catch(() => undefined) }, [play])

  const gradients = {
    strong: "linear-gradient(180deg, rgba(7,24,43,.6) 0%, rgba(7,24,43,.25) 45%, rgba(7,24,43,.92) 100%), linear-gradient(90deg, rgba(7,24,43,.7) 0%, rgba(7,24,43,0) 65%)",
    soft: "linear-gradient(180deg, rgba(7,24,43,.45), rgba(7,24,43,.8))",
    left: "linear-gradient(90deg, rgba(7,24,43,.92) 0%, rgba(7,24,43,.7) 45%, rgba(7,24,43,.15) 100%)"
  }

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="bg-ocean absolute inset-0" />
      {!posterLoaded && !videoReady && (
        <Skeleton variant="rectangular" animation="wave"
          sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", transform: "none", bgcolor: "rgba(255,255,255,.06)" }} />
      )}
      {poster && (
        <img src={poster} alt="" style={{ objectPosition: imagePosition }} onLoad={() => setPosterLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${posterLoaded ? "opacity-100" : "opacity-0"}`} />
      )}
      {play && v && (
        <video ref={ref} src={v.url.includes("res.cloudinary.com") ? cloudinaryVideo(v.url, 1920) : v.url}
          autoPlay muted loop playsInline preload="metadata" onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${videoReady ? "opacity-100" : "opacity-0"}`} />
      )}
      <div className="absolute inset-0" style={{ background: gradients[overlay] }} />
    </div>
  )
}
