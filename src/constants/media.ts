// Every visual of the site, by slot. Source: Pexels (free licence, commercial
// use allowed, no attribution required — https://www.pexels.com/license/).
//
// `npm run media:cloudinary` uploads each source to Cloudinary and writes
// cloudinary_media.json; the site then serves the Cloudinary copy
// (f_auto,q_auto, right-sized) and falls back to Pexels for any missing slot.
import cloudinaryMap from "./cloudinary_media.json"

type Src = { pexels: number; credit: string }
type VideoSrc = { url: string; poster: number; credit: string }

export const PHOTOS = {
  "hero.poster": { pexels: 1117210, credit: "Pexels" },
  "about.istanbul": { pexels: 40551819, credit: "Zeynep Şahin / Pexels" },
  "about.city": { pexels: 32838840, credit: "Pexels" },
  "about.handshake": { pexels: 8939052, credit: "Pexels" },
  "cta.containers": { pexels: 906494, credit: "Pexels" },
  "freight.sea": { pexels: 1117210, credit: "Pexels" },
  "freight.port": { pexels: 13025947, credit: "Andrea Musto / Pexels" },
  "freight.air": { pexels: 35424560, credit: "Pexels" },
  "freight.road": { pexels: 5410923, credit: "Pexels" },
  "freight.customs": { pexels: 30268251, credit: "Pexels" },
  "freight.containers": { pexels: 122164, credit: "Pexels" },
  "iso.hero": { pexels: 28196491, credit: "Pexels" },
  "iso.audit": { pexels: 7433919, credit: "Pexels" },
  "iso.documents": { pexels: 8439750, credit: "Pexels" },
  "division.freight-forwarding": { pexels: 1117210, credit: "Pexels" },
  "division.international-trade": { pexels: 122164, credit: "Pexels" },
  "division.customs-compliance": { pexels: 30268251, credit: "Pexels" },
  "division.consulting-engineering": { pexels: 18569745, credit: "Pexels" },
  "division.construction-projects": { pexels: 5505119, credit: "Pexels" },
  "division.medical-lab-equipment": { pexels: 7089625, credit: "MART PRODUCTION / Pexels" },
  "category.furniture": { pexels: 8089170, credit: "Pexels" },
  "category.living-room-set": { pexels: 6312357, credit: "Pexels" },
  "category.kitchen-furniture": { pexels: 6980564, credit: "Pexels" },
  "category.office-furniture": { pexels: 33827333, credit: "Capture Crew / Pexels" },
  "category.rugs-carpets": { pexels: 10352361, credit: "Nikita Igonkin / Pexels" },
  "category.construction-materials": { pexels: 30112371, credit: "Pexels" },
  "category.marbles-tiles": { pexels: 4709013, credit: "Kaboompics / Pexels" },
  "category.bathrooms": { pexels: 6207947, credit: "Pexels" },
  "category.doors": { pexels: 36777846, credit: "Curtis Adams / Pexels" },
  "category.lighting": { pexels: 16985204, credit: "Pexels" },
  "category.chandeliers": { pexels: 16985204, credit: "Pexels" },
  "category.wall-lamps": { pexels: 33124324, credit: "Yaşar Başkurt / Pexels" },
  "category.machinery": { pexels: 18569745, credit: "Pexels" },
  "category.bricks-machines": { pexels: 37528609, credit: "SHOX ART / Pexels" },
  "category.livestock-agriculture": { pexels: 6020273, credit: "Pexels" },
  "category.agricultural-machines": { pexels: 6020273, credit: "Pexels" },
  "category.incubators-hatchers": { pexels: 58906, credit: "Brenda Timmermans / Pexels" },
  "category.foods-beverages": { pexels: 9415575, credit: "Ahmet Polat / Pexels" },
  "category.medical-equipment": { pexels: 7089625, credit: "MART PRODUCTION / Pexels" }
} satisfies Record<string, Src>

export const VIDEOS = {
  "hero": { url: "https://videos.pexels.com/video-files/2943126/2943126-hd_1920_1080_24fps.mp4", poster: 1117210, credit: "Alexander Bobrov / Pexels" },
  "freight": { url: "https://videos.pexels.com/video-files/3840442/3840442-hd_1920_1080_30fps.mp4", poster: 13025947, credit: "Tom Fisk / Pexels" },
  "road": { url: "https://videos.pexels.com/video-files/5171156/5171156-hd_1920_1080_30fps.mp4", poster: 5410923, credit: "Alex Kad / Pexels" },
  "sea": { url: "https://videos.pexels.com/video-files/8398549/8398549-hd_1920_1080_30fps.mp4", poster: 1117210, credit: "Tetrakis Sphericon / Pexels" }
} satisfies Record<string, VideoSrc>

export type PhotoSlot = keyof typeof PHOTOS
export type VideoSlot = keyof typeof VIDEOS

const CLOUD = cloudinaryMap as Record<string, string>

export const pexelsUrl = (id: number, width = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${width}`

/** Original-resolution source (used by the Cloudinary upload script). */
export const pexelsOriginal = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`

export function photo(slot: PhotoSlot | string): { cloudinary?: string; pexels?: number } {
  const src = (PHOTOS as Record<string, Src>)[slot]
  return { cloudinary: CLOUD[`photo:${slot}`], pexels: src?.pexels }
}

export function video(slot: VideoSlot): { url: string; poster: { cloudinary?: string; pexels?: number } } {
  const v = VIDEOS[slot]
  return { url: CLOUD[`video:${slot}`] || v.url, poster: { cloudinary: CLOUD[`poster:${slot}`], pexels: v.poster } }
}
