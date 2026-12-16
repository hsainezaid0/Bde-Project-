# BDE EM.VI.T · EMSI Fès

Site du Bureau des Étudiants de l'EMSI Fès : présentation de l'équipe, pôles,
programme des événements et boîte à idées, avec un espace admin pour lire les
messages.

HTML, CSS et JavaScript, sans framework ni dépendance.

## Lancer le site

Ouvrir `index.html` dans un navigateur, ou lancer un petit serveur :

```bash
python -m http.server 8000
```

puis aller sur http://localhost:8000.

## Espace admin

Page `admin.html`, ou lien « Espace bureau » en bas du site.

- Identifiant : `admin`
- Mot de passe : `admin`

Cette version est une démonstration. Les messages restent dans le navigateur
(`localStorage`) et la connexion n'est pas sécurisée : pour une vraie mise en
ligne, il faut un serveur avec une authentification.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html`, `style.css`, `script.js` | Le site |
| `admin.html`, `admin.css`, `admin.js` | L'espace admin |
| `images/` | Logo et photos de l'équipe |

Les événements se modifient dans le tableau `EVENEMENTS` de `script.js`.

Photos des événements : [Unsplash](https://unsplash.com).
