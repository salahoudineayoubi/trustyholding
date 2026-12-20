import React, { useState } from "react"
import Skeleton from "@mui/material/Skeleton"
import { cloudinaryImage, cloudinarySrcSet } from "@utils/cloudinary_image"
import { photo, pexelsUrl, type PhotoSlot } from "@constants/media"

type Props = { slot: PhotoSlot | string; alt: string; width: number; aspect?: number; className?: string; priority?: boolean; sizes?: string; dark?: boolean }

// Cloudinary copy (f_auto,q_auto, cropped) when uploaded, else Pexels' CDN.
// A MUI Skeleton (wave) stays until the image has loaded, then the image fades in.
// `className` sizes/positions the wrapper; the image always fills it.
export default function SmartImage({ slot, alt, width, aspect, className = "", priority, sizes, dark = true }: Props) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const { cloudinary, pexels } = photo(slot)
  const hasSrc = Boolean(cloudinary || pexels) && !failed
  const h = aspect ? Math.round(width * aspect) : undefined
  const src = !hasSrc ? undefined : cloudinary
    ? cloudinaryImage(cloudinary, { width, height: h })
    : `${pexelsUrl(pexels!, width)}${h ? `&h=${h}` : ""}`
  const srcSet = !hasSrc ? undefined : cloudinary
    ? cloudinarySrcSet(cloudinary, width, aspect)
    : [1, 2].map((d) => `${pexelsUrl(pexels!, width * d)}${h ? `&h=${h * d}` : ""} ${width * d}w`).join(", ")
  const positioned = /(^|\s)(absolute|fixed|relative|sticky)(\s|$)/.test(className)

  return (
    <span className={`block overflow-hidden ${positioned ? "" : "relative"} ${className}`} style={aspect ? { aspectRatio: `${1 / aspect}` } : undefined}>
      {(!loaded || !hasSrc) && (
        <Skeleton variant="rectangular" animation={hasSrc ? "wave" : false} aria-hidden="true"
          sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", transform: "none", bgcolor: dark ? "rgba(11,36,64,.14)" : "rgba(255,255,255,.08)" }} />
      )}
      {hasSrc && (
        <img src={src} srcSet={srcSet} sizes={sizes || `(max-width: 768px) 100vw, ${width}px`} alt={alt}
          loading={priority ? "eager" : "lazy"} decoding="async"
          onLoad={() => setLoaded(true)} onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`} />
      )}
    </span>
  )
}
