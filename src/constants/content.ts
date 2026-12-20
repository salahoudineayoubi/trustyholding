// Static site content (EN / FR / TR / AR). Edit the texts in content.json —
// the same file feeds the site and the SEO build step (sitemap, static meta).
import type { I18n } from "@utils/i18n_text"
import data from "./content.json"

export type Highlight = { title: I18n; text: I18n }
export type Division = { slug: string; icon: string; title: I18n; tagline: I18n; summary: I18n; highlights: Highlight[] }
export type Category = { slug: string; name: I18n; description?: I18n; children: { slug: string; name: I18n }[] }
export type Product = { slug: string; category: string; featured?: boolean; name: I18n; summary: I18n; moq?: string; specs?: { label: string; value: string }[] }

export const DIVISIONS = data.divisions as Division[]
export const CATEGORIES = data.categories as Category[]
export const PRODUCTS = data.products as Product[]
export const STATS = data.stats as { value: string; label: I18n }[]
