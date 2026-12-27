# Publishing on GitHub

**English** · [Deutsch](GITHUB.de.md) · [Français](GITHUB.fr.md) · [日本語](GITHUB.ja.md)

This guide takes the project from the ZIP file to a published repository with a release that can be installed through HACS.

## 1. Create the repository

Enter on https://github.com/new:

| Field | Value |
|---|---|
| Repository name | `Outdoor-Klima-by-Lutarym` |
| Description | Animated Lovelace card for outdoor temperature, humidity, air pressure, rain and wind |
| Visibility | Public |
| Add a README file | do not tick |
| Add .gitignore | do not tick |
| Choose a license | do not tick |

The three boxes stay empty because README, licence and .gitignore are already included.

## 2. Upload

In the unpacked folder, where `README.md` is:

```bash
git init
git branch -M main
git add .
git commit -m "v1.2.0"
git remote add origin https://github.com/Lutarym/Outdoor-Klima-by-Lutarym.git
git push -u origin main
```

If Git asks for credentials, the password is a personal access token, not your GitHub password (Settings, Developer settings, Personal access tokens, scope `repo`).

## 3. Topics

On the repository page, the gear next to **About**, then **Topics**:

```
home-assistant  lovelace  lovelace-card  hacs  weather  rain-gauge  wind
```

## 4. Release

HACS recognises versions through releases. A tag alone is not enough.

```bash
git tag v1.2.0
git push origin v1.2.0
```

Then on GitHub under **Releases**, **Draft a new release**: choose the tag `v1.2.0`, title `v1.2.0`, and copy the description from `CHANGELOG.md`.

## 5. Add to HACS

1. Open HACS, three-dot menu, Custom repositories
2. Repository: `https://github.com/Lutarym/Outdoor-Klima-by-Lutarym`, category: **Dashboard**
3. Search for the card and download it
4. Reload the browser without cache

## 6. Later updates

Raise the version in `dist/outdoor-klima-by-lutarym.js` (header and `VERSION`), in all README files and in `CHANGELOG.md`. Then:

```bash
git add .
git commit -m "vX.Y.Z"
git push
git tag vX.Y.Z
git push origin vX.Y.Z
```

Then create a new release for the tag as in section 4.
