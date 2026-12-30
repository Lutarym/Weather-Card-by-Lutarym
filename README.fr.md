# Weather Card by Lutarym

Version 2.0.0

[English](README.md) · [Deutsch](README.de.md) · **Français** · [日本語](README.ja.md)

![Capture d’écran de la carte](https://raw.githubusercontent.com/Lutarym/Weather-Card-by-Lutarym/main/docs/screenshot-fr.png)

![Nouvelles vues par différents temps](https://raw.githubusercontent.com/Lutarym/Weather-Card-by-Lutarym/main/docs/views-fr.png)

![Historique de la température extérieure sur un an](https://raw.githubusercontent.com/Lutarym/Weather-Card-by-Lutarym/main/docs/history-fr.png)

![Comparaison des totaux de pluie mensuels sur plusieurs années](https://raw.githubusercontent.com/Lutarym/Weather-Card-by-Lutarym/main/docs/years-fr.png)

Carte Lovelace pour Home Assistant qui affiche la température extérieure, l’humidité, la pression, la pluie et le vent sous forme de scène animée.

La scène suit les valeurs mesurées : la pluie s’intensifie, l’eau monte, les arbres et les gouttes penchent avec le vent.

## Fonctions

- Quinze vues dans une seule carte. Toucher ou balayer change de vue, la vue principale revient après 60 secondes. Les vues à afficher sont au choix
- Anneau climatique (`ring`, vue principale) : scène ronde, anneau bleu pour l’humidité, flèche jaune pour la direction du vent, niveau d’eau pour la quantité de pluie
- Prévisions (`forecast`) : les prochaines 24 heures avec température, température ressentie (en pointillés), pluie et vent. Toucher une valeur montre les prévisions heure par heure
- À travers la vitre (`window`) : les gouttes coulent sur la vitre, elle s’embue à partir d’environ 62 % d’humidité, du givre apparaît en cas de gel
- Paysage du jour (`day`) : les dernières 24 heures, avec une colline pour la température, des barres pour la pluie par heure, une ligne pointillée pour la pression et des flèches pour le vent
- Ciel réel (`sky`) : nuages, lumière, pluie et neige sont calculés en continu
- Flux de couleurs (`flow`) : la température choisit les couleurs, le vent la vitesse, la pluie ressemble à du verre cannelé
- Courants de vent (`stream`) : des traînées lumineuses montrent la direction et la force du vent, leur couleur est la température
- Tuiles (`tiles`) : une tuile animée par valeur, claire le jour et sombre la nuit
- Grand chiffre (`digit`) : la pluie rebondit sur la température, la neige s’y dépose, la quantité de pluie la remplit d’eau
- Île miniature (`isle`) : un petit monde en 3D qui tourne. Le lac monte avec la quantité de pluie
- Carte météo (`map`) : des lignes fines comme sur une carte imprimée, plus serrées en basse pression. A et D suivent la pression (limite 1013 hPa). Les lignes sont décoratives, ce ne sont pas des isobares mesurées
- Course du soleil (`sunpath`) : le soleil avance avec l’heure, avec dessous la température et la pluie des 12 prochaines heures. Sans prévisions, ce sont les 12 dernières heures
- Nuage lunatique (`cloud`) : il rit, pleure, grelotte ou porte des lunettes de soleil selon la météo
- Jeu en pixels (`pixel`) : un lièvre court aussi vite que le vent souffle et dort la nuit
- Bande de gouttes (`gang`) : plus il pleut dans la journée, plus les gouttes se bousculent. En cas de gel, elles deviennent des boules de neige
- Pression atmosphérique avec tendance sur 3 heures : la flèche monte ou descend à partir d’une variation de 1 hPa
- Quantité de pluie en l/m² et précipitations en mm/h (1 mm de pluie correspond à 1 litre par mètre carré)
- Vent en vitesse, direction, rafales et force Beaufort
- Pluviomètre et anémomètre facultatifs. Une entité météo peut remplacer les capteurs manquants
- Toucher une valeur ouvre son historique : 24 heures, 3 jours, 7 jours, 1 mois, 3 mois, 6 mois ou 1 an
- Comparaison des années : l’historique montre aussi jusqu’à 8 années civiles côte à côte, mois par mois, en moyenne ou en total de pluie. Chaque année peut être affichée ou masquée, et un tableau est disponible
- Le jour, le crépuscule et la nuit suivent la position réelle du soleil au lieu défini dans Home Assistant. Le soleil est plus bas en hiver qu’en été
- Le paysage suit le mois : arbres nus en hiver, vert tendre au printemps, feuilles colorées en automne
- Éditeur visuel, mode démo, anglais, allemand, français et japonais
- Aucune bibliothèque tierce, aucune connexion internet nécessaire. L’animation se met en pause hors de l’écran et reste fixe avec le réglage système « réduire les animations »

## Prérequis

- Home Assistant 2024.11.0 ou plus récent
- Des capteurs de température, d’humidité, de pluie et de vent, ou une entité météo
- Pour le paysage du jour : les capteurs doivent être enregistrés par le recorder

## Installation

### HACS

1. Ouvrir HACS, menu à trois points, Dépôts personnalisés
2. Dépôt : `https://github.com/Lutarym/Weather-Card-by-Lutarym`, catégorie : **Dashboard**
3. Rechercher la carte et la télécharger
4. Recharger le navigateur sans cache

### Manuelle

1. Prendre `weather-card-by-lutarym.js` dans le dossier `dist`
2. Le copier dans `<config>/www/`
3. Paramètres, Tableaux de bord, menu à trois points, Ressources, Ajouter une ressource
4. URL `/local/weather-card-by-lutarym.js`, type **Module JavaScript**

## Configuration

Le plus simple est d’utiliser l’éditeur visuel.

### Exemple en YAML

```yaml
type: custom:weather-card-by-lutarym
view: ring
temperature: sensor.outdoor_temperature
humidity: sensor.outdoor_humidity
pressure: sensor.air_pressure
rain_total: sensor.rain_today
rain_rate: sensor.rain_rate
wind_speed: sensor.wind_speed
wind_gust: sensor.wind_gust
wind_direction: sensor.wind_direction
```

### Avec une entité météo seulement

```yaml
type: custom:weather-card-by-lutarym
weather: weather.home
```

### Options

| Option | Défaut | Signification |
|---|---|---|
| `view` | `ring` | Vue principale : `ring`, `forecast`, `window`, `day`, `sky`, `flow`, `stream`, `tiles`, `digit`, `isle`, `map`, `sunpath`, `cloud`, `pixel`, `gang` |
| `views` |  | Liste des vues affichées au toucher, par exemple `[sky, tiles]`. La vue principale est toujours incluse. Vide = toutes |
| `temperature` |  | Température extérieure |
| `humidity` |  | Humidité |
| `pressure` |  | Pression atmosphérique, affichée en hPa. La carte montre la valeur du capteur sans la convertir au niveau de la mer |
| `weather` |  | Entité météo. Fournit les prévisions et remplace les capteurs manquants pour la température, l’humidité, la pression et le vent |
| `rain` |  | Détecteur de pluie qui indique seulement oui ou non (`binary_sensor`) |
| `rain_total` |  | Quantité de pluie en mm ou l/m² |
| `rain_total_mode` | `day` | `day` : quantité depuis minuit. `counter` : compteur continu, la carte calcule la quantité du jour |
| `rain_rate` |  | Précipitations par heure |
| `wind_speed` |  | Vitesse du vent |
| `wind_gust` |  | Rafales |
| `wind_direction` |  | Direction du vent en degrés ou en point cardinal (par exemple `SW`) |
| `wind_unit` | `km/h` | Unité affichée : `km/h`, `m/s`, `kn` ou `mph` |
| `language` | `auto` | `auto`, `en`, `de`, `fr` ou `ja` |
| `show_forecast` | `true` | Affiche les prévisions en bas de l’anneau climatique. La carte doit mesurer au moins 260 pixels de haut |
| `tap_switch` | `true` | Toucher change de vue |
| `return_after` | `60` | Secondes avant le retour à la vue principale, 0 = jamais |
| `height` | automatique | Hauteur fixe en pixels |
| `demo` | `false` | Météo d’exemple changeante, sans capteurs |

### Origine des valeurs de pluie

- **Par heure :** `rain_rate`. À défaut, l’augmentation de `rain_total` pendant la dernière heure. Sans les deux, la prévision horaire de `weather`, signalée par « env. »
- **Aujourd’hui :** `rain_total`. À défaut, calcul à partir de `rain_rate` depuis minuit, signalé par « env. ». Sans les deux, « – » s’affiche
- **Paysage du jour :** affiche la somme des dernières 24 heures, pas la quantité depuis minuit
- **Scène :** avec `rain_total` seul, la pluie à l’image suit les 30 dernières minutes et s’arrête donc avant la valeur horaire
- **Prévisions :** valeurs horaires de l’entité dans `weather`. Si elle est vide, la carte prend la première entité météo avec des prévisions horaires. S’il n’existe que des valeurs journalières, elle les affiche. Si le service ne fournit pas de température ressentie, la carte la calcule à partir de la température, de l’humidité et du vent (formule de Steadman, utilisée par le service météo australien)
- **Historique :** jusqu’à 24 heures depuis le recorder, au-delà depuis les statistiques à long terme. Elles n’existent que pour les capteurs avec `state_class`, à partir du jour où Home Assistant les enregistre. Les autres capteurs et l’entité météo montrent ce que le recorder conserve encore (10 jours par défaut)
- **Netatmo :** choisir la quantité du jour (« Precipitation today ») pour `rain_total` et laisser `rain_rate` vide. Le capteur « Precipitation » n’indique que le dernier intervalle de mesure, pas une valeur par heure. Celui de la dernière heure (« Precipitation last hour ») convient à `rain_rate`, mais il est désactivé par défaut dans Home Assistant

## Licence

GNU General Public License v3.0, voir [LICENSE](LICENSE).
