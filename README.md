# Trusty Holding — site vitrine

Site de présentation (aucun backend). Toutes les demandes partent sur **WhatsApp +90 534 771 49 87** avec un message pré-rempli et traduit.

Même stack que KolayExpress : React 19 · CRA + craco · TypeScript · MUI 7 · Tailwind 3 · i18next (EN / FR / TR / AR, arabe en RTL) · framer-motion · lucide-react.

## Lancer

```bash
npm install
npm start          # http://localhost:3000
npm run build      # dossier build/ à déployer (Netlify, Vercel, cPanel…)
```

`public/_redirects` gère les routes côté client sur Netlify. Sur cPanel/Apache, rediriger toutes les routes vers `index.html`.

## Où modifier quoi

| Quoi | Fichier |
|---|---|
| Numéro WhatsApp, téléphone, e-mail, adresse, réseaux sociaux | `src/constants/contact.ts` |
| Services, catégories, produits (4 langues) | `src/constants/content.ts` |
| Textes de l'interface (4 langues) | `public/locales/{en,fr,tr,ar}/translate.json` |
| Page Certification ISO : normes et secteurs (textes sous `iso` dans `translate.json`) | `src/constants/iso.ts` |
| Photos et vidéos (par emplacement) | `src/constants/media.ts` |

## Images et vidéos → Cloudinary

Les visuels viennent de Pexels (licence libre, usage commercial autorisé). Pour les servir depuis Cloudinary (optimisation `f_auto,q_auto`, redimensionnement automatique) :

```bash
CLOUDINARY_CLOUD_NAME=xxx CLOUDINARY_API_KEY=xxx CLOUDINARY_API_SECRET=xxx npm run media:cloudinary
npm run build
```

Le script envoie chaque photo et vidéo de `media.ts` sur Cloudinary et écrit `src/constants/cloudinary_media.json`. Le secret reste sur votre machine : il n'est jamais inclus dans le site. Tout emplacement absent de ce fichier est servi depuis Pexels.

## Déploiement automatique (comme about.kolayexpress.com)

- **GitHub Actions** (`.github/workflows/ci.yml`) : à chaque push/PR → install, type-check, contrôle des traductions, build, vérification SEO.
- **DigitalOcean App Platform** (`.do/app.yaml`) : rebuild + mise en ligne automatique à chaque push sur `main`.
  Création unique : App Platform → Create App → GitHub → `salahoudineayoubi/trustyholding`, branche `main`, puis coller `.do/app.yaml` dans Settings → App Spec (ou `doctl apps create --spec .do/app.yaml`).
  Ensuite pointer le DNS de `trustyholding.com` / `www` vers l'app (CNAME donné par DigitalOcean, ou via Cloudflare).
- Hébergement Apache/cPanel possible aussi : uploader `build/` (le `.htaccess` est inclus).

## SEO

`npm run build` génère, après le build React, une page HTML statique par route (title, description, canonical, hreflang en/fr/tr/ar, Open Graph, Twitter, JSON-LD), `sitemap.xml`, `robots.txt` et `404.html` (`scripts/seo-build.js`).
