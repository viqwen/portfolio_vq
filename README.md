# Portfolio — Vincent Quintin

Portfolio bilingue (français / anglais) généré avec [Eleventy](https://www.11ty.dev/). Le site
publié est du HTML et du CSS statiques, avec un peu de JavaScript natif : aucun framework, aucune
police externe, aucun service tiers.

## Démarrer

Prérequis : Node.js 20 ou plus récent.

```sh
npm install
npm start
```

`npm start` lance un serveur local avec rechargement automatique (adresse affichée dans le
terminal, généralement http://localhost:8080/).

| Commande         | Rôle                                                                             |
| ---------------- | -------------------------------------------------------------------------------- |
| `npm start`      | Serveur de développement                                                         |
| `npm run build`  | Génère le site dans `_site/`                                                     |
| `npm run format` | Formate le code avec Prettier                                                    |
| `npm run check`  | Vérifie le formatage, le CSS (Stylelint), génère le site et valide le HTML final |

Lancer `npm run check` avant chaque commit. Le même contrôle s’exécute sur GitHub à chaque push.

## Organisation

```text
src/
  _data/
    site.js              Nom, adresses du site et e-mail, liens LinkedIn/GitHub, affichage des CV
    i18n.js              Libellés d’interface FR/EN (menu, pied de page, boutons…)
    projects.js          Les projets principaux, en FR et EN
    eleventyComputed.js  Chemins relatifs, page courante, projet affiché
  _includes/
    layouts/base.njk     <head>, en-tête, pied de page : écrits une seule fois
    layouts/project.njk  En-tête commun des pages projet
    partials/            Liste des projets, bloc de contact
  fr/, en/               Une page par fichier ; projects/ contient les analyses
  index.html             Page d’entrée (langue mémorisée, sinon celle du navigateur)
assets/
  css/style.css          Styles (couleurs et tailles dans :root)
  js/main.js             Menu mobile, mémorisation de la langue
  js/entry.js            Choix de la langue sur la page d’entrée
  fonts/                 Fraunces et Hanken Grotesk (licence SIL OFL)
  images/, projects/
```

Les adresses publiées restent `fr/about.html`, `fr/projects/dominion.html`, etc. Tous les liens
sont relatifs : le site fonctionne dans un sous-dossier GitHub Pages. Seul l’aperçu du lien utilise
l’adresse complète du site.

## Modifier les contenus

- **Texte d’une page** : `src/fr/<page>.html` **et** `src/en/<page>.html`.
- **Un projet** (titre, type, résumé, technologies, informations, liens) : `src/_data/projects.js`.
  L’accueil, la page Réalisations et l’en-tête de la page projet se mettent à jour ensemble.
- **Menu, pied de page, libellés** : `src/_data/i18n.js`.
- **Liens LinkedIn / GitHub** : `src/_data/site.js`.

Projets principaux, dans l’ordre d’affichage :

1. `musee-temporel` : Nuit de l’Info 2026, musée virtuel réalisé par une équipe de huit en moins de 20 h. La page remonte ensuite à la Code Game Jam de janvier 2026 et à la Nuit de l’Info 2025 (troisième place sur 110 équipes au défi de 42 Lyon).
2. `dominion` : jeu de cartes en Java, projet en binôme à partir d’un squelette fourni.
3. `alumni-scrum` : SAÉ alumni créée à partir de zéro, PHP, MVC, Docker et Scrum ; projet en cours.
4. `controverse-ia` : SAÉ 1.06, recherche documentaire puis site en HTML/CSS.

Deux champs facultatifs, à remplir avec une adresse complète, ajoutent des liens en tête de la page
projet : `repo` (code source public) et `demo` (site en ligne). Le site du Musée Temporel et celui de
la Nuit de l’Info 2025 sont hébergés par des coéquipiers : vérifier de temps en temps qu’ils répondent,
et retirer le lien sinon (`demo` pour le musée, la page elle-même pour 2025).

Blackjack figure dans « Autre projet » sur la page Réalisations. Le BIP à Tallinn est dans le parcours.

Les pages ne contiennent aucun emplacement vide. Il reste à documenter, quand la matière existe : les
difficultés réellement résolues sur les autres projets.

### Composer une page projet

L’en-tête et le lien vers le projet suivant viennent du gabarit. Le reste est propre à chaque page, avec sa
mise en page dans `style.css`. Deux réglages en tête de fichier changent l’ouverture :

- `top` : `full` (grande image au-dessus du titre), `side` (image à côté du titre) ou `center` (titre centré).
- `cover` : l’image d’ouverture (`src`, `width`, `height`, `alt`, `caption`), pour `full` et `side`.

La teinte du fond se règle avec `--tint`, au début de `style.css`, pour chaque `data-project`.

Pour ajouter une image, la déposer dans `assets/projects/<projet>/`, en WebP de 1344 px de large au
maximum, puis ajouter une `figure` dans les deux langues :

```html
<figure class="project-evidence">
  <img
    src="../../assets/projects/alumni-scrum/formulaire.webp"
    alt="Section Formation du formulaire de candidature"
    width="1070"
    height="545"
    loading="lazy"
  />
  <figcaption>Expliquer ce que l’image montre et la contribution personnelle.</figcaption>
</figure>
```

Adapter l’alternative, les dimensions et le commentaire à chaque image. Ne montrer aucune donnée
personnelle.

### Remplacer une photo

| Fichier dans `assets/images/` | Page         | Dimensions |
| ----------------------------- | ------------ | ---------- |
| `portrait.webp`               | Accueil      | 720 × 720  |
| `volleyball.webp`             | Présentation | 900 × 1125 |
| `tallinn.webp`                | Parcours     | 1200 × 674 |

Garder le même nom et les mêmes dimensions, ou adapter `width` et `height` dans les deux langues. Exporter
les photos en WebP, sans métadonnées (elles peuvent contenir une position GPS), et avec l’accord du
photographe et des personnes visibles.

### Aperçu du lien partagé

Quand le lien du site est partagé (LinkedIn, messageries), l’aperçu affiche le titre de la page, sa
description et `assets/images/share.jpg` (1200 × 630). Une page projet utilise son résumé comme
description.

Si le site change d’adresse, modifier `url` dans `src/_data/site.js`, avec la barre oblique finale.

### Mettre à jour les CV

Les deux PDF publiés sont `assets/cv/cv-vincent-quintin-fr.pdf` et
`assets/cv/cv-vincent-quintin-en.pdf`. Leurs sources (`cv-fr.html`, `cv-en.html` et `cv.css`) restent hors de
Git, dans `Ressources Portfolio VQ/CV/`.

1. Modifier les deux langues, avec les mêmes dates et le même type de stage que sur le site.
2. Ouvrir chaque fichier HTML dans Chromium et l’imprimer en PDF : format A4, sans marges ni en-têtes. Le CV
   doit tenir sur une page.
3. Remplacer les PDF de `assets/cv/` en gardant les mêmes noms.

Ne mettre ni numéro de téléphone ni autre adresse que celle du site. Un PDF publié reste dans l’historique
Git même après son remplacement : vérifier son contenu avant de le commiter. Pour retirer les CV du site,
renseigner `showCv: false` dans `src/_data/site.js`.

## Design

- Direction éditoriale sobre : Fraunces pour les titres, Hanken Grotesk pour le texte, hébergées
  dans `assets/fonts/` (licence SIL OFL, fichiers de licence fournis).
- Texte courant à 18 px, aucun texte sous 15 px sur ordinateur.
- Couleurs dans `:root` (`style.css`) ; contrastes du texte supérieurs à 4,5:1.
- Mouvement léger : les images apparaissent au défilement, en CSS seul. Rien ne bouge si le visiteur a
  demandé moins d’animations.
- Sur mobile, le menu se replie derrière un bouton « Menu » (Échap le referme). Sans JavaScript, le
  menu reste affiché.

Stylelint utilise `stylelint-config-standard`, sans la règle `no-descending-specificity` : elle
compare des sélecteurs de composants différents qui ne ciblent jamais les mêmes éléments.
html-validate laisse à Prettier les règles de pure forme (`doctype-style`, `void-style`).

## Publier sur GitHub Pages

Le workflow `.github/workflows/deploy.yml` vérifie le site à chaque push et pull request, puis le
publie à chaque push sur `main`.

Réglage à faire **une fois** dans le dépôt GitHub : **Settings → Pages → Build and deployment →
Source : GitHub Actions**.

Le dossier `_site/` est généré : il n’est pas versionné.

## Vérifications avant le rendu

- `npm run check` sans erreur.
- Tester les deux langues, chaque page projet, les liens LinkedIn/GitHub et, s’ils sont
  publiés, les deux PDF.
- Parcourir au clavier avec Tab, Entrée et Échap ; tester le lien d’évitement.
- Tester sur mobile à partir de 320 px et sur ordinateur.
- Confirmer que les dates des CV et du site sont identiques.

## Contact public

La page Contact et le pied de page affichent l’adresse e-mail dédiée (`email` dans `src/_data/site.js`) et
LinkedIn. Aucun numéro de téléphone ni aucune autre adresse ne doit figurer sur le site ou dans les CV
publiés.

## Documents privés

`Info VQ/` (ignoré par Git) contient les documents de travail fournis ; ils ne sont pas utilisés
par le site et ne doivent pas être publiés sans examen.

`Ressources Portfolio VQ/` (ignoré par Git) contient les photos originales. Seules les copies allégées de
`assets/` sont publiées.
