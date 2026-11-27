import fs from 'node:fs';

const assets = JSON.parse(
  fs.readFileSync(new URL('./cache/storyblok-assets.json', import.meta.url), 'utf8')
);

let seq = 0;
const uid = () => `blk-${++seq}`;
const block = (component, fields) => ({ component, _uid: uid(), ...fields });
const asset = (key) => {
  const a = assets[key];
  if (!a) throw new Error(`Missing asset ${key}`);
  return {
    id: a.id,
    filename: a.filename,
    alt: a.alt || '',
    name: a.key,
    title: a.alt || a.key,
    fieldtype: 'asset',
    focus: null,
    copyright: null,
    is_external_url: false,
  };
};

const pressUrl =
  'https://www.people4impact.com/actualites/lecoconception-graphique-une-strategie-durable-pour-perenniser-le-message-de-lentreprise-et-son-identite-de-marque';

const pages = {};

/* ------------------------------------------------------------------ */
/* Accueil                                                            */
/* ------------------------------------------------------------------ */
pages.home = {
  name: 'Accueil',
  slug: 'home',
  seo_title: 'Accueil - Auraia Studio',
  seo_description:
    'Auraia Studio accompagne les marques engagées avec une direction artistique et une communication éco-conçue, cohérente et porteuse de sens.',
  og_image: asset('hero'),
  body: [
    block('hero', {
      variant: 'home',
      eyebrow: '',
      headline:
        'Créer pour accompagner des choix de communication visuelle plus responsables.',
      lead:
        'Auraia est un studio de direction artistique et de design graphique engagé dans une pratique plus consciente, lucide et humaine de la création.',
      image: asset('hero'),
      image_alt: '',
      availability: 'Prochaines disponibilités : décembre 2026',
      availability_note:
        'identité visuelle, design graphique, direction artistique',
      primary_label: 'Découvrir mes accompagnements',
      primary_url: '/accompagnements/',
      secondary_label: '',
      secondary_url: '',
      credit: '',
    }),
    block('text_section', {
      eyebrow: '',
      heading: 'À qui s’adressent mes accompagnements',
      body: `Mes services d’écoconception graphique s’adressent aux entreprises et projets engagés, qui souhaitent communiquer avec justesse et responsabilité.

J’accompagne notamment :

- des **porteurs de projets à impact positif** et initiatives solidaires,
- des **artisans, créateurs et boutiques indépendantes**,
- des **professionnels de la transmission et du bien-être** (formation, yoga, arts martiaux, danse, accompagnement, soins alternatifs),
- des **marques éthiques et écoresponsables**,
- des **associations et structures engagées**.

**Doublement diplômée en communication stratégique et en graphisme**, je croise stratégie, narration et design pour accompagner des projets engagés sur le fond comme sur la forme.`,
      tone: 'paper',
      align: 'left',
      cta_label: 'Découvrir mon travail',
      cta_url: '/portfolio/',
    }),
    block('services', {
      eyebrow: '',
      heading: 'Plusieurs façons de faire évoluer votre communication',
      intro: '',
      layout: 'cards',
      items: [
        block('service', {
          icon: asset('icon-branding'),
          title: 'Branding & direction artistique',
          text:
            'Créer ou faire évoluer une identité visuelle juste, cohérente et durable, qui fait sens autant pour votre marque que pour l’environnement.',
          details: '',
          link_label: 'En savoir plus',
          link_url: '/portfolio/#branding',
          link_label_2: '',
          link_url_2: '',
        }),
        block('service', {
          icon: asset('icon-print'),
          title: 'Écoconception de supports',
          text:
            'Concevoir des supports de communication plus sobres, pensés pour limiter leur impact en conservant exigence graphique et lisibilité.',
          details: '',
          link_label: 'En savoir plus',
          link_url: '/portfolio/#print',
          link_label_2: '',
          link_url_2: '',
        }),
        block('service', {
          icon: asset('icon-training'),
          title: 'Formations étudiants & pros',
          text:
            'Transmettre des clés concrètes pour intégrer l’écoconception graphique et la communication responsable dans les pratiques professionnelles.',
          details: '',
          link_label: 'Me contacter',
          link_url: '/contact/',
          link_label_2: '',
          link_url_2: '',
        }),
      ],
    }),
    block('split', {
      eyebrow: '',
      heading: 'Une approche lucide du design graphique',
      body: `**Créer, c’est toujours impacter.**

Pour moi, l’écoconception graphique n’est ni un dogme ni une promesse de perfection, mais une éthique du réel.

J’accompagne marques et organisations dans une recherche d’équilibre : entre contraintes et esthétisme, convictions et doutes, contrôle et lâcher-prise. Un design vivant, imparfait, évolutif, qui cherche l’harmonie **malgré** les contradictions !`,
      image: asset('portrait-home'),
      image_alt: 'Aurore Mortier, portrait en extérieur',
      credit: 'Photo : Aurélie Stella Photographie',
      image_side: 'left',
      image_size: 'portrait',
      tone: 'paper',
      cta_label: 'Voir mes engagements',
      cta_url: '/a-propos/',
    }),
    block('press', {
      tag: 'Chronique · People4Impact',
      title:
        'L’écoconception graphique : une stratégie durable pour pérenniser le message et l’identité de marque',
      excerpt:
        'Comment réduire l’empreinte écologique des créations visuelles tout en renforçant la crédibilité de marque — une approche systémique au cœur de la communication responsable.',
      url: pressUrl,
      logo: asset('press-logo'),
      logo_alt: 'People4Impact',
      cta_label: 'Lire',
    }),
    block('split', {
      eyebrow: '',
      heading: 'Entre création, transmission et régénération',
      body: `Auraia est née de la rencontre entre l’humain et le vivant.

De mon prénom Aurore, associé à Gaïa (la Terre), est née une pratique du design qui assume ses paradoxes et s’ancre dans une réalité complexe.

L’écoconception graphique y est un prolongement naturel : une manière de créer en conscience, de questionner les usages et d’ouvrir des chemins vers des pratiques plus responsables, sans jamais perdre l’exigence créative.`,
      image: asset('decor-fleur'),
      image_alt: '',
      credit: '',
      image_side: 'right',
      image_size: 'decor',
      tone: 'ciel',
      cta_label: '',
      cta_url: '',
    }),
    block('testimonials', {
      heading: 'Ils me font confiance',
      items: [
        block('testimonial', {
          quote:
            'Aurore sait écouter, comprendre les besoins et proposer des solutions visuelles à la fois créatives et pertinentes. Sa maîtrise des enjeux d’éco-conception apporte une vraie valeur ajoutée, avec une approche innovante et responsable du design. Disponible, réactive et force de proposition, elle facilite grandement le travail en équipe et garantit des livrables de qualité.',
          name: 'Antoine Maugeais',
          role: 'Directeur communication et développement groupe IFC',
          logo: asset('logo-ifc'),
          logo_alt: 'IFC',
        }),
        block('testimonial', {
          quote:
            'Graphiste inspirée et intuitive, Aurore sait comprendre et être à l’écoute de ses clients. Résultat : une identité visuelle et une com’ sur mesure. J’apprécie son sérieux, sa capacité d’adaptation et ses qualités relationnelles. Merci Aurore ! On continue ensemble !',
          name: 'Florence Paoli Laurent',
          role: 'Fondatrice, Maison des arts et du Tao',
          logo: asset('logo-maison-tao'),
          logo_alt: 'Maison des arts et du Tao',
        }),
        block('testimonial', {
          quote:
            'Collaborer avec Aurore c’est un véritable plaisir. Sa créativité et ses qualités de design graphique sont remarquables, mais c’est aussi son efficacité, sa réactivité et son organisation sans faille qui font d’elle une collaboratrice très précieuse. Merci Aurore ! Hâte de travailler avec toi encore et encore !',
          name: 'Elsa Tanoukhi',
          role: 'Responsable pôle œnotourisme, AOC Châteauneuf-du-Pape',
          logo: asset('logo-chateauneuf'),
          logo_alt: 'AOC Châteauneuf-du-Pape',
        }),
      ],
    }),
    block('cta', {
      eyebrow: 'Prochaines disponibilités · décembre 2026',
      heading: 'Envie de faire évoluer votre communication autrement ?',
      body:
        'Un projet, une réflexion, une envie de transformation : je vous accompagne pour faire émerger des choix de communication plus responsables et alignés !',
      primary_label: 'Me contacter',
      primary_url: '/contact/',
      secondary_label: 'Découvrir le portfolio',
      secondary_url: '/portfolio/',
      tone: 'nuit',
      decor: asset('decor-vegetal'),
    }),
  ],
};

