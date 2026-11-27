> **Note de refonte.** La composition des pages du site suit désormais une
> direction hybride inspirée d'Aubergine (navigation éditoriale, hero plein
> cadre, grands titres, listes, bandeaux). Les fondamentaux de ce document
> restent la référence : palette, Nohemi + Gambetta, grain, boutons, arrondis,
> accessibilité et sobriété.

# Auraia — Système Aura

Design system du studio Auraia · v1.0 · novembre 2026
Document de référence pour la refonte de `auraiastudio.fr`.

---

## 1. Ce que le site actuel raconte déjà

Le site possède une identité réelle, mais dispersée dans des règles ad hoc.
Le système Aura la consolide sans la réinventer.

| Relevé sur le site | Ce qu'on en garde |
| --- | --- |
| Palette `#FD8851`, `#E3AF64`, `#93B4E8`, `#516AC8`, `#26428B`, encre `#1F1F1F` | Les cinq teintes de marque et le bleu nuit |
| Logotype dégradé orange → ambre → gris → ciel, baseline « graphisme & communication durable » | Le dégradé comme signature, le logotype inchangé |
| Nohemi 400/600 pour les titres, la navigation, le logotype | Nohemi comme voix de structure |
| Gambetta absente, corps en `system-ui` | Une vraie voix éditoriale à ajouter |
| Cartes à bordure orange, rayon 20 px, boutons pilules | Les trois signatures de composant |
| Ombres `rgb(38 66 139 / .07)` et `.13` | Des ombres teintées, jamais noires |
| Feuillages blancs, icônes ligne orange, grain du visuel de couverture | Le vocabulaire d'image |
| Mesure de paragraphe à 85 ch, corps 16 px, aucun contraste documenté | Des garde-fous de lisibilité |

### Points de friction corrigés par le système

1. **Texte blanc sur orange** (`2,4:1`) et **titre blanc sur bandeau ciel** (`2,4:1`) : sous le seuil AA. Le système passe à l'encre sur orange et réserve le blanc au bleu nuit.
2. **Deux familles chargées, une seule utilisée** : Nohemi est présente mais le corps reste en police système. Le système donne un rôle explicite à chaque famille.
3. **Lignes trop longues** : `max-width: 85ch` sur les paragraphes. Ramené à 66 ch (52 ch en colonne).
4. **Échelle typographique plate** : H1 à 2,6 rem maximum, H2 à 2 rem. Ajout d'un Display et d'un chapeau pour hiérarchiser sans crier.
5. **Rayons et gris multiples** : 4 px, 6 px, 20 px, `#666`, `#aaa`, `#eaeaea`. Réduits à trois rayons et une gamme de neutres chauds.
6. **Rythme de section irrégulier** : 5 rem, 6 rem, 60 px, 40 px. Remplacés par un `--section-y` fluide.
7. **Dette CSS** : `!important`, sélecteurs `.page-id-*`, tailles inline. Le système s'appuie uniquement sur des tokens.

---

## 2. Positionnement et principes

**Promesse.** Accompagner les marques engagées vers des choix de communication visuelle plus responsables.
**Personnalité.** Lucide, sensible, exigeante, humaine. Une éthique du réel, pas un dogme.
**Mots-clés.** Aura, Gaïa, vivant, régénération, sobriété, justesse, harmonie, transmission.

Quatre principes, qui arbitrent tous les cas ambigus :

1. **La sobriété comme élégance** — peu d'effets, beaucoup d'air. Le vide est un matériau.
2. **La lumière comme signature** — le dégradé aura apparaît une fois par page, jamais en fond de texte nu.
3. **Le vivant plutôt que le géométrique** — formes douces, feuillages, grain, imperfections assumées.
4. **La lisibilité comme engagement** — contraste vérifié, 17 px minimum, 66 caractères par ligne. L'accessibilité et l'écoconception sont le même combat.

---

## 3. Voix

