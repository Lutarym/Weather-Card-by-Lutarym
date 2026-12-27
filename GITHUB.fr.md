# Publier sur GitHub

[English](GITHUB.md) · [Deutsch](GITHUB.de.md) · **Français** · [日本語](GITHUB.ja.md)

Ce guide mène du fichier ZIP à un dépôt publié avec une release, installable via HACS.

## 1. Créer le dépôt

Sur https://github.com/new, saisir :

| Champ | Valeur |
|---|---|
| Repository name | `Outdoor-Klima-by-Lutarym` |
| Description | Animated Lovelace card for outdoor temperature, humidity, air pressure, rain and wind |
| Visibilité | Public |
| Add a README file | ne pas cocher |
| Add .gitignore | ne pas cocher |
| Choose a license | ne pas cocher |

Les trois cases restent vides, car README, licence et .gitignore sont déjà inclus.

## 2. Envoyer les fichiers

Dans le dossier décompressé, là où se trouve `README.md` :

```bash
git init
git branch -M main
git add .
git commit -m "v1.3.0"
git remote add origin https://github.com/Lutarym/Outdoor-Klima-by-Lutarym.git
git push -u origin main
```

Si Git demande des identifiants, le mot de passe est un jeton d’accès personnel, pas votre mot de passe GitHub (Settings, Developer settings, Personal access tokens, portée `repo`).

## 3. Topics

Sur la page du dépôt, la roue dentée à côté de **About**, puis **Topics** :

```
home-assistant  lovelace  lovelace-card  hacs  weather  rain-gauge  wind
```

## 4. Release

HACS reconnaît les versions grâce aux releases. Un tag seul ne suffit pas.

```bash
git tag v1.3.0
git push origin v1.3.0
```

Ensuite sur GitHub, sous **Releases**, **Draft a new release** : choisir le tag `v1.3.0`, le titre `v1.3.0`, et reprendre la description de `CHANGELOG.md`.

## 5. Ajouter à HACS

1. Ouvrir HACS, menu à trois points, Dépôts personnalisés
2. Dépôt : `https://github.com/Lutarym/Outdoor-Klima-by-Lutarym`, catégorie : **Dashboard**
3. Rechercher la carte et la télécharger
4. Recharger le navigateur sans cache

## 6. Mises à jour ultérieures

Augmenter la version dans `dist/outdoor-klima-by-lutarym.js` (en-tête et `VERSION`), dans tous les fichiers README et dans `CHANGELOG.md`. Ensuite :

```bash
git add .
git commit -m "vX.Y.Z"
git push
git tag vX.Y.Z
git push origin vX.Y.Z
```

Créer ensuite une nouvelle release pour le tag comme à la section 4.
