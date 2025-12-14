THÈME VISUEL

Couleurs principales : Bleu (#2563eb) et Rouge (#dc2626)
Style : Futuriste subtil, moderne, épuré
Mode : Clair et sombre (toggle)

1. RÉSUMÉ DU PROJET
   Public Police est un site web qui permet aux citoyens de signaler des infractions mineures (feu rouge,
   stationnement interdit, etc.) et de recevoir 20% de l'amende si l'infraction est confirmée.
   Exemple : Je vois quelqu'un griller un feu rouge → Je remplis un formulaire avec une photo → Les autorités
   vérifient → Si validé, je reçois un code pour récupérer ma récompense à la poste.
2. OBJECTIFS
    
   Objectif Description
   Principal Réduire les infractions mineures par la participation citoyenne
   Technique Créer un site web fonctionnel avec HTML, CSS et JavaScript
   Pédagogique Démontrer la maîtrise des concepts du cours
3. UTILISATEURS DU SITE
    
   Type Rôle Accès
   Citoyen Signale des infractions Formulaire de signalement, historique personnel
   Administrateur Valide ou rejette les signalements Tableau de gestion, statistiques
4. PAGES DU SITE
   4.1 Page d'Accueil (index.html)
   Contenu :
   Présentation du concept
   Vidéo explicative
   Comment ça marche (liste numérotée)
   Impact social (statistiques)
   FAQ (avec ancres)
   Éléments techniques :
   Images (logo, illustrations)
   Vidéo (MP4)
   Listes <ul> et <ol>
   Liens externes (code de la route)
   Liens internes (ancres vers sections)
   4.2 Page Connexion/Inscription (login.html)
   Contenu :
   Formulaire de connexion
   Formulaire d'inscription
   Basculement entre les deux avec JavaScript
   Éléments du formulaire :
   Email (type="email", required)
   Mot de passe (type="password", required)
   Confirmation mot de passe (inscription)
   Boutons de soumission
   4.3 Page Signalement Utilisateur (user-report.html)
   Contenu :
   Formulaire de signalement
   Instructions audio
   Liste des types d'infractions
   Champs du formulaire :
   Type d'infraction (select)
   Date et heure (datetime-local)
   Localisation (text)
   Description (textarea)
   Photo/Vidéo (file input)
   4.4 Page Administrateur (admin-panel.html)
   Contenu :
   Tableau des signalements
   Filtres de recherche
   Boutons d'action (Approuver/Rejeter)
   Colonnes du tableau :
    
   ID Date Type Utilisateur Statut Actions
   001 15/11/2025 Feu rouge User#123 En attente [Approuver] [Rejeter]
   4.5 Page Paramètres (settings.html)
   Contenu :
   Informations du profil
   Changement de thème (clair/sombre)
   Historique personnel (tableau)
   Préférences
5. NAVIGATION
   Types de liens :
   Internes : Entre les pages du site
   Externes : Vers code de la route, sites gouvernementaux
   Header (sur toutes les pages)
   ├── Logo → Accueil
   ├── Menu
   │ ├── Accueil
   │ ├── Mon Espace (ou Admin)
   │ ├── Paramètres
   │ └── Déconnexion
   └── Footer (sur toutes les pages)
   Ancres : Navigation dans la même page (FAQ, sections)
6. STRUCTURE HTML
Balises sémantiques utilisées :
 
Balise Utilisation Répété sur toutes les pages ?
<header> Logo + Menu navigation ✅ Oui
<nav> Menu de navigation ✅ Oui
<main> Contenu principal unique ❌ Non (change par page)
<section> Sections thématiques ❌ Non
<article> Contenu autonome ❌ Non
<aside> Informations secondaires ❌ Non
<footer> Pied de page ✅ Oui
7. CSS - TROIS MÉTHODES
   Méthode 1 : Fichier externe (styles.css)
   Utilisé pour :
   Reset CSS
   Styles généraux (typographie, couleurs)
   Layout (header, footer, grid)
   Responsive (media queries)
   Méthode 2 : Balise <style> dans <head>
   css
   /_ Styles généraux réutilisables _/

- { margin: 0; padding: 0; }
body { font-family: Arial; }
.container { max-width: 1200px; }
html
Utilisé pour :
Styles spécifiques à une page
Exemple : styles du tableau admin uniquement sur admin-panel.html
Méthode 3 : Attribut inline style
Utilisé pour :
Styles dynamiques via JavaScript
Changement de thème
États temporaires (validation)
Propriétés CSS utilisées :
 
Catégorie Propriétés
Texte font-family, font-size, color, text-align, line-height
Boîte margin, padding, border, border-radius, width, height
Couleurs color, background-color, opacity
Position display, position, flex, grid, float
Effets box-shadow, text-shadow, transform, transition
Responsive @media queries
<head>
 <style>
 /* Styles spécifiques à cette page */
 .admin-table { border-collapse: collapse; }
 .status-pending { color: orange; }
 </style>
</head>
html
<div style="background-color: #1a1a1a; color: white;">
 Mode sombre activé
</div>

8. JAVASCRIPT
   Fonctionnalités :
    
   Fonctionnalité Description
   Routeur Vérifie les identifiants, redirige selon le rôle (user/admin)
   Validation Vérifie les champs de formulaire en temps réel
   Thème Bascule entre mode clair et sombre
   Gestion données Lit et écrit dans localStorage
   Interactivité Accordéons FAQ, modales, animations
   Système de stockage :
   ⚠️ Note importante : Comme Netlify ne permet pas d'écrire dans des fichiers, on utilise localStorage.
9. STRUCTURE DES DONNÉES
   Structure utilisateur (localStorage: 'users')
   javascript
   // Lecture des données initiales
   fetch('./data/users.json')
   .then(res => res.json())
   .then(data => localStorage.setItem('users', JSON.stringify(data)));
   // Écriture dans localStorage
   const saveCrime = (crime) => {
   const crimes = JSON.parse(localStorage.getItem('crimes') || '[]');
   crimes.push(crime);
   localStorage.setItem('crimes', JSON.stringify(crimes));
   };
   json
   Structure signalement (localStorage: 'crimes')
   Statuts possibles :
    
   Statut Description
   en attente Signalement soumis, pas encore vérifié
   approuvé Validé par admin, amende envoyée
   rejeté Refusé (preuve insuffisante, erreur)
10. DIAGRAMME DE CAS D'UTILISATION
    {
    "id": 1,
    "nom": "Dupont",
    "prenom": "Jean",
    "email": "jean@email.com",
    "password": "123456",
    "role": "user",
    "dateInscription": "2025-11-15"
    }
    json
    {
    "id": 1,
    "userId": 1,
    "type": "Feu rouge grillé",
    "date": "2025-11-20",
    "heure": "14:30",
    "localisation": "Rue de la Paix, Paris",
    "description": "Véhicule Peugeot 308 noir",
    "preuve": "base64_string_or_url",
    "statut": "en attente",
    "codeRetrait": "ABC123"
    }
    ┌─────────────────────────────────────────┐
    │ │
    │ Acteurs: │
    │ - Citoyen │
    │ - Administrateur │
    │ │
    └─────────────────────────────────────────┘
11. DIAGRAMME DE CLASSES (Données)
    ┌──────────────┐ ┌─────────────────────┐
    │ │ │ │
    │ Citoyen │──────────────│ S'inscrire │
    │ │ │ │
    │ │ └─────────────────────┘
    │ │
    │ │ ┌─────────────────────┐
    │ │──────────────│ Se connecter │
    │ │ └─────────────────────┘
    │ │
    │ │ ┌─────────────────────┐
    │ │──────────────│ Soumettre │
    │ │ │ signalement │
    │ │ └─────────────────────┘
    │ │
    │ │ ┌─────────────────────┐
    │ │──────────────│ Consulter │
    │ │ │ historique │
    └──────────────┘ └─────────────────────┘

┌──────────────┐ ┌─────────────────────┐
│ │ │ │
│Administrateur│──────────────│ Consulter │
│ │ │ signalements │
│ │ └─────────────────────┘
│ │
│ │ ┌─────────────────────┐
│ │──────────────│ Approuver/Rejeter │
│ │ │ signalement │
│ │ └─────────────────────┘
│ │
│ │ ┌─────────────────────┐
│ │──────────────│ Voir statistiques │
└──────────────┘ └─────────────────────┘
┌─────────────────────────────┐
│ User │
├─────────────────────────────┤
│ - id: number │
│ - nom: string │
Relations :
Un utilisateur peut avoir plusieurs signalements (1.._)
Un signalement appartient à un seul utilisateur (1) 12. ARBORESCENCE DES FICHIERS
│ - prenom: string │
│ - email: string │
│ - password: string │
│ - role: string │
│ - dateInscription: string │
├─────────────────────────────┤
│ + seConnecter() │
│ + sInscrire() │
│ + modifierProfil() │
└─────────────────────────────┘
│
│ 1.._
│
▼
┌─────────────────────────────┐
│ Signalement │
├─────────────────────────────┤
│ - id: number │
│ - userId: number │
│ - type: string │
│ - date: string │
│ - heure: string │
│ - localisation: string │
│ - description: string │
│ - preuve: string │
│ - statut: string │
│ - codeRetrait: string │
├─────────────────────────────┤
│ + soumettre() │
│ + modifier() │
│ + approuver() │
│ + rejeter() │
└─────────────────────────────┘
public-police/
│
├── index.html (Page d'accueil) 13. CONTENU MULTIMÉDIA
 
Type Localisation Usage
Images /media/logo.png Logo du site
/uploads/_.jpg Photos de preuves (démo)
Vidéo /media/video-explainer.mp4 Vidéo explicative page d'accueil
Audio /media/audio-instructions.mp3 Instructions formulaire
Stockage des preuves uploadées :
Converties en Base64
Stockées dans localStorage
├── login.html (Connexion/Inscription)
├── user-report.html (Formulaire signalement)
├── admin-panel.html (Gestion admin)
├── settings.html (Paramètres/Profil)
│
├── css/
│ └── styles.css (Styles principaux)
│
├── js/
│ ├── storage.js (Gestion localStorage)
│ ├── router.js (Navigation et auth)
│ ├── validation.js (Validation formulaires)
│ ├── theme.js (Changement de thème)
│ └── admin.js (Fonctions admin)
│
├── data/ (Données initiales seulement)
│ ├── users.json (Utilisateurs de démo)
│ └── crimes.json (Signalements de démo)
│
├── uploads/ (Images de démonstration)
│ ├── demo-feu-rouge.jpg
│ ├── demo-stationnement.jpg
│ └── demo-vitesse.jpg
│
├── media/
│ ├── video-explainer.mp4 (Vidéo explicative)
│ ├── audio-instructions.mp3 (Instructions audio)
│ └── logo.png
│
└── README.md (Documentation)
Pour démo : images pré-placées dans /uploads 14. DESIGN RESPONSIVE
Breakpoints :
 
Appareil Largeur Colonnes Menu
Mobile 320px - 767px 1 colonne Hamburger
Tablette 768px - 1023px 2 colonnes Horizontal
Desktop 1024px - 1439px 3 colonnes Horizontal
Large 1440px+ 3 colonnes Horizontal
Media Queries : 15. CHARTE GRAPHIQUE
Couleurs :
Usage Clair Sombre
Fond principal #FFFFFF #1a1a1a
Texte #333333 #FFFFFF
Accent (bleu) #2563eb #3b82f6
Succès (vert) #16a34a #22c55e
Alerte (rouge) #dc2626 #ef4444
css
/_ Mobile par défaut _/
.container { width: 100%; }
/_ Tablette _/
@media (min-width: 768px) {
.container { max-width: 720px; }
.grid { grid-template-columns: repeat(2, 1fr); }
}
/_ Desktop \*/
@media (min-width: 1024px) {
.container { max-width: 960px; }
.grid { grid-template-columns: repeat(3, 1fr); }
}
 
 
Usage Clair Sombre
En attente (orange) #ea580c #f97316
Typographie :
Police principale : Arial, sans-serif
Titres : font-size: 24px - 32px, font-weight: bold
Texte : font-size: 16px, line-height: 1.5 16. LIMITATIONS ET SOLUTIONS
 
Limitation Raison Solution
Pas de vrai backend Projet éducatif localStorage
Fichiers JSON statiques sur Netlify Pas d'écriture serveur Données initiales + localStorage
Mots de passe non cryptés Simplification Mentionner dans le rapport
Pas de vraie upload de fichiers Pas de serveur Base64 ou images de démo
À mentionner dans le rapport :
"Ce projet utilise localStorage pour la persistance des données, adapté à une démonstration pédagogique. En
production, nous utiliserions un backend Node.js avec une base de données PostgreSQL et stockage cloud
(AWS S3) pour les fichiers." 17. PLANNING (4 SEMAINES)
 
Semaine Tâches
1 Cahier des charges, maquettes, structure HTML de base
2 Compléter HTML, ajouter CSS (3 méthodes), contenu multimédia
3 JavaScript (routeur, validation, thème, localStorage)
4 Tests, captures d'écran, rapport IA, documentation 18. LIVRABLES
Cahier des charges (ce document)
Dossier du projet (tous les fichiers)
Rapport d'intégration de l'IA (2+ exemples)
Rapport de captures d'écran (avec descriptions)
Présentation orale (design, répartition tâches) 19. CRITÈRES DE VALIDATION
Check-list finale :
HTML :
5 pages minimum
Balises sémantiques (header, nav, main, footer, section, article, aside)
Au moins 1 formulaire
Au moins 1 tableau
Listes (ul, ol)
Images, vidéo, audio
Liens internes, externes, ancres
Commentaires détaillés
CSS :
Fichier externe (styles.css)
Balise <style> dans au moins 1 page
Attribut style inline (via JS)
Propriétés variées (texte, couleurs, boîte, position, effets)
Responsive (media queries)
Commentaires
JavaScript :
Routeur/authentification
Validation de formulaire
Interactivité (thème, accordéons, etc.)
Gestion localStorage
Commentaires
Autres :
Navigation fonctionnelle
Design cohérent
Rapport IA avec 2+ exemples
Captures d'écran avec descriptions
CONCLUSION
Public Police est un projet complet qui répond à tous les critères techniques du cours tout en proposant une
application utile socialement. Le site démontre la maîtrise du HTML sémantique, du CSS (3 méthodes), du
JavaScript et de l'intégration multimédia.
Impact attendu : Réduction des infractions mineures par la participation citoyenne active.