/* ------------------------------------------------------------------ */
/* Accompagnements                                                    */
/* ------------------------------------------------------------------ */
pages.accompagnements = {
  name: 'Accompagnements',
  slug: 'accompagnements',
  seo_title: 'Accompagnements - Auraia Studio',
  seo_description:
    'Identité visuelle, écoconception print, formation, web, stratégie de communication et sur-mesure : les accompagnements du studio Auraia.',
  og_image: asset('portrait-accompagnements'),
  body: [
    block('hero', {
      variant: 'page',
      eyebrow: '',
      headline: 'Mes accompagnements',
      lead: `J’accompagne les projets engagés dans la construction d’une communication cohérente, durable et porteuse de sens, de l’identité visuelle à la stratégie globale.

Une approche holistique et sur mesure, de l’écoute à la création, jusqu’à la transmission et l’autonomie.`,
      image: null,
      image_alt: '',
      availability: '',
      availability_note: '',
      primary_label: '',
      primary_url: '',
      secondary_label: '',
      secondary_url: '',
      credit: '',
    }),
    block('services', {
      eyebrow: '',
      heading: '',
      intro: '',
      layout: 'list',
      items: [
        block('service', {
          icon: null,
          title: 'Identité visuelle & direction artistique',
          text:
            'Création ou refonte d’identités visuelles durables, pensées pour traduire le sens d’un projet et accompagner son évolution dans le temps.',
          details: `Un aperçu des livrables :

- Logo et déclinaison de logo
- Illustrations – éléments graphiques
- Références colorimétriques
- Typographies personnalisées
- Charte graphique`,
          link_label: 'Me contacter',
          link_url: '/contact/',
          link_label_2: 'Voir quelques réalisations',
          link_url_2: '/portfolio/',
        }),
        block('service', {
          icon: null,
          title: 'Ecoconception print',
          text:
            'Conception de supports *à-imprimer* responsables, choix des formats, des matériaux et analyse du cycle de vie pour limiter l’impact environnemental.',
          details: `Quelques exemples :

- Carte de visite, plaquette, menus
- Packaging produit (alimentaire, cosmétique, hygiène, maison etc)
- Affiche, flyer, dépliant, livret
- PLV et grand format, stand
- Catalogue, guide, magazine, programme culturel, rapport d’activités, DPEF etc.
- Jeux de société, jeux de cartes (oracles, tarots)`,
          link_label: 'En savoir plus',
          link_url: '/contact/',
          link_label_2: '',
          link_url_2: '',
        }),
        block('service', {
          icon: null,
          title: 'Formation : étudiants et professionnels',
          text:
            'Formations et ateliers pour transmettre technique, connaissances et bonnes pratiques.',
          details: `Ce que j’enseigne :

- Publication Assistée par Ordinateur (PAO) au moyen des logiciels Adobe (Photoshop, Indesign, Illustrator)
- Techniques d’écoconception graphique, appliquées à la création print
- Communication durable et responsable
- Direction Artistique et management créatif`,
          link_label: 'Me contacter',
          link_url: '/contact/',
          link_label_2: '',
          link_url_2: '',
        }),
        block('service', {
          icon: null,
          title: 'Web et communication digitale',
          text:
            'Accompagnement sur des dispositifs digitaux sobres et cohérents, du site vitrine à la structuration de contenus, dans une logique de simplicité et d’efficacité.',
          details: `Parmi ce que je propose :

- Visuels réseaux sociaux (post, story, banner)
- Création de site vitrine WordPress (écoconception en option)
- Programmation Meta / SMA / display
- Photographie (portrait, ambiance, packshot)
- Communiqué, Dossier de presse`,
          link_label: 'Discutons-en',
          link_url: '/contact/',
          link_label_2: '',
          link_url_2: '',
        }),
        block('service', {
          icon: null,
          title: 'Stratégie de communication',
          text:
            'Aide au positionnement, à la clarification des messages et à la cohérence des prises de parole, pour une communication alignée et lisible.',
          details: `De quelle manière je vous accompagne :

- Audit, analyse de l’existant
- Etude de la concurrence
- Définition de votre positionnement
- Plan de communication et calendrier éditorial
- Conseils : ton & éléments de langage, direction stratégique et créative`,
          link_label: 'Me contacter',
          link_url: '/contact/',
          link_label_2: '',
          link_url_2: '',
        }),
        block('service', {
          icon: null,
          title: 'Sur-mesure',
          text:
            'Chaque projet est différent.\n\nLes accompagnements sont construits en fonction de vos besoins et de vos contraintes, sans formules figées. Pour une demande sur-mesure, n’hésitez pas à me contacter !',
          details: '',
          link_label: 'Echanger à propos de votre projet',
          link_url: '/contact/',
          link_label_2: '',
          link_url_2: '',
        }),
      ],
    }),
    block('split', {
      eyebrow: '',
      heading: 'Pour qui ?',
      body:
        'Entrepreneurs engagés, marques éthiques, structures en transition, associations, organismes de formation… et toute entreprise souhaitant mieux communiquer !',
      image: asset('portrait-accompagnements'),
      image_alt: 'Aurore Mortier, portrait',
      credit: 'Photo : Aurélie Stella Photographie',
      image_side: 'left',
      image_size: 'portrait',
      tone: 'paper',
      cta_label: '',
      cta_url: '',
    }),
    block('cta', {
      eyebrow: 'Prochaines disponibilités · décembre 2026',
      heading: 'Envie de faire évoluer votre communication autrement ?',
      body:
        'Un projet, une réflexion, une envie de transformation : je vous accompagne pour faire émerger des choix de communication plus responsables et alignés !',
      primary_label: 'Me contacter',
      primary_url: '/contact/',
      secondary_label: 'Découvrir le portfolio',
      secondary_url: '/portfolio/',
      tone: 'nuit',
      decor: asset('decor-vegetal'),
    }),
  ],
};

