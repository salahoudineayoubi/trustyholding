// Right-sized Cloudinary delivery (f_auto,q_auto + crop). Other URLs are returned unchanged.
const IMG = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.+)$/
const VID = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/video\/upload\/)(.+)$/

export function cloudinaryImage(url: string | null | undefined, box: { width: number; height?: number }): string | undefined {
  if (!url) return undefined
  const m = IMG.exec(url)
  if (!m) return url
  const w = Math.round(box.width)
  const parts = ["f_auto", "q_auto"]
  if (box.height) parts.push("c_fill", "g_auto", `w_${w}`, `h_${Math.round(box.height)}`)
  else parts.push("c_limit", `w_${w}`)
  return `${m[1]}${parts.join(",")}/${m[2]}`
}

export function cloudinarySrcSet(url: string | null | undefined, cssWidth: number, aspect?: number): string | undefined {
  if (!url || !IMG.test(url)) return undefined
  return [1, 2]
    .map((d) => {
      const w = Math.round(cssWidth * d)
      return `${cloudinaryImage(url, { width: w, height: aspect ? Math.round(w * aspect) : undefined })} ${w}w`
    })
    .join(", ")
}

// Adaptive web video: q_auto + max width; poster = first frame as JPG.
export function cloudinaryVideo(url: string | null | undefined, width = 1920): string | undefined {
  if (!url) return undefined
  const m = VID.exec(url)
  return m ? `${m[1]}q_auto,vc_auto,c_limit,w_${width}/${m[2]}` : url
}

export function cloudinaryVideoPoster(url: string | null | undefined, width = 1600): string | undefined {
  if (!url) return undefined
  const m = VID.exec(url)
  return m ? `${m[1]}so_1,f_auto,q_auto,c_limit,w_${width}/${m[2].replace(/\.\w+$/, ".jpg")}` : undefined
}
