// ISO certification page: codes only. Every text lives in translate.json under "iso".
export const ISO_PATH = "/iso-certification"

export const ISO_STANDARDS = [
  { key: "9001", code: "ISO 9001" },
  { key: "14001", code: "ISO 14001" },
  { key: "45001", code: "ISO 45001" },
  { key: "22000", code: "ISO 22000" },
  { key: "27001", code: "ISO/IEC 27001" }
] as const

export const ISO_MORE = [
  { key: "13485", code: "ISO 13485" },
  { key: "50001", code: "ISO 50001" },
  { key: "22301", code: "ISO 22301" },
  { key: "37001", code: "ISO 37001" },
  { key: "28000", code: "ISO 28000" },
  { key: "haccp", code: "HACCP" }
] as const

export const ISO_SECTORS = [
  { key: "construction", codes: ["ISO 9001", "ISO 14001", "ISO 45001"] },
  { key: "industry", codes: ["ISO 9001", "ISO 22000", "ISO 14001"] },
  { key: "logistics", codes: ["ISO 9001", "ISO 28000", "ISO 45001"] },
  { key: "health", codes: ["ISO 13485", "ISO 9001"] },
  { key: "it", codes: ["ISO/IEC 27001", "ISO 9001", "ISO 22301"] },
  { key: "services", codes: ["ISO 9001", "ISO/IEC 27001"] }
] as const

export const ISO_FAQ = ["issuer", "tender", "duration", "cost", "validity", "editions", "abroad"] as const
