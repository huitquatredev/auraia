# Auraia Studio

Site vitrine du studio Auraia — Astro (composants vanilla), contenu dans
Storyblok, images optimisées par le Storyblok Image Service, déploiement Vercel.

## Stack

- **Astro 7** : SSG en production, SSR sur les previews Vercel (`IS_PREVIEW`), aucun framework UI.
- **Storyblok** : espace `auraia` (`296861176449589`). Cinq pages, un modèle
  de blocs, 40 médias. Le Visual Editor utilise `@storyblok/astro`
  (`StoryblokPreview`, `getPayload`, middleware de live preview).
- **Image Service Storyblok** : AVIF, WebP et JPEG générés à la demande, en
  plusieurs largeurs, avec `srcset` et `sizes`.
- **Vercel** : build statique, en-têtes de sécurité, cache immuable des assets.
- Le design system est dans `design-system/` ; le site en reprend les tokens,
  composants et le grain.

## Direction visuelle

La composition vient d'**Aubergine** (Lexington) : navigation éditoriale à trois
mots, hero plein cadre, sections en 12 colonnes, très grands titres, listes de
services à filets, images larges, bandeaux pleine largeur et footer clair.

L'identité reste **Aura** : papier chaud, encre, orange/ambre/ciel/nuit,
Nohemi + Gambetta, grain, images et cartes arrondies, boutons Osmo 097. Pas de
Lenis, de GSAP ni de carrousel automatique : la sobriété et les règles de
mouvement Aura restent prioritaires.

## Démarrage

```bash
npm install
cp .env.example .env
# Renseigner STORYBLOK_TOKEN (Content Delivery API, lecture seule)
npm run dev
```

Le site est sur `http://localhost:4321`. Pour le Visual Editor en local,
utiliser `LOCAL_HTTPS=TRUE npm run dev` (HTTPS via mkcert).

En développement, l'API Storyblok est interrogée en `version=draft` : les
modifications non publiées sont visibles. En production, `version=published`.

## Preview SSR / production SSG

`IS_PREVIEW` (TRUE/FALSE, insensible à la casse) pilote le mode de rendu :

| `IS_PREVIEW` | Sortie | Contenu Storyblok | Cache |
| --- | --- | --- | --- |
| `FALSE` | `static` (SSG) | `published` | cache build |
| `TRUE` | `server` + `@astrojs/vercel` (SSR) | `draft` | aucun |

Sur Vercel, définir `IS_PREVIEW=FALSE` dans **Production** et
`IS_PREVIEW=TRUE` dans **Preview**. Le token Storyblok doit pouvoir lire les
drafts pour les previews. Le reste du build est identique.

### Visual Editor Storyblok

- Utiliser une URL de **Preview** Vercel avec `IS_PREVIEW=TRUE` (pas le domaine
  de production, qui reste SSG et publié). Une URL de branche stable ou un
  domaine de preview dédié évite de changer l'URL à chaque déploiement.
- `vercel.json` autorise l'iframe Storyblok via
  `Content-Security-Policy: frame-ancestors 'self' https://*.storyblok.com`
  et ne renvoie plus `X-Frame-Options: DENY`.
- Le pont officiel `@storyblok/astro` est utilisé : `<StoryblokPreview liveUpdate />`
  charge le Preview Bridge, écoute `input`, `change` et `published`, et met à
  jour l'aperçu pendant la saisie. Sur `change` / `published`, la page est
  rechargée.
- `src/middleware.ts` monte `storyblokPreviewMiddleware` : les payloads POST du
  Visual Editor sont conservés dans `Astro.locals`.
- `getPayload()` est lu dans `src/pages/index.astro` et `src/pages/[slug].astro` :
  le contenu non sauvegardé est rendu en priorité, avec repli sur l'API
  Storyblok en `draft`.
- Chaque bloc (sections et éléments imbriqués : services, projets, témoignages…)
  porte les attributs `data-blok-c` / `data-blok-uid` dérivés de `_editable`.
  Un clic dans l'aperçu ouvre donc le bon bloc dans l'éditeur.
- En local, l'iframe du Visual Editor exige HTTPS :
  `LOCAL_HTTPS=TRUE npm run dev`. Le plugin `vite-plugin-mkcert` génère le
  certificat ; l'ouvrir une fois dans un onglet pour l'accepter, puis pointer
  l'environnement Storyblok vers `https://localhost:4321/`. Pour l'accueil,
  mettre le **Real path** à `/`.
- Si la protection des déploiements Vercel est activée, l'autoriser pour
  Storyblok ou utiliser un bypass de protection.
- Le domaine de production `*.vercel.app` peut servir de vitrine, mais pas
  d'aperçu draft : Storyblok doit pointer vers l'URL de Preview.

## Comment le contenu vit dans Storyblok

Un seul type de contenu racine, `page`, avec un champ `body` en blocs :

| Bloc | Usage |
| --- | --- |
| `hero` | En-tête d'accueil (dégradé) ou de page (papier, portrait) |
| `text_section` | Titre, texte Markdown, CTA |
| `services` + `service` | Cartes de la home ou liste détaillée |
| `split` + image | Portrait + texte, ou décor |
| `press` | Encart chronique |
| `testimonials` + `testimonial` | Trois recommandations clientes |
| `cta` | Bandeau d'appel avec feuillage |
| `portfolio` + `portfolio_category` + `project` | Réalisations |
| `engagements` + `engagement` | Cinq engagements du studio |
| `contact_form` | Champs et libellés du formulaire |