/* ------------------------------------------------------------------ */
/* Portfolio                                                          */
/* ------------------------------------------------------------------ */
const projectMat = block('project', {
  name: 'Maison des arts et du Tao',
  intro:
    'Refonte de l’identité visuelle de la **[Maison des Arts & du Tao](https://www.resonance-arts-tao.com/)**, éco-lieu dédié aux pratiques corporelles, énergétiques et spirituelles, à Avignon Montfavet.',
  url: '',
  url_label: '',
  images: [asset('project-mat-1'), asset('project-mat-2'), asset('project-mat-3')],
  axis:
    'Une identité inspirée du taoïsme, entre mouvement et ancrage, pensée comme un lieu-refuge propice à l’harmonie, à la transmission et au rassemblement.',
  intentions:
    'Symbolique du Tao comme source originelle, notions de régénération, de guérison et de centrage. Références aux temples taoïstes, aux sinogrammes et à la structure de l’hexagramme.',
  intentions_label: '',
  choices:
    'Palette issue des couleurs traditionnelles (rouge, noir), complétée par des teintes éco-encrées (grès, jaune). Une identité sobre et sensible, à la croisée de la tradition et d’une approche contemporaine, respectueuse des valeurs du lieu.',
  choices_label: '',
  body: '',
});

const projectEndevenir = block('project', {
  name: 'En Devenir',
  intro: 'Création d’identité visuelle pour l’entreprise de Cécile, « En Devenir ».',
  url: '',
  url_label: '',
  images: [
    asset('project-endevenir-1'),
    asset('project-endevenir-2'),
    asset('project-endevenir-3'),
  ],
  axis:
    'Une identité centrée sur le vivant, la croissance et la transformation, plaçant l’humain au cœur des dynamiques de transition socio-écologique.',
  intentions:
    'Traduire une approche profondément humaine, inclusive et tournée vers l’action, le lien et l’intelligence collective. Évoquer la fertilité, le mouvement et les processus de transformation, dans une dynamique positive et ouverte.',
  intentions_label: '',
  choices:
    'Création d’un logo icône minimaliste et conceptuel. Choix d’une typographie inclusive et accessible : Atkinson Hyperlegible, permettant une lecture universelle.',
  choices_label: '',
  body: '',
});

