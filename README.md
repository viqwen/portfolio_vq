# Portfolio — Vincent Quintin

Portfolio statique bilingue, sans dépendance, compilation, police externe ni service tiers. HTML, CSS et JavaScript natifs ; publication possible directement avec GitHub Pages.

## Tester en local

À la racine du projet :

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Ouvrir http://127.0.0.1:8000/. Arrêter le serveur avec `Ctrl+C`.

La première visite mène à l’anglais. Le bouton de langue mémorise le choix sur ce navigateur. Les liens explicites `/en/…` ou `/fr/…` gardent leur langue pour rester partageables. Sans JavaScript, la racine propose les deux langues et toutes les pages, navigations et téléchargements restent accessibles. Utiliser un serveur local pour vérifier l’ensemble des fonctionnalités.

## Organisation

- `en/` et `fr/` : pages HTML complètes, avec quatre analyses sous `projects/`.
- `assets/css/style.css` : palette, composants, responsive et animations.
- `assets/js/main.js` : introduction, filtres et portrait facultatif.
- `assets/js/entry.js` : choix de langue à l’entrée.
- `assets/cv/` : les deux PDF publics.
- `assets/projects/<projet>/` : captures et autres traces à ajouter.
- `assets/images/` : favicon et futur portrait.
- `Info VQ/` : documents de travail fournis ; pas utilisés directement par les pages.

## Modifier les contenus

Éditer directement le texte HTML dans les pages anglaises **et** françaises. Les pages sont indépendantes : aucune génération nécessaire. Les contenus répétitifs de l’accueil et de la galerie doivent être mis à jour en même temps que la page projet. Les balises `data-*`, les chemins, les identifiants et les classes servent aux interactions ; conserver leur structure.

Projets principaux :

1. `projects/alumni-scrum.html` : SAÉ alumni PHP, MVC, Docker et Scrum ; projet en cours.
2. `projects/nuit-info.html` : Nuit de l’Info 2025 et distinction au défi de 42 Lyon.
3. `projects/code-game-jam.html` : prototype Godot/C# en 48 h.
4. `projects/controverse-ia.html` : SAÉ 1.06, intégration HTML/CSS et accessibilité.

Dominion et Blackjack figurent en complément dans la galerie. Le BIP à Tallinn est dans le parcours. Pour chaque page projet, compléter la contribution personnelle, les difficultés réellement résolues et les traces commentées. Les visuels de cartes sont des illustrations conceptuelles, pas des captures ou des preuves de réalisation.

### Remplacer les CV

Remplacer les PDF suivants en conservant leurs noms :

- `assets/cv/cv-vincent-quintin-en.pdf`
- `assets/cv/cv-vincent-quintin-fr.pdf`

Les boutons n’ont pas besoin d’être modifiés. Les versions publiques ont été expurgées de l’adresse e-mail ; conserver cette précaution lors des remplacements. Les originaux restent dans le dossier local ignoré `Info VQ/`. Les CV fournis indiquent encore un stage en 2026 et une fin de BUT en 2028 ; les pages reprennent les dates confirmées de 2027. Corriger les PDF puis retirer la note d’actualisation dans les deux pages `journey.html`.

Le téléphone n’est affiché dans aucune page HTML. Les PDF fournis le contiennent toujours : modifier les PDF si tu souhaites également le retirer de ces documents téléchargeables.

### Ajouter le portrait

1. Déposer la photo sous `assets/images/portrait.jpg`.
2. Dans `en/about.html` et `fr/about.html`, remplacer `data-portrait=""` par `data-portrait="../assets/images/portrait.jpg"`.
3. Le portrait remplacera le monogramme si le fichier est disponible. Le nom est utilisé comme alternative textuelle ; adapter si nécessaire.

### Ajouter les preuves commentées

Déposer les images dans `assets/projects/<projet>/`, avec des noms simples, par exemple `formulaire-candidature.webp`. Dans les deux pages projet, remplacer un bloc `figure.evidence-placeholder` par une figure contenant une image et son commentaire :

```html
<figure class="project-evidence">
  <img src="../../assets/projects/alumni-scrum/formulaire-candidature.webp"
       alt="Formulaire de candidature alumni avec ses champs et sa validation"
       width="1200" height="800" loading="lazy">
  <figcaption>Expliquer ce que la trace montre, le choix technique et la contribution personnelle.</figcaption>
</figure>
```

Adapter l’alternative et le commentaire à chaque preuve. Utiliser de vraies traces et préciser le rôle individuel dans le travail collectif. Actualiser aussi la mention « Traces à ajouter » et l’avertissement de la section une fois les preuves présentes. Le contenu provisoire est honnête mais ne satisfait pas encore la totalité des critères d’analyse et de preuve du barème.

### Ajuster le design

Les couleurs sont définies dans `:root` au début de `style.css`. Les polices sont locales au système. L’introduction dure 2,5 secondes, se joue une fois par navigateur et peut être passée avec le bouton ou `Échap`, puis revue depuis le pied de l’accueil. La préférence système de réduction des animations la désactive. En cas de stockage bloqué, la navigation fonctionne mais la mémorisation ne peut pas être garantie.

## Publier sur GitHub Pages

1. Créer un dépôt GitHub, par exemple `portfolio`, puis y envoyer les fichiers publics du site.
2. **Ne pas envoyer `Info VQ/`** sans examiner ses documents : ils contiennent des données et notes de travail. Pour un premier envoi, sélectionner explicitement les fichiers du site :

   ```sh
   git add index.html en fr assets README.md .gitignore .nojekyll
   git commit -m "Create bilingual portfolio"
   ```

3. Relier le dépôt local au dépôt GitHub puis pousser la branche choisie. Les commandes exactes de liaison sont proposées par GitHub à la création du dépôt.
4. Dans **Settings → Pages**, choisir **Deploy from a branch**, la branche utilisée et le dossier **/(root)**, puis enregistrer.
5. Après publication, ouvrir l’adresse indiquée par GitHub Pages, généralement `https://viqwen.github.io/portfolio/`.

Les liens relatifs sont adaptés à un sous-dossier de dépôt ; pas de domaine codé en dur. `.nojekyll` évite un traitement Jekyll. Aucune publication n’a été effectuée automatiquement.

## Vérifications avant le rendu

- Tester les deux langues, chaque carte projet, les liens LinkedIn/GitHub et les deux téléchargements PDF.
- Parcourir au clavier avec Tab, Entrée et Échap ; tester le lien d’évitement.
- Tester sur mobile à partir de 320 px et sur ordinateur, avec et sans réduction des animations.
- Confirmer les dates, corriger les CV et compléter les traces commentées ainsi que les contributions individuelles.
- Ajouter le portrait et les photos de Tallinn si souhaité ; aucun portrait fictif n’est utilisé.
- Vérifier les versions françaises et anglaises après chaque mise à jour.

## Contact public

Le site utilise LinkedIn comme canal de contact. Aucune adresse e-mail ni lien de messagerie n’est inclus dans les pages ou scripts publics. Les copies publiques des CV ne contiennent pas non plus cette adresse.