Les textes longs sont en **Markdown**, ce qui les rend simples à éditer dans
Storyblok. Les liens sont des champs texte (URL + libellé), les images des
champs `asset` ou `multiasset`.

Le rendu est dans `src/components/blocks/`. `Blocks.astro` fait la
correspondance entre le nom du bloc Storyblok et le composant Astro.

## Images

`Media.astro` transforme une URL d'asset Storyblok en :

```html
<picture>
  <source type="image/avif" srcset="…/m/400x0/filters:format(avif):quality(78) 400w, …" sizes="…">
  <source type="image/webp" srcset="…" sizes="…">
  <img src="…/m/1400x0/filters:format(jpeg):quality(78)" srcset="…" sizes="…" width height loading="lazy">
</picture>
```

- Les largeurs sont définies par usage (`widths`), les tailles d'affichage par
  `sizes`.
- Le format de repli est le JPEG, ou le PNG pour les visuels à transparence
  (icônes, feuillages).
- Le héros est en `loading="eager"` + `fetchpriority="high"`.
- Tous les médias sont stockés dans Storyblok ; ajouter une image dans
  l'éditeur suffit, aucune commande de build n'est nécessaire.

## Seed local (optionnel)

Les scripts de `seed/` permettent de rejouer la migration depuis le site
WordPress. Ils nécessitent le **Management API token** (local uniquement, ne
jamais le déployer) :

```bash
# .env
STORYBLOK_SPACE_ID=296861176449589
STORYBLOK_MANAGEMENT_TOKEN=sb_pat_…

npm run seed:images    # télécharge et normalise les originaux dans seed/cache
npm run seed:assets    # upload dans Storyblok (idempotent)
npm run seed:schema    # crée / met à jour les composants
npm run seed:content   # crée / met à jour et publie les 5 pages
```

`seed/images.json` documente chaque image (URL source, alt, largeur maximale).
`seed/cache/storyblok-assets.json` conserve la correspondance clé → asset
Storyblok pour éviter les doublons.

## Déploiement Vercel

1. Pousser le projet sur un dépôt Git, l'importer dans Vercel.
2. Ajouter la variable d'environnement **`STORYBLOK_TOKEN`** (token public de
   l'espace, lecture seule).
3. Build : `npm run build`. Ne pas forcer `outputDirectory` : Vercel utilise
   `dist` en SSG et `.vercel/output` en SSR via l'adaptateur.
4. Variables **`IS_PREVIEW`** :
   - Production : `IS_PREVIEW=FALSE` → build statique, contenu publié.
   - Preview : `IS_PREVIEW=TRUE` → SSR via `@astrojs/vercel`, contenu Storyblok
     en draft, sans cache de contenu.
5. Variables optionnelles pour le formulaire : `RESEND_API_KEY`,
   `CONTACT_FROM`, `CONTACT_TO`.
6. Dans Storyblok, ajouter un webhook sur `story.published` vers un
   **Deploy Hook Vercel** pour reconstruire le site à chaque publication.
   En production statique, c'est ce qui rend les modifications visibles ;
   en preview SSR, le contenu est déjà à jour à chaque requête.
7. Rattacher le domaine `auraiastudio.fr`.

## Points à valider

- **Hébergement** : la carte « Hébergement statique » a été réécrite pour
  Vercel. L'ancienne mention O2Switch / 94 % d'énergie décarbonée n'est plus
  exacte et a été retirée. À valider avec Aurore.
- **Formulaire de contact** : une fonction Vercel (`api/contact.js`) envoie
  le message via Resend si `RESEND_API_KEY` et `CONTACT_FROM` sont définis.
  Sans configuration, le formulaire bascule sur un `mailto:` prérempli vers le
  destinataire Storyblok (`contact@auraiastudio.fr` par défaut). À valider :
  l'adresse de réception et le domaine d'envoi Resend.
- **Cookies** : aucun script de mesure d'audience ni de publicité n'est chargé.
  La bannière Complianz de l'ancien site n'a donc pas été reprise.
- **Images** : les originaux ont été normalisés (max 1600–2000 px, JPEG/PNG/WebP)
  avant upload. L'Image Service génère les variantes AVIF/WebP/JPEG.
- **SEO** : titres, descriptions, canonical, Open Graph, JSON-LD
  `ProfessionalService`, sitemap et `robots.txt` sont en place. Les textes SEO
  sont éditables dans chaque page Storyblok.

## Structure

```
src/
  components/
    Button.astro        # bouton Osmo 097 adapté à la palette
    Media.astro         # <picture> AVIF/WebP/JPEG + srcset
    Block.astro         # routage des blocs
    Blocks.astro
    blocks/             # Hero, Services, Split, Portfolio, etc.
  layouts/Layout.astro  # SEO, header, footer, menu mobile, formulaire
  lib/storyblok.js      # Content API v2, Markdown, URLs Image Service
  styles/               # tokens, composants, styles du site
  pages/                # index, [slug], 404
design-system/          # système Aura (tokens, composants, preview)
seed/                   # migration WordPress → Storyblok
```
