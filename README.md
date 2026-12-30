# Weather Card by Lutarym

Version 2.0.0

**English** · [Deutsch](README.de.md) · [Français](README.fr.md) · [日本語](README.ja.md)

![Screenshot of the card](https://raw.githubusercontent.com/Lutarym/Weather-Card-by-Lutarym/main/docs/screenshot-en.png)

![New views in different weather](https://raw.githubusercontent.com/Lutarym/Weather-Card-by-Lutarym/main/docs/views-en.png)

![History of the outdoor temperature over one year](https://raw.githubusercontent.com/Lutarym/Weather-Card-by-Lutarym/main/docs/history-en.png)

![Monthly rain totals of several years compared](https://raw.githubusercontent.com/Lutarym/Weather-Card-by-Lutarym/main/docs/years-en.png)

Lovelace card for Home Assistant that shows outdoor temperature, humidity, air pressure, rain and wind as an animated scene.

The scene moves with the measured values: rain falls harder, the water rises, trees and drops lean with the wind.

## Features

- Fifteen views in one card. Tapping or swiping switches the view, after 60 seconds the main view comes back. You choose which views take part
- Climate ring (`ring`, main view): round scene, blue ring for humidity, yellow arrow for the wind direction, water level for the rain amount
- Forecast (`forecast`): the next 24 hours with temperature, feels-like temperature (dashed), rain and wind. Tapping a value shows the forecast hour by hour
- Through the window (`window`): drops run down the pane, it mists up from about 62 % humidity, frost patterns grow below freezing
- Day landscape (`day`): the past 24 hours, with a hill for the temperature, bars for the rain per hour, a dotted line for the air pressure and arrows for the wind
- Real sky (`sky`): clouds, light, rain and snow are computed live
- Colour flow (`flow`): the temperature sets the colours, the wind the speed, rain looks like ribbed glass
- Wind stream (`stream`): glowing trails show direction and strength of the wind, their colour is the temperature
- Tiles (`tiles`): one animated tile per value, light by day and dark at night
- Big number (`digit`): rain bounces off the temperature, snow settles on it, the rain amount fills it with water
- Miniature island (`isle`): a small rotating 3D world. The lake rises with the rain amount
- Weather map (`map`): fine lines like a printed weather map, closer together at low pressure. H and L follow the pressure (limit 1013 hPa). The lines are decoration, not measured isobars
- Sun path (`sunpath`): the sun moves with the time of day, with temperature and rain for the next 12 hours below. Without a forecast it shows the last 12 hours
- Moody cloud (`cloud`): laughs, cries, shivers or wears sunglasses, depending on the weather
- Pixel game (`pixel`): a hare runs as fast as the wind blows and sleeps at night
- Droplet gang (`gang`): the more rain in a day, the more droplets crowd the card. In frost they turn into snowballs
- Air pressure with its tendency over 3 hours: the arrow points up or down from a change of 1 hPa
- Rain amount in l/m² and precipitation in mm/h (1 mm of rain is 1 litre per square metre)
- Wind as speed, direction, gusts and Beaufort force
- Rain gauge and wind gauge are optional. A weather entity can stand in for missing sensors
- Tapping a value opens its history: 24 hours, 3 days, 7 days, 1 month, 3 months, 6 months or 1 year
- Compare years: the history also shows up to 8 calendar years side by side, month by month, as average or as rain total. Each year can be shown or hidden, and there is a table
- Day, dusk and night follow the real position of the sun at the location set in Home Assistant. The sun stands lower in winter than in summer
- The landscape follows the month: bare trees in winter, fresh green in spring, coloured leaves in autumn
- Visual editor, demo mode, English, German, French and Japanese
- No third-party libraries and no internet connection needed. The animation pauses out of view and stands still with the system setting “reduce motion”

## Requirements

- Home Assistant 2024.11.0 or newer
- Sensors for temperature, humidity, rain and wind, or a weather entity
- For the day landscape: the sensors must be recorded by the recorder

## Installation

### HACS

1. Open HACS, three-dot menu, Custom repositories
2. Repository: `https://github.com/Lutarym/Weather-Card-by-Lutarym`, category: **Dashboard**
3. Search for the card and download it
4. Reload the browser without cache

### Manual

1. Take `weather-card-by-lutarym.js` from the folder `dist`
2. Copy it to `<config>/www/`
3. Settings, Dashboards, three-dot menu, Resources, Add resource
4. URL `/local/weather-card-by-lutarym.js`, type **JavaScript module**

## Configuration

The easiest way is the visual editor.

### Example in YAML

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

### With a weather entity only

```yaml
type: custom:weather-card-by-lutarym
weather: weather.home
```

### Options

| Option | Default | Meaning |
|---|---|---|
| `view` | `ring` | Main view: `ring`, `forecast`, `window`, `day`, `sky`, `flow`, `stream`, `tiles`, `digit`, `isle`, `map`, `sunpath`, `cloud`, `pixel`, `gang` |
| `views` |  | List of the views that tapping shows, for example `[sky, tiles]`. The main view is always included. Empty = all |
| `temperature` |  | Outdoor temperature |
| `humidity` |  | Humidity |
| `pressure` |  | Air pressure, shown in hPa. The card shows the value of the sensor and does not convert it to sea level |
| `weather` |  | Weather entity. Provides the forecast and stands in for missing sensors for temperature, humidity, air pressure and wind |
| `rain` |  | Rain sensor that only reports yes or no (`binary_sensor`) |
| `rain_total` |  | Rain amount in mm or l/m² |
| `rain_total_mode` | `day` | `day`: amount since midnight. `counter`: running counter, the card works out the amount for today |
| `rain_rate` |  | Precipitation per hour |
| `wind_speed` |  | Wind speed |
| `wind_gust` |  | Gusts |
| `wind_direction` |  | Wind direction in degrees or as a compass point (for example `SW`) |
| `wind_unit` | `km/h` | Unit shown: `km/h`, `m/s`, `kn` or `mph` |
| `language` | `auto` | `auto`, `en`, `de`, `fr` or `ja` |
| `show_forecast` | `true` | Shows the forecast at the bottom of the climate ring. Needs a card height of at least 260 pixels |
| `tap_switch` | `true` | Tapping switches the view |
| `return_after` | `60` | Seconds until the main view returns, 0 = never |
| `height` | automatic | Fixed height in pixels |
| `demo` | `false` | Changing sample weather, without sensors |

### Where the rain values come from

- **Per hour:** `rain_rate`. Without it, the increase of `rain_total` in the last hour. Without both, the hourly forecast of `weather`, marked with “~”
- **Today:** `rain_total`. Without it, calculated from `rain_rate` since midnight, marked with “~”. Without both, “–” is shown
- **Day landscape:** shows the sum of the past 24 hours, not the amount since midnight
- **Scene:** with `rain_total` only, the rain in the picture follows the last 30 minutes, so it stops sooner than the hourly value
- **Forecast:** hourly values of the entity in `weather`. If it is empty, the card uses the first weather entity with an hourly forecast. If there are daily values only, it shows those. If the service does not supply a feels-like temperature, the card works it out from temperature, humidity and wind (Steadman formula of the Australian weather service)
- **History:** up to 24 hours from the recorder, longer ranges from the long-term statistics. These exist only for sensors with a `state_class`, and only from the day Home Assistant started recording them. Other sensors and the weather entity show what the recorder still holds (10 days by default)
- **Netatmo:** choose “Precipitation today” for `rain_total` and leave `rain_rate` empty. The sensor “Precipitation” only reports the latest measuring interval and is not a value per hour. “Precipitation last hour” suits `rain_rate`, but is disabled in Home Assistant by default

## License

GNU General Public License v3.0, see [LICENSE](LICENSE).
