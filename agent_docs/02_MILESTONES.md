# FEUILLE DE ROUTE ET JALONS (KAKO ARCHI)

Cette feuille de route définit la séquence de développement de l'application. Chaque agent IA doit se voir assigner un ou plusieurs jalons spécifiques. Une fois un jalon terminé, l'agent doit mettre à jour `03_CURRENT_STATE.md` en conséquence.

## Jalon 1 : Fondation du Projet (En cours)
- [x] Initialisation du repository et de l'architecture Next.js (TypeScript, App Router, sans Tailwind).
- [x] Création du dossier `/agent_docs` et définition des règles.
- [ ] Nettoyage des composants par défaut de Next.js (`page.tsx`, `globals.css`).
- [ ] Mise en place du fichier de tokens CSS global (`design-tokens.css`).

## Jalon 2 : Design System et Layout Principal (À Faire)
- **Objectif** : Implémenter le socle UI (inspiré d'Apple/Stripe).
- **Livrables** :
  - Palette de couleurs, typographie (Inter/Roboto), et échelles d'espacement.
  - Composants réutilisables de base (Bouton, Carte, Typographie).
  - Un composant `Layout` principal intégrant une barre de navigation discrète et une structure de page cohérente.
  - Page d'accueil (`/`) présentant le tableau de bord de progression de l'étudiante.

## Jalon 3 : Module 1 - Fondements Théoriques (À Faire)
- **Objectif** : Créer le premier module de cours basé sur le rapport (Histoire de l'art, architecture vernaculaire, éco-conception).
- **Livrables** :
  - Modèle de données / structure pour stocker et afficher le contenu de la formation (Markdown/MDX ou JSON).
  - Composants de lecture de cours (articles interactifs).
  - Intégration du contenu théorique extrait du `rapport_initial.md`.

## Jalon 4 : Module 2 - Ergonomie et Normes (À Faire)
- **Objectif** : Intégrer les cours sur l'ergonomie (Loi de Blondel, PMR) et les normes (DTU, NRA, NF C 15-100).
- **Livrables** :
  - Outils interactifs (ex: Calculateur de la Loi de Blondel).
  - Quiz d'évaluation des connaissances pour valider les acquis de ce module.

## Jalon 5 : Module 3 - Logiciels et Projet Stratégique (À Faire)
- **Objectif** : Documenter le workflow logiciel (AutoCAD, SketchUp, Revit) et présenter le projet stratégique (Échoppe bordelaise).
- **Livrables** :
  - Section dédiée au Dossier de Consultation des Entreprises (DCE) avec exemples (CCTP, DPGF).
  - Section "Portfolio" avec les guidelines pour la réalisation de l'échoppe bordelaise.

## Jalon 6 : Système de Progression et Sauvegarde (À Faire)
- **Objectif** : Permettre à l'étudiante de suivre sa progression.
- **Livrables** :
  - Mécanisme de tracking des cours complétés (Local Storage ou backend léger via API Routes si nécessaire).
  - Mise à jour du tableau de bord d'accueil pour afficher l'avancement global.

---
**Instruction pour les Agents** : Si vous terminez un jalon, assurez-vous de cocher les cases correspondantes dans ce fichier et d'adapter le plan si des obstacles techniques majeurs sont rencontrés, tout en respectant l'objectif global.
