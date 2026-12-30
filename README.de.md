# Weather Card by Lutarym

Version 2.0.0

[English](README.md) · **Deutsch** · [Français](README.fr.md) · [日本語](README.ja.md)

![Bildschirmfoto der Karte](https://raw.githubusercontent.com/Lutarym/Weather-Card-by-Lutarym/main/docs/screenshot-de.png)

![Neue Ansichten bei verschiedenem Wetter](https://raw.githubusercontent.com/Lutarym/Weather-Card-by-Lutarym/main/docs/views-de.png)

![Verlauf der Außentemperatur über ein Jahr](https://raw.githubusercontent.com/Lutarym/Weather-Card-by-Lutarym/main/docs/history-de.png)

![Regensummen mehrerer Jahre im Vergleich, Monat für Monat](https://raw.githubusercontent.com/Lutarym/Weather-Card-by-Lutarym/main/docs/years-de.png)

Lovelace Karte für Home Assistant. Sie zeigt Außentemperatur, Luftfeuchtigkeit, Luftdruck, Regen und Wind als animierte Szene.

Die Szene bewegt sich mit den Messwerten: Regen fällt dichter, das Wasser steigt, Bäume und Tropfen neigen sich im Wind.

## Funktionen

- Fünfzehn Ansichten in einer Karte. Antippen oder Wischen wechselt die Ansicht, nach 60 Sekunden kommt die Hauptansicht zurück. Welche Ansichten dabei sind, ist wählbar
- Klimaring (`ring`, Hauptansicht): runde Szene, blauer Ring für die Luftfeuchtigkeit, gelber Pfeil für die Windrichtung, Wasserstand für die Regenmenge
- Vorhersage (`forecast`): die nächsten 24 Stunden mit Temperatur, gefühlter Temperatur (gestrichelt), Regen und Wind. Antippen eines Werts zeigt die Vorhersage Stunde für Stunde
- Blick durchs Fenster (`window`): Tropfen laufen über die Scheibe, sie beschlägt ab etwa 62 % Luftfeuchtigkeit, bei Frost wachsen Eisblumen
- Tageslandschaft (`day`): die letzten 24 Stunden, mit einem Hügel für die Temperatur, Balken für den Regen je Stunde, einer gepunkteten Linie für den Luftdruck und Pfeilen für den Wind
- Echter Himmel (`sky`): Wolken, Licht, Regen und Schnee werden laufend berechnet
- Farbfluss (`flow`): Die Temperatur bestimmt die Farben, der Wind das Tempo, Regen wirkt wie geriffeltes Glas
- Windströmung (`stream`): Leuchtende Spuren zeigen Richtung und Stärke des Windes, ihre Farbe ist die Temperatur
- Kacheln (`tiles`): eine animierte Kachel je Messwert, tagsüber hell, nachts dunkel
- Große Ziffer (`digit`): Regen prallt an der Temperatur ab, Schnee bleibt darauf liegen, die Regenmenge füllt sie mit Wasser
- Miniaturinsel (`isle`): eine kleine 3D-Welt, die sich dreht. Der See steigt mit der Regenmenge
- Wetterkarte (`map`): feine Linien wie auf einer gedruckten Wetterkarte, bei tiefem Druck dichter. H und T richten sich nach dem Luftdruck (Grenze 1013 hPa). Die Linien sind Schmuck, keine gemessenen Isobaren
- Sonnenbahn (`sunpath`): Die Sonne wandert mit der Tageszeit, darunter stehen Temperatur und Regen der nächsten 12 Stunden. Ohne Vorhersage sind es die letzten 12 Stunden
- Launische Wolke (`cloud`): lacht, weint, bibbert oder trägt Sonnenbrille, je nach Wetter
- Pixelspiel (`pixel`): Ein Hase läuft so schnell, wie der Wind weht, und schläft nachts
- Tropfenbande (`gang`): Je mehr Regen am Tag, desto mehr Tropfen drängeln sich in der Karte. Bei Frost werden sie zu Schneebällen
- Luftdruck mit Tendenz über 3 Stunden: Ab 1 hPa Änderung zeigt der Pfeil nach oben oder unten
- Regenmenge in l/m² und Niederschlag in mm/h (1 mm Regen ist 1 Liter pro Quadratmeter)
- Wind als Geschwindigkeit, Richtung, Böen und Windstärke nach Beaufort
- Regenmesser und Windmesser sind optional. Eine Wetter-Entität kann fehlende Sensoren ersetzen
- Antippen eines Werts öffnet seinen Verlauf: 24 Stunden, 3 Tage, 7 Tage, 1 Monat, 3 Monate, 6 Monate oder 1 Jahr
- Jahresvergleich: Der Verlauf stellt bis zu 8 Kalenderjahre Monat für Monat nebeneinander, als Mittelwert oder als Regensumme. Jedes Jahr lässt sich ein- und ausblenden, dazu gibt es eine Tabelle
- Tag, Dämmerung und Nacht folgen dem echten Sonnenstand am Ort, der in Home Assistant eingestellt ist. Im Winter steht die Sonne tiefer als im Sommer
- Die Landschaft passt zum Monat: kahle Bäume im Winter, frisches Grün im Frühling, buntes Laub im Herbst
- Visueller Editor, Demomodus, Englisch, Deutsch, Französisch und Japanisch
- Keine fremden Bibliotheken, keine Internetverbindung nötig. Außerhalb des sichtbaren Bereichs pausiert die Animation, bei der Systemeinstellung „Bewegung reduzieren“ steht sie still

## Voraussetzungen

- Home Assistant 2024.11.0 oder neuer
- Sensoren für Temperatur, Luftfeuchtigkeit, Regen und Wind oder eine Wetter-Entität
- Für die Tageslandschaft: Der Recorder muss die Sensoren aufzeichnen

## Installation

### HACS

1. HACS öffnen, Menü mit den drei Punkten, Benutzerdefinierte Repositories
2. Repository: `https://github.com/Lutarym/Weather-Card-by-Lutarym`, Kategorie: **Dashboard**
3. Nach der Karte suchen und herunterladen
4. Browser ohne Cache neu laden

### Manuell

1. `weather-card-by-lutarym.js` aus dem Ordner `dist` nehmen
2. Nach `<config>/www/` kopieren
3. Einstellungen, Dashboards, Menü mit den drei Punkten, Ressourcen, Ressource hinzufügen
4. URL `/local/weather-card-by-lutarym.js`, Typ **JavaScript-Modul**

## Konfiguration

Am einfachsten über den visuellen Editor.

### Beispiel in YAML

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

### Nur mit einer Wetter-Entität

```yaml
type: custom:weather-card-by-lutarym
weather: weather.home
```

### Optionen

| Option | Standard | Bedeutung |
|---|---|---|
| `view` | `ring` | Hauptansicht: `ring`, `forecast`, `window`, `day`, `sky`, `flow`, `stream`, `tiles`, `digit`, `isle`, `map`, `sunpath`, `cloud`, `pixel`, `gang` |
| `views` |  | Liste der Ansichten, die beim Antippen erscheinen, zum Beispiel `[sky, tiles]`. Die Hauptansicht ist immer dabei. Leer = alle |
| `temperature` |  | Außentemperatur |
| `humidity` |  | Luftfeuchtigkeit |
| `pressure` |  | Luftdruck, Anzeige in hPa. Die Karte zeigt den Wert des Sensors und rechnet ihn nicht auf Meereshöhe um |
| `weather` |  | Wetter-Entität. Liefert die Vorhersage und ersetzt fehlende Sensoren für Temperatur, Luftfeuchtigkeit, Luftdruck und Wind |
| `rain` |  | Regensensor, der nur ja oder nein meldet (`binary_sensor`) |
| `rain_total` |  | Regenmenge in mm oder l/m² |
| `rain_total_mode` | `day` | `day`: Menge seit Mitternacht. `counter`: fortlaufender Zähler, die Karte rechnet die heutige Menge aus |
| `rain_rate` |  | Niederschlag pro Stunde |
| `wind_speed` |  | Windgeschwindigkeit |
| `wind_gust` |  | Böen |
| `wind_direction` |  | Windrichtung in Grad oder als Himmelsrichtung (zum Beispiel `SW`) |
| `wind_unit` | `km/h` | Einheit der Anzeige: `km/h`, `m/s`, `kn` oder `mph` |
| `language` | `auto` | `auto`, `en`, `de`, `fr` oder `ja` |
| `show_forecast` | `true` | Zeigt die Vorhersage unten im Klimaring. Braucht mindestens 260 Pixel Kartenhöhe |
| `tap_switch` | `true` | Antippen wechselt die Ansicht |
| `return_after` | `60` | Sekunden bis zur Rückkehr zur Hauptansicht, 0 = nie |
| `height` | automatisch | Feste Höhe in Pixel |
| `demo` | `false` | Wechselndes Beispielwetter, ohne Sensoren |

### Woher die Regenwerte kommen

- **Pro Stunde:** `rain_rate`. Fehlt er, der Zuwachs von `rain_total` in der letzten Stunde. Fehlen beide, die stündliche Vorhersage von `weather`, gekennzeichnet mit „ca.“
- **Heute:** `rain_total`. Fehlt er, aus `rain_rate` seit Mitternacht berechnet, gekennzeichnet mit „ca.“. Fehlen beide, steht dort „–“
- **Tageslandschaft:** zeigt die Summe der letzten 24 Stunden, nicht die Menge seit Mitternacht
- **Szene:** Gibt es nur `rain_total`, richtet sich der Regen im Bild nach den letzten 30 Minuten und hört damit früher auf als der Stundenwert
- **Vorhersage:** Stundenwerte der Entität in `weather`. Ist sie leer, nimmt die Karte die erste Wetter-Entität mit stündlicher Vorhersage. Gibt es nur Tageswerte, zeigt sie diese. Liefert der Dienst keine gefühlte Temperatur, berechnet die Karte sie aus Temperatur, Luftfeuchtigkeit und Wind (Formel nach Steadman, wie beim australischen Wetterdienst)
- **Verlauf:** bis 24 Stunden aus dem Recorder, darüber aus der Langzeitstatistik. Diese gibt es nur für Sensoren mit `state_class` und erst ab dem Tag, an dem Home Assistant sie aufzeichnet. Andere Sensoren und die Wetter-Entität zeigen, was der Recorder noch enthält (ab Werk 10 Tage)
- **Netatmo:** Für `rain_total` „Niederschlagsmenge heute“ wählen und `rain_rate` leer lassen. Der Sensor „Niederschlagsmenge“ meldet nur das letzte Messintervall und ist kein Wert pro Stunde. Der Sensor für die letzte Stunde passt zu `rain_rate`, ist in Home Assistant aber ab Werk deaktiviert

## Lizenz

GNU General Public License v3.0, siehe [LICENSE](LICENSE).
