# CinéPlace

Application de réservation de billets de cinéma : choisir un film, une séance et des places, puis recevoir un billet avec QR code.

Projet du module M204, Développer en FrontEnd (OFPPT, 2026/2027).

## Auteurs

- Ibrahim Karrouk
- Mohamed Amin Zaroual

## Fonctionnalités

- Connexion, inscription et mot de passe oublié (simulé)
- Recherche par nom et filtres par catégorie, prix et horaire
- Plan de salle : les places déjà réservées sont bloquées
- Billets avec QR code, modification et annulation
- Administration des films (avec affiche) et des catégories

## Technologies

React 18, Redux Toolkit, React Router 6, qrcode.react, Create React App.

## Installation

```bash
npm install
npm start
```

L’application s’ouvre sur http://localhost:3000.

## Comptes de démonstration

| Rôle | E-mail | Mot de passe |
|---|---|---|
| Client | client1@cine.ma | 1111 |
| Client | client2@cine.ma | 2222 |
| Administrateur | admin@cine.ma | admin123 |

## Structure

```
src/
├── app/          store Redux
├── features/     slices : auth, films, categories, bookings
├── components/   composants réutilisables
├── pages/        pages de l’application
├── routes/       routage et protection de l’administration
├── styles/       CSS
├── utils/        affiches et redimensionnement d’image
└── images/       affiches par défaut
```

## Déploiement

```bash
npm run deploy
```

## Limites

Application sans serveur : les données sont enregistrées dans le navigateur et l’authentification n’est pas sécurisée.

## Captures d’écran

### Authentification

**Connexion**

![Connexion](screenshots/01-login.png)

**Erreur de connexion**

![Erreur de connexion](screenshots/02-login-erreur.png)

**Inscription**

![Inscription](screenshots/03-inscription.png)

**Mot de passe oublié**

![Mot de passe oublié](screenshots/04-mot-de-passe-oublie.png)

### Films

**Accueil**

![Accueil](screenshots/05-accueil.png)

**Filtre par horaire**

![Filtre par horaire](screenshots/06-filtres.png)

**Manuel d’utilisation**

![Manuel d’utilisation](screenshots/10-a-propos.png)

### Réservation

**Choix des places**

![Choix des places](screenshots/07-choix-places.png)

**Mes billets**

![Mes billets](screenshots/08-mes-billets.png)

**Places réservées, vues par un autre client**

![Places réservées, vues par un autre client](screenshots/09-places-reservees.png)

### Administration

**Films et catégories**

![Films et catégories](screenshots/11-admin.png)

**Ajout d’un film avec son affiche**

![Ajout d’un film avec son affiche](screenshots/12-admin-affiche.png)
