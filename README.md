# CinéPlace, réservation de billets de cinéma

Application React + Redux Toolkit + React Router pour choisir un film, une séance et des places.
Module M204, Développer en FrontEnd (2026/2027).

## Fonctionnalités
- Authentification : connexion, inscription, mot de passe oublié (simulation)
- Recherche et filtres : nom, catégorie, prix maximum, horaire
- Choix des places, places réservées visibles par les autres comptes
- Billet avec QR code
- Trois systèmes CRUD : **films**, **catégories** (admin) et **réservations** (utilisateur)

## Installation
```bash
npm install
npm start
```
Ouvrir http://localhost:3000

## Comptes de démonstration
| Rôle | E-mail | Mot de passe |
|---|---|---|
| Client 1 | client1@cine.ma | 1111 |
| Client 2 | client2@cine.ma | 2222 |
| Admin | admin@cine.ma | admin123 |

## Structure
```
src/
  app/         store Redux et sauvegarde (localStorage)
  features/    slices : auth, films, categories, bookings
  components/  éléments réutilisables
  pages/       une page par route
  routes/      routage et protection de la page admin
  styles/      CSS
  utils/       affiches des films
  images/      affiches SVG
```

## Déploiement sur GitHub Pages
```bash
npm run deploy
```
Puis, dans le dépôt GitHub : Settings, Pages, branche `gh-pages`.

## Limites
Pas de serveur : les données restent dans le navigateur, et l'authentification n'est pas sécurisée.

## Screenshots

### Connexion
![Connexion](screenshots/01-login.png)

### Erreur de connexion
![Erreur de connexion](screenshots/02-login-erreur.png)

### Inscription
![Inscription](screenshots/03-inscription.png)

### Mot de passe oublié
![Mot de passe oublié](screenshots/04-mot-de-passe-oublie.png)

### Accueil
![Accueil](screenshots/05-accueil.png)

### Filtre par horaire (20h à 22h)
![Filtre par horaire (20h à 22h)](screenshots/06-filtres.png)

### Choix des places
![Choix des places](screenshots/07-choix-places.png)

### Mes billets avec QR code
![Mes billets avec QR code](screenshots/08-mes-billets.png)

### Places déjà réservées (second compte)
![Places déjà réservées (second compte)](screenshots/09-places-reservees.png)

### À propos / manuel
![À propos / manuel](screenshots/10-a-propos.png)

### Administration : films et catégories
![Administration : films et catégories](screenshots/11-admin.png)
