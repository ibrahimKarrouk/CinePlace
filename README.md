# CinéPlace

Application de réservation de billets de cinéma. Parcourez les films, choisissez une séance et une place, puis retrouvez votre billet avec son QR code.

Projet du module M204, Développer en FrontEnd (OFPPT, 2026/2027).

![Accueil CinéPlace, présentation cinématographique](screenshots/05-accueil.png)

## Guichet et contrôle

Le rang A coûte 15 DH de plus par place. Seul le guichet peut vendre les cinq dernières places, le jour de la séance. Dans l’espace administrateur, ouvrez « Guichet et films », puis « Guichet » sur le film. Sélectionnez les places et saisissez le nom du spectateur. Survolez ou touchez une place occupée pour lire le billet.

Dans « Billets et comptes », recherchez une référence, importez une image ou scannez le QR. Une validation couvre toutes les places du billet. Si le client a choisi la protection par CIN, vérifiez sa pièce et saisissez son numéro. Le billet et le QR ne contiennent pas ce numéro.

Le délai de remboursement est de 48 h après achat, réduit à 2 h si la séance commence dans les 24 h. Il prend fin au début de la séance ou dès validation. Un échange à prix égal ne prolonge jamais le délai.

Cette démo utilise l’heure et le stockage du navigateur. Pour tester les deux rôles, utilisez le même profil sur le même appareil. Utilisez des données fictives. Aucun serveur ne synchronise les ventes entre appareils. Lancez les tests avec `npm test`.

## Auteurs

- Ibrahim Karrouk
- Mohamed Amin Zaroual
- Oualid Toubi

## Fonctionnalités

- **Accueil cinématographique** — introduction facultative, films à l’affiche, transitions et effets sur les affiches. Les animations respectent la préférence de mouvement réduit.
- **Programme** — recherche et filtres par catégorie, jour, prix et horaire.
- **Réservation** — choix du jour, de la plage horaire et des places. La salle attribuée est affichée avant confirmation.
- **Paiement fictif** — formulaire de démonstration avant confirmation. Aucun paiement réel ni stockage des données de carte. Le nom et une empreinte facultative de la CIN fictive restent associés au billet.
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
| <a href="screenshots/14-intro.png"><img src="screenshots/14-intro.png" width="480" alt="Introduction"></a> | <a href="screenshots/15-accueil-mobile.png"><img src="screenshots/15-accueil-mobile.png" width="230" alt="Accueil mobile"></a> |

[![Filtres du programme](screenshots/06-filtres.png)](screenshots/06-filtres.png)

### Réservation

[![Choix de la séance, de la salle et des places](screenshots/07-choix-places.png)](screenshots/07-choix-places.png)

[![Formulaire de paiement fictif](screenshots/16-paiement-fictif.png)](screenshots/16-paiement-fictif.png)

[![Billet avec QR code](screenshots/08-mes-billets.png)](screenshots/08-mes-billets.png)

[![Places réservées vues par un autre client](screenshots/09-places-reservees.png)](screenshots/09-places-reservees.png)

### Administration

[![Gestion des films](screenshots/11-admin.png)](screenshots/11-admin.png)

[![Ajout d’un film, sélection de la plage horaire et aperçu de l’affiche](screenshots/12-admin-affiche.png)](screenshots/12-admin-affiche.png)

### Autres écrans

| Écran | Capture |
| --- | --- |
| Connexion | [Voir](screenshots/01-login.png) |
| Erreur de connexion | [Voir](screenshots/02-login-erreur.png) |
| Inscription | [Voir](screenshots/03-inscription.png) |
| Mot de passe oublié | [Voir](screenshots/04-mot-de-passe-oublie.png) |
| Manuel d’utilisation | [Voir](screenshots/10-a-propos.png) |
| Contact | [Voir](screenshots/13-contact.png) |

## Limites

Le projet fonctionne sans serveur. Les données et réservations sont enregistrées dans le navigateur. L’authentification et l’envoi de mots de passe sont simulés. Une utilisation réelle avec plusieurs utilisateurs nécessite un serveur et une gestion centralisée des réservations.