const projectLola = block('project', {
  name: 'Lola Sigogneau',
  intro: 'Création d’identité visuelle complète pour l’entreprise de Lola.',
  url: '',
  url_label: '',
  images: [
    asset('project-lola-1'),
    asset('project-lola-2'),
    asset('project-lola-3'),
  ],
  axis:
    'Une identité douce et chaleureuse, pensée pour accompagner les parcours d’équilibre émotionnel, de centrage et d’épanouissement personnel.',
  intentions:
    'Traduire une approche humaine et bienveillante, tournée vers l’accompagnement, la résilience et l’harmonie intérieure. Mettre en lumière la capacité à s’épanouir et à trouver son équilibre, même dans des contextes professionnels et personnels exigeants.',
  intentions_label: '',
  choices:
    'Création d’un logo icône construit à partir des lettres L et S de Lola Sigogneau, entrelacées pour former un personnage méditatif assis en lotus. Une identité visuelle aux formes douces et organiques, soutenue par une palette chaleureuse et des typographies lisibles, favorisant la sensation de calme et de confiance. Déclinaison du logo en plusieurs versions (principal, horizontal, submark) et création d’illustrations personnalisées, organisées par thématiques : bien-être, fleurs de Bach, huiles essentielles, intelligence émotionnelle, organisation et soft skills.',
  choices_label: '',
  body: '',
});