| Registre | Règle |
| --- | --- |
| Personne | Première personne (« je »), vouvoiement du lecteur. |
| Ton | Direct, chaleureux, précis. Aucune surpromesse. |
| Lexique | sens, justesse, sobriété, vivant, durable, accompagner, transmettre, harmonie, lucidité. |
| À éviter | « solutions innovantes », « disrupter », « digital », superlatifs, urgence commerciale, anglicismes marketing. |
| Preuve | Tout argument écologique est chiffré ou sourcé (ex. « 79 % d'eau économisée, source Steinbeis »). |
| Appels à l'action | Des verbes clairs : *Me contacter*, *Découvrir mes accompagnements*, *Discutons de votre projet*, *Voir mes engagements*. Jamais *En savoir plus* seul. |

La typographie traduit cette voix : **Nohemi** affirme et structure, **Gambetta** ralentit et raconte. Le serif n'est pas décoratif — il signale un passage où l'on parle du sens, pas d'une prestation.

---

## 4. Couleurs

### Teintes de marque

| Token | Valeur | Rôle | À ne pas faire |
| --- | --- | --- | --- |
| `--auraia-orange` | `#FD8851` | Accent, signal, aplats | Texte blanc dessus |
| `--auraia-gold` | `#E3AF64` | Lumière secondaire, guillemets | Texte sur blanc |
| `--auraia-ciel` | `#93B4E8` | Aplats doux, focus, bandeaux | Texte courant dessus |
| `--auraia-indigo` | `#516AC8` | Liens, états actifs | Grands aplats plein écran |
| `--auraia-nuit` | `#26428B` | Pied de page, bandeaux, bouton secondaire | — |

### Neutres

`--auraia-paper #FBF8F4` (fond) · `--auraia-surface #FFFFFF` (cartes) · `--auraia-line #E7E1D8` · `--auraia-muted #6B6862` · `--auraia-ink-soft #4A4843` · `--auraia-ink #1F1F1F`

Sur fond nuit, les étiquettes utilisent `--auraia-ciel-light #C9DCF7` (6,7:1). Le ciel `#93B4E8` reste un aplat : sur le bleu nuit, il plafonne à 4,4:1.

Le blanc pur devient un **papier chaud**. C'est le seul écart volontaire avec la version actuelle : il donne de la matière et réduit l'éblouissement.

### Dégradé signature

```css
background: linear-gradient(100deg, #fd8851 0%, #e3af64 34%, #c6bfb4 58%, #93b4e8 100%);
```

- Un seul par page.
- Toujours accompagné d'un grain (`feTurbulence` en data-URI). Le texte y est en encre ; le voile sombre et le texte blanc sont réservés aux photographies.
- Utilisable en `background-clip: text` pour le logotype, jamais pour un paragraphe.

### Contrastes vérifiés (WCAG 2.2)

| Combinaison | Ratio | Décision |
| --- | --- | --- |
| Encre / papier | 15,6:1 | Texte courant (AAA) |
| Blanc / nuit | 9,4:1 | Pied de page, bandeaux (AAA) |
| Ambre / encre | 8,3:1 | Accents sur sombre |
| Ciel / encre | 7,4:1 | Aplats clairs |
| Ciel clair / nuit | 6,7:1 | Étiquettes sur fond sombre |
| Encre / orange | 6,9:1 | **Bouton principal** |
| Indigo / papier | 4,7:1 | Liens, actions secondaires |
| Blanc / indigo | 4,9:1 | Bouton secondaire |
| Orange / nuit | 4,0:1 | Grands titres uniquement |
| Blanc / orange | 2,4:1 | **Interdit** |
| Ambre / blanc | 2,0:1 | **Interdit** |

---

## 5. Typographie

### Familles

| Famille | Graisses | Rôle | Fichiers |
| --- | --- | --- | --- |
| **Nohemi** | 400, 600 | Titres, navigation, boutons, étiquettes, corps | 2 × WOFF, 63 Ko |
| **Gambetta** | 400 romain + italique | Chapeaux, récits de projet, citations, éditorial | 2 × WOFF2, 42 Ko |

Poids total : **106 Ko**. Aucune troisième famille, aucune police d'icônes.
Nohemi est déjà utilisée par le site ; Gambetta est sous licence libre ITF (auto-hébergement autorisé).

### Échelle

| Rôle | Token | Taille | Interligne | Détail |
| --- | --- | --- | --- | --- |
| Display | `--text-display` | `clamp(44px, 5.5vw, 68px)` | 1,02 | `-0.03em` |
| Titre 1 | `--text-h1` | `clamp(32px, 3.6vw, 44px)` | 1,14 | `-0.03em` |
| Titre 2 | `--text-h2` | `clamp(26px, 2.8vw, 34px)` | 1,14 | `-0.02em` |
| Titre 3 | `--text-h3` | 21 px | 1,14 | `-0.02em` |
| Chapeau | `--text-lead` | `clamp(18px, 1.5vw, 22px)` | 1,55 | Gambetta |
| Corps | `--text-body` | 17 px | 1,7 | Nohemi 400 |
| Petit | `--text-small` | 15 px | 1,6 | — |
| Légende | `--text-caption` | 13 px | 1,5 | encre douce |
| Étiquette | `--text-micro` | 11 px | 1,2 | capitales, `+0.14em` |

### Règles

- Un seul H1 par page.
- Les titres sont `text-wrap: balance` ; les paragraphes `text-wrap: pretty`.
- Jamais de texte justifié.
- Les capitales ne servent qu'aux étiquettes courtes (max. 4 mots), jamais à un titre.
- Les italiques Gambetta signalent un mot que l'on prend au sérieux, pas une emphase décorative.

---

## 6. Espace, grille, rythme

- Base **4 px**. Échelle : 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128.
- Conteneur **1200 px**, large **1400 px**, étroit **780 px**.
- Gouttière fluide : `clamp(20px, 4vw, 40px)`.
- Section : `clamp(64px, 8vw, 128px)` vertical. Variante serrée : `clamp(48px, 5vw, 72px)`.
- Retrait éditorial (`--indent-editorial`) : 0 → 120 px, utilisé pour décaler les blocs de texte à droite du hero et des sections narratives.
- Grilles : `2fr / 1fr` (éditorial), `1fr / 1fr` (portrait + texte), `repeat(3, 1fr)` (services), `1fr auto` (encart presse).
- Toutes les grilles retombent en une colonne à **900 px**.

### Rayons

| Token | Valeur | Usage |
| --- | --- | --- |
| `--radius-xs` | 4 px | Étiquettes carrées, détails |
| `--radius-s` | 12 px | Champs, petits encarts |
| `--radius-m` | **20 px** | Cartes, images, médias — signature |
| `--radius-l` | 28 px | Grands bandeaux |
| `--radius-pill` | 999 px | Boutons, tags |

### Élévation

```css
--shadow-s: 0 1px 2px rgb(38 66 139 / .06);
--shadow-m: 0 2px 16px rgb(38 66 139 / .07);
--shadow-l: 0 10px 36px rgb(38 66 139 / .13);
```

Aucune ombre noire. Aucun `box-shadow` sur du texte.

---

## 7. Composants

### En-tête
Fond papier, filet bas. Logotype 280 px desktop / 200 px mobile. Navigation en Nohemi 400, 15 px, encre, actif en indigo. Un bouton principal à droite. Sous 860 px, la navigation se replie dans un menu plein écran (à maquetter).

### Logotype
- Version dégradée sur fond clair ; version blanche sur fond nuit.
- Zone de respiration : hauteur du « A » sur les quatre côtés.
- Ne jamais recomposer le dégradé, ne jamais inclure la baseline dans un espace inférieur à 160 px de large.
- Favicon : le « A » seul, orange.

### Boutons

| Variante | Défaut | Survol |
| --- | --- | --- |
| `btn--primary` | orange, encre, point encre | encre, blanc |
| `btn--secondary` | nuit, blanc, point orange | orange, encre |
| `btn--ghost` | transparent, filet, encre, point nuit | nuit, blanc |

Primaire et secondaire en pilule ; le **fantôme est un rectangle à angles droits** (filet, point et ouverture compris). Texte 15 px/600. Un **point** de la taille de la couleur de survol occupe le bord droit ; au survol, il s'ouvre par `clip-path` en 550 ms et remplit entièrement le bouton. Le texte se décale de `--btn-offset` pour se recentrer.

- Les deux couches visuelles sont nécessaires ; le nom accessible est porté une seule fois par la couche par défaut, la couche survol est décorative (`aria-hidden`).
- `[data-hover]` sur un parent déclenche l'ouverture depuis ce parent.
- Focus : anneau à 4 px, couleur adaptée au fond (nuit sur papier, ciel clair sur fond sombre).
- `prefers-reduced-motion` conserve le changement d'état, sans transition.
- Aucun déplacement du bouton, aucune ombre portée.

### Carte service
Bordure orange à 45 %, rayon 20 px, padding 24–32 px, contenu centré. Icône ligne orange de 120 px, titre 21 px, texte 15 px, lien flèche aligné en bas. Survol : bordure pleine + ombre `m` + −2 px.

### Fiche projet
Média 4:3 (rayon 20 px, voile ciel optionnel) → étiquette de catégorie → titre → liste de définitions : *Axe créatif*, *Intentions*, *Choix graphiques*, en Gambetta 15 px. La structure éditoriale du portfolio actuel est conservée ; elle devient un composant.

### Citation
Texte Gambetta 18–23 px, guillemet ouvrant ambre en débord, source en 13 px avec nom en 15 px/600. Jamais de carte autour : la citation respire sur le fond.

### Encart presse
Carte blanche, filet gauche orange de 5 px, rayon 0 12 12 0, ombre `m`, grille `1fr auto`. Étiquette source en indigo, titre 21 px, extrait 13 px, bouton ou flèche à droite.

### Bandeau d'appel
Fond nuit, rayon 28 px, padding fluide, feuillage blanc en décor (12 % d'opacité, coupé par le bord). Titre blanc, texte blanc à 78 %, bouton orange. Variante `--ciel` : fond ciel, texte encre.

### Formulaire
Étiquettes 11 px capitales en nuit, champs blancs à bordure 1 px, rayon 12 px, focus indigo + anneau ciel. Aide sous le champ en 13 px. Un seul bouton, à gauche.

### Pied de page
Fond nuit, logotype blanc, trois colonnes (studio / navigation / réseaux), filet blanc à 16 %, mentions en 13 px.

### États
- Focus : `outline: 2px solid #26428B` + `box-shadow: 0 0 0 3px rgb(147 180 232 / .55)`, décalage 3 px.
- Actif : couleur de lien nuit.
- Désactivé : opacité 45 %, curseur `not-allowed`, aucun survol.
- Erreur : bordure `#B3452F`, message en 13 px.

---

## 8. Direction artistique

**Le dégradé.** Orange → ambre → gris chaud → ciel, à 100°, avec grain fin. Une apparition par page : hero ou bandeau, jamais les deux. Le dégradé est clair : on y écrit en encre. Le voile sombre et le texte blanc sont réservés aux photographies.

**Le feuillage.** Silhouette blanche, opacité 12–35 %, toujours coupée par un bord du cadre, jamais centrée, jamais devant du texte. Sur fond nuit ou ciel.

**Les icônes.** Traits fins, géométrie simple, orange `#FD8851`. 120 px dans les cartes, 24 px dans les liens. Pas de mélange plein/ligne dans une même rangée.

**La photographie.** Lumière naturelle, cadrage large, rayon 20 px. Voile ciel à 35 % possible pour unifier des sources hétérogènes. Pas de filtre noir et blanc, pas de duotone.

**Le grain.** Une texture `feTurbulence` en data-URI (≈ 0 Ko), qui donne sa peau au dégradé et à la photographie. Il est détaillé au §9 : deux échelles, trois intensités, trois modes de fusion.

---

## 9. Grain

Le grain est la mémoire de la matière. Il empêche le dégradé de ressembler à un fond d'écran et la photographie d'être un aplat numérique. C'est **une seule texture SVG** (`feTurbulence`), répétée par le navigateur : 0 Ko d'image, aucun téléchargement supplémentaire.

### Tokens

| Token | Valeur | Rôle |
| --- | --- | --- |
| `--grain-image` | tuile 160 px · `baseFrequency .9` · 2 octaves | Grain fin, écran |
| `--grain-image-coarse` | tuile 260 px · `baseFrequency .55` · 3 octaves | Grain large, couvertures et tirages |
| `--grain-size` / `--grain-size-coarse` | 160 / 260 px | Échelle de répétition |
| `--grain-opacity` | 0.25 | Intensité standard |
| `--grain-blend` | `soft-light` | Fusion par défaut |
| `--z-grain` | −1 | Le grain reste derrière le contenu |

Le bruit de `feTurbulence` est naturellement coloré et plat. Le filtre le désature, pousse son contraste et force l'alpha à 1 : sans cela, en `soft-light`, il reste invisible sur les valeurs moyennes — ou produit des taches arc-en-ciel en fusion normale.

### Utilitaires

| Classe | Usage | Fusion | Opacité |
| --- | --- | --- | --- |
| `.grain` | Toute surface colorée : dégradé, nuit, ciel, papier | `soft-light` | 25 % |
| `.grain--soft` | Fonds clairs, grandes surfaces calmes | `soft-light` | 15 % |
| `.grain--medium` | Standard explicite | `soft-light` | 25 % |
| `.grain--strong` | Couvertures, visuels pleine page | `soft-light` | 45 % |
| `.grain--coarse` | Grain large, plus présent | `soft-light` | 25 % |
| `.grain--overlay` | Accentuer sur les valeurs moyennes | `overlay` | 25 % |
| `.grain--multiply` | Aplat clair, grain plus sombre | `multiply` | 25 % |
| `.grain--paper` | Grands aplats papier | `multiply` | 9 % |
| `.media--grain` | Photographie (`<img>`) | `soft-light` | 15 % |

```html
<div class="aura-bg grain">…</div>
<div class="cta-band grain grain--soft">…</div>
<figure class="media media--grain"><img src="…" alt="…"></figure>
```

Le grain n'est pas inclus dans `.aura-bg` : on l'associe explicitement. Une surface, une couche, un réglage.

Le grain et le voile bleu d'une photographie se cumulent : le voile occupe `::before`, le grain `::after`.

### Règles

1. **Une seule couche par surface.** Deux grains superposés produisent du bruit, pas de la matière.
2. **Jamais sur le texte.** `.grain` vit en `z-index: -1`, derrière le contenu. `.media--grain` ne s'emploie que sur un conteneur d'image.
3. **Toujours sur une surface opaque.** Sur un élément transparent, le grain se mélangerait au fond du parent.
4. **15 à 25 % en usage courant.** 45 % est réservé aux couvertures et aux grands formats.
5. **Il disparaît** à l'impression et sous `prefers-contrast: more`.
6. **Jamais animé.** Une texture fixe : pas de bruit qui bouge (coût GPU, confort visuel).

### Performance

Le data-URI pèse environ 630 octets (environ 300 octets gzip) et il est répété par le moteur de rendu. Il n'entre pas dans le budget réseau ; la seule dépense est un passage de composition. À réserver aux surfaces qui portent l'identité, pas à chaque carte.

---

## 10. Mouvement

| Token | Valeur |
| --- | --- |
| `--duration-fast` | 160 ms |
| `--duration-base` | 240 ms |
| `--duration-slow` | 360 ms |
| `--duration-reveal` | 550 ms · révélation du bouton |
| `--duration-focus` | 300 ms |
| `--ease-out` | `cubic-bezier(.22,.61,.36,1)` |
| `--ease-out-strong` | `cubic-bezier(.32,.72,0,1)` |
| `--lift` | −2 px |

- La révélation du bouton (`clip-path` + `translate`) dure 550 ms : c'est la seule animation au-delà de 360 ms. Elle est non bloquante et se produit après le survol.
- Seules propriétés animées : `background-color`, `color`, `border-color`, `transform`, `translate`, `clip-path`, `box-shadow`.
- Aucune parallaxe par défaut, aucune apparition au scroll, aucun carrousel automatique.
- `prefers-reduced-motion` neutralise toutes les transitions, mais conserve les changements d'état.
- Le mouvement sert la confirmation d'une action, pas la décoration.

---

## 11. Accessibilité et écoconception

Le budget fait partie du système :

| Contrainte | Valeur |
| --- | --- |
| Polices | 106 Ko, 4 fichiers, `font-display: swap` |
| Icônes | SVG inline, 0 police d'icônes |
| Images | AVIF/WebP, ≤ 200 Ko par visuel, `loading="lazy"` hors hero |
| Grain | 1 SVG inline (≈ 0,6 Ko), 0 requête, non animé |
| Page complète | ≤ 500 Ko |
| Animations | ≤ 550 ms (bouton), 360 ms ailleurs, désactivables |
| Contraste | AA minimum sur tout texte, AAA sur le corps |
| Corps | ≥ 17 px, mesure ≤ 66 ch |

Règles non négociables :
- Aucun texte porté par une image.
- Aucun texte blanc sur orange ou ciel.
- Tout média décoratif est `alt=""` et `aria-hidden`.
- Les états de focus sont visibles sur les trois fonds (papier, nuit, aura).
- La langue est déclarée (`lang="fr"`), les titres suivent une hiérarchie continue.

---

## 12. Implémentation

```
design-system/
├── tokens.css        # couleurs, type, espace, ombres, grain, mouvement
├── components.css    # composants prêts à l'emploi
├── preview.html      # planche de présentation (à ouvrir dans un navigateur)
├── fonts/            # Nohemi (2), Gambetta (2)
└── assets/           # logo, visuels, icônes orange, feuillage
```

Dans Astro :

```astro
---
import '../design-system/tokens.css';
import '../design-system/components.css';
---
```

- Les fichiers de police vont dans `public/fonts/` ou `src/assets/fonts/` ; ajuster les `url()` de `tokens.css` en conséquence.
- Les icônes existantes sont des PNG à fond transparent. À terme, les redessiner en SVG pour diviser leur poids par dix.
- Les tokens sont exposés en variables CSS : aucun `!important`, aucun sélecteur de page.
- Pour un thème sombre éventuel, seuls les rôles sémantiques (`--color-*`) changent ; les teintes de marque restent.

---

## 13. Ce qui change, concrètement

| Avant | Après |
| --- | --- |
| Corps en police système | Nohemi 400, 17 px |
| Aucune voix éditoriale | Gambetta pour les chapeaux, récits et citations |
| Blanc clinique | Papier chaud `#FBF8F4` |
| Bouton orange + texte blanc (2,4:1) | Bouton orange + encre (6,9:1) |
| Titre blanc sur bandeau ciel (2,4:1) | Encre sur ciel, ou blanc sur nuit |
| Paragraphes à 85 ch | 66 ch (52 ch en colonne) |
| H1 2,6 rem / H2 2 rem | Display 68 px / H1 44 px / H2 34 px |
| Rayons 4 / 6 / 20 px | 4 / 12 / 20 / 28 / pill |
| Gris `#666`, `#aaa`, `#eaeaea` | Une gamme de neutres chauds |
| Sections 5 rem / 6 rem / 60 px | Un `--section-y` fluide |
| Grain codé en dur (180 px, 50 %, une recette) | 2 échelles, 3 intensités, 2 fusions, 0 Ko |
| Boutons à fond qui change au survol | Point d'état qui ouvre le survol en 550 ms |
| `!important`, `.page-id-*`, styles inline | Tokens et composants |

---

## 14. Prochaines étapes

1. Valider la palette chaude, le duo Nohemi + Gambetta et les intensités de grain.
2. Maquetter la page d'accueil avec les composants (hero aura grainé, services, portrait, citation, bandeau).
3. Redessiner les trois icônes de service en SVG (poids et netteté).
4. Écrire les règles de contenu par page (accueil, accompagnements, portfolio, à propos, contact).
5. Mesurer : Lighthouse, poids réel, contrastes sur le site construit.
