/**
 * Uploads every Pexels photo/video listed in src/constants/media.ts to Cloudinary
 * and writes src/constants/cloudinary_media.json (slot -> Cloudinary URL).
 *
 *   CLOUDINARY_CLOUD_NAME=... CLOUDINARY_API_KEY=... CLOUDINARY_API_SECRET=... npm run media:cloudinary
 *
 * Idempotent: fixed public_ids, already-uploaded slots are skipped (use --force to redo).
 * Signed upload: the API secret stays on your machine, never in the website bundle.
 */
const fs = require("fs")
const path = require("path")
const crypto = require("crypto")

const { CLOUDINARY_CLOUD_NAME: cloud, CLOUDINARY_API_KEY: key, CLOUDINARY_API_SECRET: secret } = process.env
const FOLDER = process.env.CLOUDINARY_FOLDER || "trustyholding/site"
const FORCE = process.argv.includes("--force")
if (!cloud || !key || !secret) {
  console.error("Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET.")
  process.exit(1)
}

const mediaTs = fs.readFileSync(path.join(__dirname, "../src/constants/media.ts"), "utf8")
const photos = [...mediaTs.matchAll(/"([\w.-]+)": \{ pexels: (\d+)/g)].map(([, slot, id]) => ({ slot, id }))
const videos = [...mediaTs.matchAll(/"([\w.-]+)": \{ url: "([^"]+)", poster: (\d+)/g)].map(([, slot, url, poster]) => ({ slot, url, poster }))

const outFile = path.join(__dirname, "../src/constants/cloudinary_media.json")
const out = JSON.parse(fs.existsSync(outFile) ? fs.readFileSync(outFile, "utf8") : "{}")

async function upload(file, publicId, resourceType) {
  const timestamp = Math.floor(Date.now() / 1000)
  const params = { folder: FOLDER, overwrite: "true", public_id: publicId, timestamp }
  const toSign = Object.keys(params).sort().map((k) => `${k}=${params[k]}`).join("&")
  const signature = crypto.createHash("sha1").update(toSign + secret).digest("hex")
  const body = new URLSearchParams({ ...params, file, api_key: key, signature })
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/${resourceType}/upload`, { method: "POST", body })
  const json = await res.json()
  if (!res.ok) throw new Error(json.error ? json.error.message : res.statusText)
  return json.secure_url
}

;(async () => {
  const pexelsOriginal = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&w=2600`
  for (const { slot, id } of photos) {
    const k = `photo:${slot}`
    if (out[k] && !FORCE) continue
    out[k] = await upload(pexelsOriginal(id), slot.replace(/\./g, "-"), "image")
    console.log("✓", k)
  }
  for (const { slot, url, poster } of videos) {
    if (!out[`video:${slot}`] || FORCE) { out[`video:${slot}`] = await upload(url, `video-${slot}`, "video"); console.log("✓ video", slot) }
    if (!out[`poster:${slot}`] || FORCE) out[`poster:${slot}`] = await upload(pexelsOriginal(poster), `poster-${slot}`, "image")
  }
  fs.writeFileSync(outFile, JSON.stringify(out, null, 2) + "\n")
  console.log(`\nDone: ${Object.keys(out).length} media in ${path.relative(process.cwd(), outFile)}. Rebuild the site.`)
})().catch((e) => { console.error(e.message); process.exit(1) })