const projectPopup = block('project', {
  name: 'Châteauneuf-du-Pape / Pop Up',
  intro:
    'Communication visuelle événementielle pour l’événement professionnel « Pop Up » à destination des vignerons de l’AOC Châteauneuf-du-Pape. Déclinaison multi-supports, print et digital.',
  url: '',
  url_label: '',
  images: [
    asset('project-popup-1'),
    asset('project-popup-2'),
    asset('project-popup-3'),
  ],
  axis:
    'Un univers géométrique, coloré et iconographique, volontairement simple et accessible.',
  intentions:
    'Utilisation de la palette existante (6 couleurs), enrichie d’un jaune chaleureux dédié à l’événement. Ton festif, dynamique et convivial, pensé pour rajeunir l’image de l’AOC tout en respectant son héritage.',
  intentions_label: 'Contraintes & intentions',
  choices:
    'Logo typographique, intégrant le numéro d’édition et conçu pour être décliné dans le temps. Iconographie moderne et personnalisée à l’univers de l’AOC. Un équilibre entre modernité et tradition, pour une communication plus vivante, contemporaine et tournée vers le partage.',
  choices_label: '',
  body: '',
});

const projectWegocar = block('project', {
  name: 'WeGoCar',
  intro:
    'Création d’identité visuelle pour l’entreprise de Mehdi et Ismail, « WeGoCar ».',
  url: '',
  url_label: '',
  images: [
    asset('project-wegocar-1'),
    asset('project-wegocar-2'),
    asset('project-wegocar-3'),
  ],
  axis:
    'Une identité symbolique et minimaliste, pensée pour incarner la rencontre, la sécurité et la mobilité partagée.',
  intentions:
    'Traduire les valeurs fondatrices de WeGoCar : solidarité, économie de partage et engagement environnemental, au service d’un covoiturage plus humain et responsable sur le territoire nord-africain.',
  intentions_label: '',
  choices:
    'Un logo construit à partir de la lettre W de WeGoCar, intégrant plusieurs niveaux de lecture : la rencontre à travers l’icône de localisation, la sécurité évoquée par la forme du bouclier issue de l’intersection des branches, et la notion de routes et de circulation suggérée par la rondeur du signe. L’ensemble forme une identité claire, lisible et durable, en cohérence avec la mission de la marque.',
  choices_label: '',
  body: '',
});

