# CinéPlace

Application de réservation de billets de cinéma. Parcourez les films, choisissez une séance et une place, puis retrouvez votre billet avec son QR code.

Projet du module M204, Développer en FrontEnd (OFPPT, 2026/2027).

![Accueil CinéPlace, présentation cinématographique](https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/05-accueil.png)

## Auteurs

- Ibrahim Karrouk
- Mohamed Amin Zaroual
- Oualid Toubi

## Fonctionnalités

- **Accueil cinématographique** — introduction facultative, films à l’affiche, transitions et effets sur les affiches. Les animations respectent la préférence de mouvement réduit.
- **Programme** — recherche et filtres par catégorie, jour, prix et horaire.
- **Réservation** — choix du jour, de la plage horaire et des places. La salle attribuée est affichée avant confirmation.
- **Billets** — QR code, salle, plage horaire, modification et annulation.
- **Administration** — gestion des films, catégories et affiches. Les horaires se choisissent avec des listes « De » et « À ».
- **Contact** — coordonnées avec liens téléphoniques et e-mail.

### Gestion des salles

Le cinéma dispose de trois salles. L’application attribue automatiquement une salle à chaque séance et refuse les plages qui dépassent cette capacité. Deux séances qui se chevauchent doivent utiliser des salles différentes. Une séance peut commencer à l’heure exacte où une autre se termine.

Les horaires anciens sans heure de fin reçoivent une durée par défaut de 60 minutes. L’administrateur peut les modifier tant qu’ils n’ont pas de réservation à venir. Les plages doivent commencer et se terminer le même jour, avec 24:00 autorisé comme heure de fin.

## Technologies

React 18, Redux Toolkit, React Router, qrcode.react et Create React App.

## Installation locale

```bash
npm install
npm start
```

Ouvrir http://localhost:3000.

Pour créer une version de production.

```bash
npm run build
```

Pour déployer avec le script GitHub Pages du projet.

```bash
npm run deploy
```

## Structure

```text
src/
├── app/          configuration du store Redux
├── features/     auth, films, catégories et réservations
├── components/   navigation, affiches, plan de salle et billets
├── pages/        écrans de l’application
├── routes/       routage et accès à l’administration
├── styles/       styles de base et thème cinématographique
├── utils/        dates, salles, affiches et animations
└── images/       affiches des films
```

## Captures d’écran

### Expérience cinéma

| Introduction | Accueil sur mobile |
| --- | --- |
| <a href="https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/14-intro.png"><img src="https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/14-intro.png" width="480" alt="Introduction"></a> | <a href="https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/15-accueil-mobile.png"><img src="https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/15-accueil-mobile.png" width="230" alt="Accueil mobile"></a> |

[![Filtres du programme](https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/06-filtres.png)](https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/06-filtres.png)

### Réservation

[![Choix de la séance, de la salle et des places](https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/07-choix-places.png)](https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/07-choix-places.png)

[![Billet avec QR code](https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/08-mes-billets.png)](https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/08-mes-billets.png)

[![Places réservées vues par un autre client](https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/09-places-reservees.png)](https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/09-places-reservees.png)

### Administration

[![Gestion des films](https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/11-admin.png)](https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/11-admin.png)

[![Ajout d’un film, sélection de la plage horaire et aperçu de l’affiche](https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/12-admin-affiche.png)](https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/12-admin-affiche.png)

### Autres écrans

| Écran | Capture |
| --- | --- |
| Connexion | [Voir](https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/01-login.png) |
| Erreur de connexion | [Voir](https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/02-login-erreur.png) |
| Inscription | [Voir](https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/03-inscription.png) |
| Mot de passe oublié | [Voir](https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/04-mot-de-passe-oublie.png) |
| Manuel d’utilisation | [Voir](https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/10-a-propos.png) |
| Contact | [Voir](https://raw.githubusercontent.com/ibrahimKarrouk/CinePlace/main/screenshots/13-contact.png) |

## Limites

Le projet fonctionne sans serveur. Les données et réservations sont enregistrées dans le navigateur. L’authentification et l’envoi de mots de passe sont simulés. Une utilisation réelle avec plusieurs utilisateurs nécessite un serveur et une gestion centralisée des réservations.
