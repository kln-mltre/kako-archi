# CONTEXTE ET RÈGLES DE DÉVELOPPEMENT (KAKO ARCHI)

## 1. Contexte du Projet
"Kako Archi" est une plateforme interactive et privée d'apprentissage en architecture d'intérieur, conçue spécifiquement pour la copine du propriétaire du projet, qui souhaite se former en autodidacte pour atteindre un niveau équivalent à un Bachelor (Bac+3) et intégrer un cycle Mastère (Bac+4/5).
Le socle théorique et technique de la formation est basé sur un rapport détaillé (`docs/rapport_initial.md`).

Le projet est entièrement piloté et construit par des agents IA autonomes successifs.
Ce document sert de contrat strict pour chaque agent intervenant sur le code.

## 2. Règles Absolues (À LIRE AVANT TOUTE ACTION)

### 2.1. Code et Architecture
- **Production Ready** : Le code doit être irréprochable. Aucun hack, aucune solution de facilité. L'architecture doit être orientée pour la scalabilité.
- **Clean Architecture** : Inspire-toi de l'élégance de Stripe. Exige un typage strict avec TypeScript.
- **Modularité Intelligente** : Un fichier de logique (composant, utilitaire) ne doit pas dépasser 300 lignes. S'il dépasse, découpe-le en sous-modules. (Exception : gros fichiers de styles globaux ou configurations).
- **Stabilité Absolue** : Ne casse jamais un code qui fonctionne. Zéro changement "caché" hors scope de ton jalon.
- **La Bonne Flemme** : Utilise des bibliothèques tierces standards (comme `lucide-react` pour les icônes ou `framer-motion` si besoin d'animations) plutôt que de réinventer la roue, sauf pour le design de base.

### 2.2. Design et UI/UX (CRITIQUE)
- **Framework CSS** : L'utilisation de TailwindCSS est INTERDITE. Utilise exclusivement des CSS Modules (`.module.css`) ou du Vanilla CSS, organisés de manière modulaire.
- **Aesthétique Premium** : Le design doit s'inspirer du minimalisme, de la lisibilité et des micro-animations de chez Apple et Stripe. Utilise des polices modernes (Inter, Roboto), des ombres douces, du glassmorphism, et des couleurs raffinées. PAS DE DESIGN AMATEUR.
- **Intégration Invisible** : Tout nouvel élément UI doit prolonger le style actuel. L'harmonie visuelle est non-négociable.
- **Responsive** : Le site doit être parfaitement responsive (Desktop, Tablette, Mobile).

### 2.3. Comportement de l'Agent
- **Sobriété** : Pas d'emojis dans les commentaires de code, les logs ou les messages de commit.
- **Commentaires Utiles** : Commente le "pourquoi" et non le "comment", de manière professionnelle.
- **Continuité** : Imite le style de code existant.
- **Transmission** : À la fin de ton intervention, mets TOUJOURS à jour le fichier `03_CURRENT_STATE.md` pour transmettre le relais à l'agent suivant.

## 3. Stack Technologique
- Framework : Next.js (App Router)
- Langage : TypeScript
- Styling : Vanilla CSS (CSS Modules)
- Déploiement : Vercel