pages.portfolio = {
  name: 'Portfolio',
  slug: 'portfolio',
  seo_title: 'Portfolio - Auraia Studio',
  seo_description:
    'Portfolio d’Auraia Studio : identités visuelles, supports print éco-conçus, sites WordPress et packagings.',
  og_image: asset('project-mat-1'),
  body: [
    block('hero', {
      variant: 'page',
      eyebrow: '',
      headline: 'Les projets réalisés',
      lead: `Des projets pensés avec exigence, sens et responsabilité. Ici, le design est un outil de réflexion, au service de communications durables et alignées.

Découvrez (une partie) des projets [identité visuelle](/portfolio/#branding), [print & écoconception](/portfolio/#print), [web](/portfolio/#web) et [packaging](/portfolio/#packaging) !`,
      image: null,
      image_alt: '',
      availability: '',
      availability_note: '',
      primary_label: '',
      primary_url: '',
      secondary_label: '',
      secondary_url: '',
      credit: '',
    }),
    block('portfolio', {
      intro: '',
      categories: [
        block('portfolio_category', {
          title: 'Identité visuelle et direction artistique',
          anchor: 'branding',
          icon: asset('icon-branding'),
          intro: '',
          projects: [
            projectMat,
            projectEndevenir,
            projectLola,
            projectPopup,
            projectWegocar,
          ],
        }),
        block('portfolio_category', {
          title: 'Création print – écoconception',
          anchor: 'print',
          icon: asset('icon-print'),
          intro: '',
          projects: [
            block('project', {
              name: 'Pazapa',
              intro:
                'Création d’un dépliant éco-conçu présentant les offres.',
              url: '',
              url_label: '',
              images: [asset('project-pazapa-print')],
              axis: '',
              intentions: '',
              intentions_label: '',
              choices: '',
              choices_label: '',
              body:
                'Eco-encrage, travail typographique et choix de polices moins gourmandes en encre afin de réduire l’impact environnemental au recyclage.\n\nEn réduisant la couverture d’encre (*document encré à 23,3 % – APFill*), le taux d’encrage des couleurs ainsi qu’en choisissant un papier 100 % recyclé pour l’impression, nous permettons une économie moyenne de 79 % d’eau, 73 % d’énergie et réduisons de 42 % notre émission de CO2* par rapport à un dépliant classique (*source : calculateur de durabilité Steinbeis papier*).',
            }),
            block('project', {
              name: 'Maison des arts et du Tao',
              intro:
                'Création d’un dépliant éco-conçu présentant les cours et stages.',
              url: '',
              url_label: '',
              images: [asset('project-mat-print')],
              axis: '',
              intentions: '',
              intentions_label: '',
              choices: '',
              choices_label: '',
              body:
                'Choix de couleurs éco-encrées, réduction du taux d’encrage du document, utilisation de la typographie définie dans l’identité visuelle, fine et permettant une économie d’encre à l’impression.\n\nUtilisation raisonnée des photographies afin de limiter le taux d’encrage du document.',
            }),
          ],
        }),
        block('portfolio_category', {
          title: 'Web – sites WordPress',
          anchor: 'web',
          icon: asset('icon-web'),
          intro: '',
          projects: [
            block('project', {
              name: 'Graine Decolow',
              intro: 'Création d’un site vitrine WordPress.',
              url: 'https://grainedecolow.fr/',
              url_label: 'Voir le site',
              images: [asset('project-graine')],
              axis: '',
              intentions: '',
              intentions_label: '',
              choices: '',
              choices_label: '',
              body:
                'Refonte intégrale du site de Céline, **Graine Decolow**. L’entreprise accompagne une cible de particuliers vers la **transition écologique** et entend lever les freins induits par des questionnements et un manque de connaissance du domaine **écologie**.\n\nRévision de l’arborescence du site, bascule de thème, restructuration globale du contenu du site. Paramétrage et sécurisation du site. Version responsive mobile.\n\nFormation à l’outil Elementor pour une autonomie dans la gestion back office.',
            }),
            block('project', {
              name: 'Pazapa',
              intro: 'Refonte du site vitrine WordPress.',
              url: 'https://pazapa-formation.fr/',
              url_label: 'Voir le site',
              images: [asset('project-pazapa-web')],
              axis: '',
              intentions: '',
              intentions_label: '',
              choices: '',
              choices_label: '',
              body:
                'Refonte intégrale du site de Marjorie, **Pazapa**. Pazapa est un organisme au service des entreprises qui souhaitent initier le changement en proposant des formations, du coaching et de la facilitation pour une **transition écologique et humaine**.\n\nRévision de l’arborescence du site, restructuration globale et réécriture du contenu du site. Création d’icônes personnalisées en lien avec l’identité visuelle existante. Paramétrage et sécurisation du site. Ajustement en version responsive pour mobile.',
            }),
          ],
        }),
        block('portfolio_category', {
          title: 'Packaging',
          anchor: 'packaging',
          icon: asset('icon-strategy'),
          intro: '',
          projects: [
            block('project', {
              name: 'Haute Couture',
              intro:
                'Projet sous-traité par l’agence « Com’ sur des roulettes ».',
              url: 'https://hautecouturecolors.com/fr/',
              url_label: 'Découvrir la marque',
              images: [
                asset('project-haute-couture-1'),
                asset('project-haute-couture-2'),
              ],
              axis: '',
              intentions: '',
              intentions_label: '',
              choices: '',
              choices_label: '',
              body:
                'Direction artistique, création de master designs, création de la charte graphique de la marque **[Haute Couture](https://hautecouturecolors.com/fr/)**, création de packagings produits et gammes, création d’icônes personnalisées.\n\n- Packaging lessive en feuilles\n- Étiquette super-imperméabilisant\n- Étiquette gel colle\n- Packaging lingettes anti-décoloration',
            }),
            block('project', {
              name: 'Sahwari – Joodini édition',
              intro:
                'Graphisme et assemblage de la boîte et des éléments du punchboard du jeu Sahwari.',
              url: 'https://www.joodini.com/',
              url_label: 'Joodini éditions',
              images: [
                asset('project-sahwari-1'),
                asset('project-sahwari-2'),
                asset('project-sahwari-3'),
              ],
              axis: '',
              intentions: '',
              intentions_label: '',
              choices: '',
              choices_label: '',
              body:
                'Direction créative, création d’icônes pour le jeu, mise en page des fiches personnages, des cartes formant le plateau et des cartes à jouer.\n\nSahwari est un jeu d’Arnaud Chabloz, dont les illustrations ont été réalisées par Miguel Coimbra et l’édition par **[Joodini éditions](https://www.joodini.com/)**.',
            }),
          ],
        }),
      ],
    }),
    block('cta', {
      eyebrow: 'Prochaines disponibilités · décembre 2026',
      heading: 'Envie de faire évoluer votre communication autrement ?',
      body:
        'Un projet, une réflexion, une envie de transformation : je vous accompagne pour faire émerger des choix de communication plus responsables et alignés !',
      primary_label: 'Me contacter',
      primary_url: '/contact/',
      secondary_label: 'Découvrir les accompagnements',
      secondary_url: '/accompagnements/',
      tone: 'nuit',
      decor: asset('decor-vegetal'),
    }),
  ],
};

