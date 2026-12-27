# Veröffentlichen auf GitHub

[English](GITHUB.md) · **Deutsch** · [Français](GITHUB.fr.md) · [日本語](GITHUB.ja.md)

Diese Anleitung bringt das Projekt von der ZIP-Datei zu einem veröffentlichten Repository mit Release, das über HACS installierbar ist.

## 1. Repository anlegen

Auf https://github.com/new eintragen:

| Feld | Wert |
|---|---|
| Repository name | `Outdoor-Klima-by-Lutarym` |
| Description | Animated Lovelace card for outdoor temperature, humidity, air pressure, rain and wind |
| Sichtbarkeit | Public |
| Add a README file | nicht ankreuzen |
| Add .gitignore | nicht ankreuzen |
| Choose a license | nicht ankreuzen |

Die drei Häkchen bleiben leer, weil README, Lizenz und .gitignore bereits enthalten sind.

## 2. Hochladen

Im entpackten Ordner, dort wo die `README.md` liegt:

```bash
git init
git branch -M main
git add .
git commit -m "v1.2.0"
git remote add origin https://github.com/Lutarym/Outdoor-Klima-by-Lutarym.git
git push -u origin main
```

Fragt Git nach Zugangsdaten, ist das Passwort ein Personal Access Token, nicht dein GitHub-Passwort (Settings, Developer settings, Personal access tokens, Bereich `repo`).

## 3. Topics

Auf der Repository-Seite das Zahnrad neben **About**, dann unter **Topics**:

```
home-assistant  lovelace  lovelace-card  hacs  weather  rain-gauge  wind
```

## 4. Release

HACS erkennt Versionen über Releases. Ein Tag allein reicht nicht.

```bash
git tag v1.2.0
git push origin v1.2.0
```

Danach auf GitHub unter **Releases**, **Draft a new release** den Tag `v1.2.0` wählen, Titel `v1.2.0`, und die Beschreibung aus `CHANGELOG.md` übernehmen.

## 5. In HACS einbinden

1. HACS öffnen, Menü mit den drei Punkten, Benutzerdefinierte Repositories
2. Repository: `https://github.com/Lutarym/Outdoor-Klima-by-Lutarym`, Kategorie: **Dashboard**
3. Nach der Karte suchen und herunterladen
4. Browser ohne Cache neu laden

## 6. Spätere Aktualisierungen

Die Version in `dist/outdoor-klima-by-lutarym.js` (Kopf und `VERSION`), in allen README-Dateien und in `CHANGELOG.md` erhöhen. Danach:

```bash
git add .
git commit -m "vX.Y.Z"
git push
git tag vX.Y.Z
git push origin vX.Y.Z
```

Anschließend wie in Abschnitt 4 ein neues Release zum Tag anlegen.