/* ------------------------------------------------------------------ */
/* À propos                                                           */
/* ------------------------------------------------------------------ */
pages['a-propos'] = {
  name: 'À propos',
  slug: 'a-propos',
  seo_title: 'À propos - Auraia Studio',
  seo_description:
    'Aurore Mortier, directrice artistique et designer graphique spécialisée en identité visuelle et écoconception graphique. Découvrez le studio Auraia et ses engagements.',
  og_image: asset('portrait-apropos'),
  body: [
    block('hero', {
      variant: 'page',
      eyebrow: '',
      headline: 'A propos',
      lead: '',
      image: null,
      image_alt: '',
      availability: '',
      availability_note: '',
      primary_label: '',
      primary_url: '',
      secondary_label: '',
      secondary_url: '',
      credit: '',
    }),
    block('split', {
      eyebrow: '',
      heading: 'Derrière le studio',
      body: `Je suis **Aurore**, directrice artistique et designer graphique, spécialisée dans la création d’identités visuelles et l’écoconception graphique.

J’accompagne les entrepreneurs engagés, les marques éthiques et les organisations inscrites dans une démarche RSE, dans la construction de leur univers visuel et de leur stratégie de communication. Donner du **sens** à ce que je crée fait pleinement partie de mon métier.

Après quelques années passées dans l’univers de la communication et de la promotion touristique, je me spécialise en design graphique en 2017. En octobre 2021, après dix ans de salariat, je crée le **studio Auraia** pour proposer une approche plus alignée avec mes valeurs.

**La nature est ma première source d’inspiration.** C’est aussi elle qui m’a naturellement guidée vers l’écoconception graphique. Limiter l’impact des créations, analyser le cycle de vie des supports imprimés, adopter une démarche systémique et transmettre de bonnes pratiques : voilà ce qui structure aujourd’hui mon travail.

Avec le studio Auraia, je contribue, à mon échelle, à faire évoluer les pratiques du graphisme et de la communication vers plus de lucidité, de responsabilité et d’humanité. Et sinon, j’adore le chocolat !`,
      image: asset('portrait-apropos'),
      image_alt: 'Aurore Mortier, portrait',
      credit: 'Photo © Aurélie Stella photographe',
      image_side: 'right',
      image_size: 'portrait',
      tone: 'paper',
      cta_label: 'Découvrir les services du studio',
      cta_url: '/accompagnements/',
    }),
    block('text_section', {
      eyebrow: '',
      heading: 'Pourquoi « Auraia » ?',
      body: `Auraia est à la fois une référence à mon prénom et à **l’aura**, cette énergie subtile qui nous entoure, mais aussi à **Gaïa**, la Terre Mère.

Entre inspiration sensible et action concrète, le studio se situe à cet endroit d’équilibre : là où la réflexion, l’analyse et l’écoconception graphique permettent de limiter l’impact des créations sur l’environnement.

**Aura + Gaïa = Auraia.**`,
      tone: 'paper',
      align: 'left',
      cta_label: '',
      cta_url: '',
    }),
    block('text_section', {
      eyebrow: '',
      heading: 'Mes engagements',
      body: `Mon approche du design graphique repose sur des choix conscients, concrets et assumés. L’écoconception est pour moi un cadre de travail qui guide chacune de mes décisions, une démarche de progrès.

Je m’engage à :

- **Concevoir des identités et des supports durables**, pensés pour durer dans le temps plutôt que suivre des tendances éphémères.
- **Limiter l’impact environnemental des créations**, en analysant le cycle de vie des supports, les usages et les contraintes de production.
- **Privilégier la sobriété graphique**, la clarté des messages et l’essentiel, au service du sens et de la lisibilité.
- **Accompagner mes clients avec transparence**, en expliquant les choix, les compromis et les alternatives possibles.
- **Me former en continu à l’écoconception graphique**, afin d’ancrer cette démarche dans une pratique professionnelle rigoureuse.
- **Transmettre les bonnes pratiques**, pour aider marques et entrepreneurs à faire évoluer leur communication de manière plus responsable !`,
      tone: 'paper',
      align: 'left',
      cta_label: '',
      cta_url: '',
    }),
    block('engagements', {
      eyebrow: '',
      heading: '',
      intro: '',
      items: [
        block('engagement', {
          title: 'Banque responsable',
          body:
            'J’ai choisi la banque [Green-Got](https://green-got.com/) pour mon compte professionnel. Une banque en ligne certifiée B-Corp, qui finance des projets éthiques et responsables !',
        }),
        block('engagement', {
          title: 'Hébergement statique',
          body:
            'Le site est hébergé sur Vercel, en statique : pas de base de données ni de serveur applicatif, pour limiter les ressources nécessaires.',
        }),
        block('engagement', {
          title: 'Site web éco-conçu',
          body:
            'Ce site web a été éco-conçu : peu d’animations, images optimisées en AVIF et WebP à plusieurs résolutions, code CSS épuré.',
        }),
        block('engagement', {
          title: 'Partenaires & clients engagés',
          body:
            'Je m’engage à travailler avec des partenaires et des clients dont les valeurs et les pratiques traduisent une approche responsable et durable.',
        }),
        block('engagement', {
          title: 'Formation continue',
          body:
            'Je suis formée à l’écoconception graphique (par [Lucile Quero](https://create-for-good.com/)) et je poursuis l’apprentissage en restant en veille dans le domaine du design responsable.',
        }),
      ],
      outro:
        'Avec le studio Auraia, je contribue à mon échelle à une communication plus humaine et plus respectueuse du vivant.',
    }),
    block('cta', {
      eyebrow: 'Prochaines disponibilités · décembre 2026',
      heading: 'Envie de faire évoluer votre communication autrement ?',
      body:
        'Un projet, une réflexion, une envie de transformation : je vous accompagne pour faire émerger des choix de communication plus responsables et alignés !',
      primary_label: 'Me contacter',
      primary_url: '/contact/',
      secondary_label: 'Découvrir le portfolio',
      secondary_url: '/portfolio/',
      tone: 'nuit',
      decor: asset('decor-vegetal'),
    }),
  ],
};

/* ------------------------------------------------------------------ */
/* Contact                                                            */
/* ------------------------------------------------------------------ */
pages.contact = {
  name: 'Contact',
  slug: 'contact',
  seo_title: 'Contact - Auraia Studio',
  seo_description:
    'Discutons de votre projet : identité visuelle, design graphique et communication responsable. Réponse sous 48 h, sans engagement.',
  og_image: asset('portrait-contact'),
  body: [
    block('hero', {
      variant: 'page',
      eyebrow: '',
      headline: 'Contact',
      lead: '',
      image: asset('portrait-contact'),
      image_alt: 'Aurore Mortier, portrait',
      availability: 'Prochaines disponibilités : décembre 2026',
      availability_note:
        'identité visuelle, design graphique, direction artistique',
      primary_label: '',
      primary_url: '',
      secondary_label: '',
      secondary_url: '',
      credit: 'Photo © Aurélie Stella photographe',
    }),
    block('text_section', {
      eyebrow: '',
      heading: 'Travaillons ensemble',
      body: `Chaque collaboration commence par une **discussion**.

Un temps pour comprendre votre projet, votre contexte, vos enjeux et vérifier que nos valeurs et nos façons de travailler sont alignées.

Je travaille avec des **entreprises engagées, des marques éthiques et des porteurs de projets à impact**, qui souhaitent une communication juste, cohérente et durable.

**Si notre échange confirme qu’on peut avancer ensemble**, je vous propose un accompagnement pensé sur mesure : pas de solution toute faite, mais une réflexion construite avec vous, à votre rythme et selon vos moyens.

**N’hésitez pas à me contacter**, même si votre projet n’est encore qu’une idée en construction ! Je réponds sous 48h, et ce premier échange ne vous engage à rien.`,
      tone: 'paper',
      align: 'left',
      cta_label: '',
      cta_url: '',
    }),
    block('text_section', {
      eyebrow: '',
      heading: 'Avant de m’écrire',
      body: `Pour que nos échanges soient utiles et efficaces, je vous invite à me préciser dans le formulaire de contact :

- la nature de votre projet
- votre activité et le contexte
- votre calendrier (même approximatif)
- vos attentes principales

Je reviens vers vous **personnellement**, après lecture attentive de votre message.

Vous préférez un contact téléphonique ? Contactez-moi au **06 15 18 17 36** !`,
      tone: 'paper',
      align: 'left',
      cta_label: '',
      cta_url: '',
    }),
    block('contact_form', {
      name_label: 'Votre nom',
      email_label: 'Votre e-mail',
      subject_label: 'Objet',
      message_label: 'Votre message',
      submit_label: 'Envoyer le message',
      hint: 'Réponse sous 48 h, sans engagement.',
      recipient: 'contact@auraiastudio.fr',
      note: '',
    }),
  ],
};

export default pages;
