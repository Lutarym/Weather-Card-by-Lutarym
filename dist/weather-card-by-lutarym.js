/**
 * weather-card-by-lutarym.js
 * Version 1.8.0
 * Lovelace Custom Card für Home Assistant: Außenklima als animierte Szene.
 *
 * Ansichten: ring (Klimaring, Standard), window (Blick durchs Fenster),
 * day (Tageslandschaft der letzten 24 Stunden).
 * Sprachen: Englisch, Deutsch, Französisch, Japanisch
 * Einrichtung und alle Optionen: siehe README.md
 * Lizenz: GPL-3.0
 */
(() => {
const VERSION = '1.8.0';
const TAG = 'weather-card-by-lutarym';
const OLD_TAG = 'outdoor-klima-by-lutarym';
const VIEWS = ['ring', 'forecast', 'window', 'day'];
const HOUR = 3600e3;
const HISTORY_MS = 10 * 60e3;

/* ================================================================== *
 *  Texte
 * ================================================================== */
const I18N = {
  de: {
    today1: 'Heute', tomorrow: 'Morgen', fcShort: 'Vorhersage 24 h', f_show_forecast: 'Vorhersage im Klimaring zeigen',
    forecast: 'Vorhersage', fc: 'Vorhersage 24 Stunden', fcHead: 'Nächste 24 Stunden', feels: 'gefühlt', to: 'bis', fcRain: 'l/m² Regen', noFc: 'Keine Vorhersage. Bitte eine Wetter-Entität einrichten', fcLoad: 'Vorhersage wird geladen', fcNote: 'Gestrichelt: gefühlte Temperatur.',
    t_t: 'Außentemperatur', t_h: 'Luftfeuchtigkeit', t_p: 'Luftdruck', t_w: 'Wind', t_s: 'Regenmenge', t_r: 'Niederschlag pro Stunde',
    h24: '24 Stunden', d3: '3 Tage', d7: '7 Tage', m1: '1 Monat', m3: '3 Monate', m6: '6 Monate', y1: '1 Jahr', cmp: 'Jahresvergleich', table: 'Tabelle', from: 'ab', toDate: 'bis heute', cmpLine: 'Mittelwert je Monat. Tippe auf ein Jahr, um es ein- oder auszublenden.', cmpRain: 'Summe je Monat. Tippe auf ein Jahr, um es ein- oder auszublenden.', cmpOne: 'Bisher gibt es nur Daten aus einem Jahr.', close: 'Schließen', more: 'Details in Home Assistant',
    min: 'Minimum', mean: 'Mittelwert', max: 'Maximum', total: 'Summe', maxHour: 'regenreichste Stunde', max3h: 'regenreichste 3 Stunden', maxDay: 'regenreichster Tag', maxWeek: 'regenreichste Woche', maxMonth: 'regenreichster Monat',
    band: 'Linie: Mittelwert. Fläche: Minimum bis Maximum.', bandGust: 'Linie: Mittelwert. Fläche: Minimum bis zur stärksten Böe.', since: 'Daten erst ab', failed: 'Der Verlauf konnte nicht geladen werden',
    today: 'l/m² heute', in24: 'l/m² in 24 h', rate: 'mm/h', hum: 'Luftfeuchtigkeit', bft: 'Windstärke', gust: 'Böen', approx: 'ca. ',
    ago24: 'vor 24 h', ago12: 'vor 12 h', now: 'jetzt', noHist: 'Kein Verlauf verfügbar', loading: 'Verlauf wird geladen',
    setup: 'Bitte im Editor Entitäten auswählen', next: 'Nächste Ansicht', rain: 'Regen', dry: 'trocken',
    ring: 'Klimaring', window: 'Blick durchs Fenster', day: 'Tageslandschaft',
    card: ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'],
    f_view: 'Hauptansicht', f_tap_switch: 'Antippen wechselt die Ansicht', f_return_after: 'Zurück zur Hauptansicht nach (Sekunden, 0 = nie)',
    f_temperature: 'Außentemperatur', f_humidity: 'Luftfeuchtigkeit', f_pressure: 'Luftdruck', up: 'steigend', flat: 'gleichbleibend', down: 'fallend', f_weather: 'Wetter-Entität für die Vorhersage',
    f_rain: 'Regensensor (Regen ja/nein)', f_rain_rate: 'Niederschlag pro Stunde', f_rain_total: 'Regenmenge', f_rain_total_mode: 'Die Regenmenge ist',
    f_wind_speed: 'Windgeschwindigkeit', f_wind_gust: 'Böen', f_wind_direction: 'Windrichtung', f_wind_unit: 'Einheit für Wind',
    f_height: 'Feste Höhe in Pixel (leer = automatisch)', f_demo: 'Demo mit Beispielwetter', f_language: 'Sprache der Karte', auto: 'Automatisch',
    s_base: 'Grundwerte', s_rain: 'Regenmesser (optional)', s_wind: 'Wind und Windmesser', s_look: 'Darstellung',
    m_day: 'die Menge seit Mitternacht', m_counter: 'ein fortlaufender Zähler',
    h_weather: 'Hier die Wetter-Entität wählen, auch wenn alle Sensoren eingetragen sind. Leer: Die Karte nimmt die erste, die eine Vorhersage liefert. Fehlende Sensoren für Temperatur, Luftfeuchtigkeit, Luftdruck und Wind ersetzt sie ebenfalls.',
    h_wind_speed: 'Erwartet eine Geschwindigkeit, zum Beispiel in km/h. Manche Geräte nennen sie „Windstärke“. Die Windstärke nach Beaufort berechnet die Karte daraus.',
    h_rain_total: 'Netatmo: „Niederschlagsmenge heute“ wählen.',
    h_rain_rate: 'Leer lassen, wenn es nur eine Regenmenge gibt: Dann zählt der Zuwachs der letzten Stunde.',
  },
  en: {
    today1: 'Today', tomorrow: 'Tomorrow', fcShort: 'Forecast 24 h', f_show_forecast: 'Show the forecast in the climate ring',
    forecast: 'Forecast', fc: 'Forecast 24 hours', fcHead: 'Next 24 hours', feels: 'feels like', to: 'to', fcRain: 'l/m² rain', noFc: 'No forecast. Please set up a weather entity', fcLoad: 'Loading forecast', fcNote: 'Dashed: feels-like temperature.',
    t_t: 'Outdoor temperature', t_h: 'Humidity', t_p: 'Air pressure', t_w: 'Wind', t_s: 'Rain amount', t_r: 'Precipitation per hour',
    h24: '24 hours', d3: '3 days', d7: '7 days', m1: '1 month', m3: '3 months', m6: '6 months', y1: '1 year', cmp: 'Compare years', table: 'Table', from: 'from', toDate: 'to date', cmpLine: 'Average per month. Tap a year to show or hide it.', cmpRain: 'Total per month. Tap a year to show or hide it.', cmpOne: 'So far there is data from one year only.', close: 'Close', more: 'Details in Home Assistant',
    min: 'Minimum', mean: 'Average', max: 'Maximum', total: 'Total', maxHour: 'wettest hour', max3h: 'wettest 3 hours', maxDay: 'wettest day', maxWeek: 'wettest week', maxMonth: 'wettest month',
    band: 'Line: average. Area: minimum to maximum.', bandGust: 'Line: average. Area: minimum to strongest gust.', since: 'Data only since', failed: 'The history could not be loaded',
    today: 'l/m² today', in24: 'l/m² in 24 h', rate: 'mm/h', hum: 'humidity', bft: 'Force', gust: 'gusts', approx: '~',
    ago24: '24 h ago', ago12: '12 h ago', now: 'now', noHist: 'No history available', loading: 'Loading history',
    setup: 'Please choose entities in the editor', next: 'Next view', rain: 'Rain', dry: 'dry',
    ring: 'Climate ring', window: 'Through the window', day: 'Day landscape',
    card: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'],
    f_view: 'Main view', f_tap_switch: 'Tap switches the view', f_return_after: 'Back to the main view after (seconds, 0 = never)',
    f_temperature: 'Outdoor temperature', f_humidity: 'Humidity', f_pressure: 'Air pressure', up: 'rising', flat: 'steady', down: 'falling', f_weather: 'Weather entity for the forecast',
    f_rain: 'Rain sensor (rain yes/no)', f_rain_rate: 'Precipitation per hour', f_rain_total: 'Rain amount', f_rain_total_mode: 'The rain amount is',
    f_wind_speed: 'Wind speed', f_wind_gust: 'Gusts', f_wind_direction: 'Wind direction', f_wind_unit: 'Unit for wind',
    f_height: 'Fixed height in pixels (empty = automatic)', f_demo: 'Demo with sample weather', f_language: 'Card language', auto: 'Automatic',
    s_base: 'Basic values', s_rain: 'Rain gauge (optional)', s_wind: 'Wind and wind gauge', s_look: 'Display',
    m_day: 'the amount since midnight', m_counter: 'a running counter',
    h_weather: 'Choose the weather entity here even if all sensors are set. Empty: the card takes the first one that supplies a forecast. It also stands in for missing temperature, humidity, air pressure and wind sensors.',
    h_wind_speed: 'Expects a speed, for example in km/h. The card works out the Beaufort force from it.',
    h_rain_total: 'Netatmo: choose “Precipitation today”.',
    h_rain_rate: 'Leave empty if there is only a rain amount: the increase of the last hour is used then.',
  },
  fr: {
    today1: 'Aujourd’hui', tomorrow: 'Demain', fcShort: 'Prévisions 24 h', f_show_forecast: 'Afficher les prévisions dans l’anneau climatique',
    forecast: 'Prévisions', fc: 'Prévisions 24 heures', fcHead: 'Prochaines 24 heures', feels: 'ressenti', to: 'à', fcRain: 'l/m² de pluie', noFc: 'Pas de prévisions. Configurer une entité météo', fcLoad: 'Chargement des prévisions', fcNote: 'En pointillés : température ressentie.',
    t_t: 'Température extérieure', t_h: 'Humidité', t_p: 'Pression atmosphérique', t_w: 'Vent', t_s: 'Quantité de pluie', t_r: 'Précipitations par heure',
    h24: '24 heures', d3: '3 jours', d7: '7 jours', m1: '1 mois', m3: '3 mois', m6: '6 mois', y1: '1 an', cmp: 'Comparer les années', table: 'Tableau', from: 'dès le', toDate: 'à ce jour', cmpLine: 'Moyenne par mois. Toucher une année pour l’afficher ou la masquer.', cmpRain: 'Total par mois. Toucher une année pour l’afficher ou la masquer.', cmpOne: 'Pour l’instant, il n’y a des données que pour une seule année.', close: 'Fermer', more: 'Détails dans Home Assistant',
    min: 'Minimum', mean: 'Moyenne', max: 'Maximum', total: 'Total', maxHour: 'heure la plus pluvieuse', max3h: '3 heures les plus pluvieuses', maxDay: 'jour le plus pluvieux', maxWeek: 'semaine la plus pluvieuse', maxMonth: 'mois le plus pluvieux',
    band: 'Ligne : moyenne. Surface : du minimum au maximum.', bandGust: 'Ligne : moyenne. Surface : du minimum à la plus forte rafale.', since: 'Données disponibles depuis le', failed: 'Impossible de charger l’historique',
    today: 'l/m² ce jour', in24: 'l/m² en 24 h', rate: 'mm/h', hum: 'humidité', bft: 'Force', gust: 'rafales', approx: 'env. ',
    ago24: 'il y a 24 h', ago12: 'il y a 12 h', now: 'maintenant', noHist: 'Aucun historique disponible', loading: 'Chargement de l’historique',
    setup: 'Choisissez les entités dans l’éditeur', next: 'Vue suivante', rain: 'Pluie', dry: 'sec',
    ring: 'Anneau climatique', window: 'À travers la vitre', day: 'Paysage du jour',
    card: ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'],
    f_view: 'Vue principale', f_tap_switch: 'Toucher change de vue', f_return_after: 'Retour à la vue principale après (secondes, 0 = jamais)',
    f_temperature: 'Température extérieure', f_humidity: 'Humidité', f_pressure: 'Pression atmosphérique', up: 'en hausse', flat: 'stable', down: 'en baisse', f_weather: 'Entité météo pour les prévisions',
    f_rain: 'Détecteur de pluie (oui/non)', f_rain_rate: 'Précipitations par heure', f_rain_total: 'Quantité de pluie', f_rain_total_mode: 'La quantité de pluie est',
    f_wind_speed: 'Vitesse du vent', f_wind_gust: 'Rafales', f_wind_direction: 'Direction du vent', f_wind_unit: 'Unité du vent',
    f_height: 'Hauteur fixe en pixels (vide = automatique)', f_demo: 'Démo avec météo d’exemple', f_language: 'Langue de la carte', auto: 'Automatique',
    s_base: 'Valeurs de base', s_rain: 'Pluviomètre (facultatif)', s_wind: 'Vent et anémomètre', s_look: 'Affichage',
    m_day: 'la quantité depuis minuit', m_counter: 'un compteur continu',
    h_weather: 'Choisir l’entité météo ici, même si tous les capteurs sont renseignés. Vide : la carte prend la première qui fournit des prévisions. Elle remplace aussi les capteurs de température, d’humidité, de pression et de vent manquants.',
    h_wind_speed: 'Attend une vitesse, par exemple en km/h. La carte en déduit la force Beaufort.',
    h_rain_total: 'Netatmo : choisir la quantité du jour (« Precipitation today »).',
    h_rain_rate: 'Laisser vide s’il n’y a qu’une quantité de pluie : l’augmentation de la dernière heure est alors utilisée.',
  },
  ja: {
    today1: '今日', tomorrow: '明日', fcShort: '24時間予報', f_show_forecast: '気候リングに予報を表示',
    forecast: '予報', fc: '24時間予報', fcHead: '今後24時間', feels: '体感', to: '〜', fcRain: 'L/m² 雨', noFc: '予報がありません。天気エンティティを設定してください', fcLoad: '予報を読み込み中', fcNote: '破線:体感温度。',
    t_t: '外気温', t_h: '湿度', t_p: '気圧', t_w: '風', t_s: '雨量', t_r: '1時間あたりの降水量',
    h24: '24時間', d3: '3日', d7: '7日', m1: '1か月', m3: '3か月', m6: '6か月', y1: '1年', cmp: '年ごとの比較', table: '表', from: '開始:', toDate: '今日まで', cmpLine: '月ごとの平均。年をタップすると表示を切り替えます。', cmpRain: '月ごとの合計。年をタップすると表示を切り替えます。', cmpOne: 'まだ1年分のデータしかありません。', close: '閉じる', more: 'Home Assistant の詳細',
    min: '最小', mean: '平均', max: '最大', total: '合計', maxHour: '最多の1時間', max3h: '最多の3時間', maxDay: '最多の日', maxWeek: '最多の週', maxMonth: '最多の月',
    band: '線:平均。面:最小から最大。', bandGust: '線:平均。面:最小から最大瞬間風速。', since: 'データの開始日:', failed: '履歴を読み込めませんでした',
    today: 'L/m² 今日', in24: 'L/m² 24時間', rate: 'mm/h', hum: '湿度', bft: '風力', gust: '突風', approx: '約',
    ago24: '24時間前', ago12: '12時間前', now: '現在', noHist: '履歴がありません', loading: '履歴を読み込み中',
    setup: 'エディターでエンティティを選んでください', next: '次の表示', rain: '雨', dry: '雨なし',
    ring: '気候リング', window: '窓ごしの眺め', day: '一日の風景',
    card: ['北', '北東', '東', '南東', '南', '南西', '西', '北西'],
    f_view: 'メイン表示', f_tap_switch: 'タップで表示を切り替え', f_return_after: 'メイン表示に戻るまでの秒数(0 = 戻らない)',
    f_temperature: '外気温', f_humidity: '湿度', f_pressure: '気圧', up: '上昇', flat: '横ばい', down: '下降', f_weather: '予報に使う天気エンティティ',
    f_rain: '雨センサー(雨の有無)', f_rain_rate: '1時間あたりの降水量', f_rain_total: '雨量', f_rain_total_mode: '雨量の種類',
    f_wind_speed: '風速', f_wind_gust: '突風', f_wind_direction: '風向', f_wind_unit: '風速の単位',
    f_height: '固定の高さ(ピクセル、空欄 = 自動)', f_demo: 'サンプル天気のデモ', f_language: 'カードの言語', auto: '自動',
    s_base: '基本の値', s_rain: '雨量計(任意)', s_wind: '風と風速計', s_look: '表示',
    m_day: '午前0時からの雨量', m_counter: '累積カウンター',
    h_weather: 'センサーをすべて設定している場合も、ここで天気エンティティを選びます。空欄の場合、予報のある最初のエンティティを使います。気温、湿度、気圧、風のセンサーがない場合の代わりにもなります。',
    h_wind_speed: 'km/h などの風速のセンサーを選びます。ビューフォート風力階級はカードが計算します。',
    h_rain_total: 'Netatmo の場合は今日の降水量(Precipitation today)を選びます。',
    h_rain_rate: '雨量のセンサーしかない場合は空欄にします。直近1時間の増加分を使います。',
  },
};
const LOCALE = { de: 'de-DE', en: 'en-US', fr: 'fr-FR', ja: 'ja-JP' };
function langOf(hass, choice) {
  if (I18N[choice]) return choice;
  const raw = ((hass && hass.language) || navigator.language || 'en').toLowerCase().slice(0, 2);
  return I18N[raw] ? raw : 'en';
}

/* ================================================================== *
 *  Einheiten und Entitäten
 * ================================================================== */
const num = (x) => { if (x === null || x === undefined || x === '') return null; const n = Number(x); return Number.isFinite(n) ? n : null; };
const toC = (v, u) => (v === null ? null : /F/.test(u || '') ? (v - 32) / 1.8 : u === 'K' ? v - 273.15 : v);
const WIND = { 'km/h': 1, 'm/s': 3.6, mph: 1.609344, kn: 1.852, 'ft/s': 1.09728 };
const toKmh = (v, u) => (v === null ? null : u === 'Beaufort' ? 3.01 * v ** 1.5 : v * (WIND[u] || 1));
/* Windstärke nach Beaufort aus km/h, ganze km/h wie in der Tabelle des Deutschen Wetterdienstes */
const BFT = [1, 6, 12, 20, 29, 39, 50, 62, 75, 89, 103, 118];
const toBft = (v) => BFT.filter((x) => Math.round(v) >= x).length;
const toMm = (v, u) => (v === null ? null : v * (/^in/.test(u || '') ? 25.4 : /^cm/.test(u || '') ? 10 : 1));
const toMmh = (v, u) => (v === null ? null : toMm(v, u) * (/\/\s*d/.test(u || '') ? 1 / 24 : /\/\s*min/.test(u || '') ? 60 : 1));
const HPA = { hPa: 1, mbar: 1, Pa: 0.01, kPa: 10, bar: 1000, inHg: 33.8639, mmHg: 1.333224, psi: 68.94757 };
const toHpa = (v, u) => (v === null ? null : v * (HPA[u] || 1));
const COMPASS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
function toDeg(x) {
  const n = num(x);
  if (n !== null) return ((n % 360) + 360) % 360;
  if (typeof x !== 'string') return null;
  const s = x.trim().toUpperCase().replace(/NORDEN|NORD|NORTH/g, 'N').replace(/OSTEN|OST|EAST/g, 'E').replace(/SÜDEN|SÜD|SUED|SOUTH/g, 'S').replace(/WESTEN|WEST/g, 'W').replace(/O/g, 'E').replace(/[^NESW]/g, '');
  const i = COMPASS.indexOf(s);
  return i < 0 ? null : i * 22.5;
}
/* Wert einer Rolle aus Zustand und Attributen; w = stammt aus der Wetter-Entität. */
const READ = {
  t: (s, a, w) => (w ? toC(num(a.temperature), a.temperature_unit) : toC(num(s), a.unit_of_measurement)),
  h: (s, a, w) => num(w ? a.humidity : s),
  w: (s, a, w) => (w ? toKmh(num(a.wind_speed), a.wind_speed_unit) : toKmh(num(s), a.unit_of_measurement)),
  g: (s, a, w) => (w ? toKmh(num(a.wind_gust_speed), a.wind_speed_unit) : toKmh(num(s), a.unit_of_measurement)),
  d: (s, a, w) => toDeg(w ? a.wind_bearing : s),
  p: (s, a, w) => (w ? toHpa(num(a.pressure), a.pressure_unit) : toHpa(num(s), a.unit_of_measurement)),
  r: (s, a) => toMmh(num(s), a.unit_of_measurement),
  s: (s, a) => toMm(num(s), a.unit_of_measurement),
};
const KEY = { t: 'temperature', h: 'humidity', p: 'pressure', r: 'rain_rate', s: 'rain_total', w: 'wind_speed', g: 'wind_gust', d: 'wind_direction' };
const FROM_WEATHER = 'thpwgd';

/* Reihen: [[Zeit, Wert], ...] aufsteigend. */
function meanOf(ser, a, b) {
  let sum = 0; let dur = 0;
  for (let i = 0; i < ser.length; i += 1) {
    const x = Math.max(a, ser[i][0]); const y = Math.min(b, i + 1 < ser.length ? ser[i + 1][0] : b);
    if (y > x && ser[i][1] !== null) { sum += ser[i][1] * (y - x); dur += y - x; }
  }
  return dur ? sum / dur : null;
}
/* Zuwachs eines Regenzählers zwischen a und b. Fällt er deutlich, wurde er zurückgesetzt. */
function riseOf(ser, a, b) {
  let prev = null; let sum = 0;
  for (const [time, v] of ser) {
    if (v === null) continue;
    if (time > b) break;
    if (prev !== null && time > a) sum += v >= prev ? v - prev : v < prev * 0.5 ? v : 0;
    prev = v;
  }
  return sum;
}
function meanDir(ser, a, b) {
  const y = meanOf(ser.map(([x, v]) => [x, v === null ? null : Math.sin((v * Math.PI) / 180)]), a, b);
  const x = meanOf(ser.map(([z, v]) => [z, v === null ? null : Math.cos((v * Math.PI) / 180)]), a, b);
  return x === null || y === null ? null : ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

/* Sonnenstand für Zeitpunkt und Ort (auf etwa 0,1° genau).
   e: Höhe in Grad, f: -1 Aufgang bis 1 Untergang, q: Mittagshöhe des Tages (0 bis 1). */
function sunAt(ms, lat, lon) {
  const D = Math.PI / 180; const d = ms / 864e5 - 10957.5;
  const g = (357.529 + 0.98560028 * d) * D;
  const l = (280.459 + 0.98564736 * d + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * D;
  const ob = 23.439 * D; const la = lat * D;
  const dec = Math.asin(Math.sin(ob) * Math.sin(l));
  const ra = Math.atan2(Math.cos(ob) * Math.sin(l), Math.cos(l)) / D;
  const ha = ((((280.46062 + 360.98564737 * d + lon - ra) % 360) + 540) % 360) - 180;
  const e = Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(ha * D)) / D;
  const half = Math.acos(Math.max(-1, Math.min(1, -Math.tan(la) * Math.tan(dec)))) / D;
  const f = Math.max(-1.15, Math.min(1.15, ha / Math.max(half, 1)));
  return { e, f: lat < 0 ? -f : f, q: Math.max(0, Math.min(1, (90 - Math.abs(lat - dec / D)) / 65)) };
}
const nightOf = (e) => Math.max(0, Math.min(1, (3 - e) / 9));   // 3° hell, -6° Nacht
/* Monat als Zahl 0 bis 12. Südhalbkugel um ein halbes Jahr versetzt, Tropen immer grün. */
function seasonOf(ms, lat) {
  const d = new Date(ms); const m = d.getMonth() + (d.getDate() - 1) / 31;
  return Math.abs(lat) < 23.5 ? 6 : lat < 0 ? (m + 6) % 12 : m;
}

const DEMO = [
  { mo: 9.5, t: 13.4, h: 78, r: 2.4, s: 6.2, w: 22, g: 41, d: 240, p: 1006, pt: -2.4 }, { mo: 5.5, t: 22.6, h: 45, r: 0, s: 0, w: 8, g: 15, d: 200, p: 1024, pt: 0.3 },
  { mo: 7, t: 19.3, h: 95, r: 28, s: 36, w: 35, g: 68, d: 225, p: 998, pt: -3.6 }, { mo: 10, t: 11.2, h: 70, r: 0.6, s: 3.1, w: 62, g: 98, d: 290, p: 989, pt: -6.2, n: 1 },
  { mo: 2.6, t: 4.2, h: 99, r: 0, s: 0.2, w: 3, g: 5, d: 90, p: 1019, pt: 0.2 }, { mo: 0.5, t: -3.1, h: 88, r: 1.5, s: 5, w: 15, g: 28, d: 30, p: 1009, pt: 1.8 },
  { mo: 6.7, t: 36.2, h: 28, r: 0, s: 0, w: 10, g: 19, d: 160, p: 1016, pt: -0.4 },
];

/* ================================================================== *
 *  Szenen. Jede Karte bekommt ihren eigenen Satz mit eigenem Zustand.
 *  S: geglättete Werte (n: 0 = Tag, 1 = Nacht), X: daraus abgeleitet, H: Verlauf, M: was bekannt ist.
 * ================================================================== */
function makeScenes(TX) {
const S = { t: 12, h: 60, r: 0, s: 0, w: 6, g: 8, d: 250, n: 0 }, X = {}, M = { h: true, d: true, ring: null, sun: { e: 40, f: 0.5, q: 0.7 }, mo: 6 }, H = { t: null, r: null, w: null, d: null, p: null, e: null }, F = { t: null, f: null, r: null, w: null, d: null, e: null };
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v, mix=(a,b,f)=>a+(b-a)*f, TAU=Math.PI*2;
const hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const hex=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
const mixc=(a,b,f)=>a.map((v,i)=>mix(v,b[i],f));
const css=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
const ramp=(st,v)=>{if(v<=st[0][0])return st[0][1];for(let i=1;i<st.length;i++)if(v<=st[i][0])return mixc(st[i-1][1],st[i][1],(v-st[i-1][0])/(st[i][0]-st[i-1][0]));return st[st.length-1][1]};
const R=(...a)=>a.map(([v,c])=>[v,hex(c)]);
const TEMP=R([-12,'#3f63d0'],[0,'#3f9bdc'],[10,'#35b0a0'],[18,'#6fb544'],[25,'#f0b02c'],[32,'#ec6a2c'],[40,'#cf2b2b']);
const WHITE=[255,255,255], GREY=[112,122,134];
const lg=(c,x0,y0,x1,y1,...st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,k])=>g.addColorStop(o,k));return g};
const cv=(w,h)=>{const k=document.createElement('canvas');k.width=Math.max(1,w|0);k.height=Math.max(1,h|0);return k};
const circ=(c,x,y,r)=>{c.moveTo(x+r,y);c.arc(x,y,r,0,TAU)};
const sunCol=()=>css(mixc(hex('#ffe9a8'),hex('#ff9d3c'),cl((S.t-18)/16)));

const moon=(c,x,y,r)=>{c.fillStyle='#f3f1e2';c.beginPath();c.arc(x,y,r,-Math.PI/2,Math.PI/2);c.ellipse(x,y,r*.35,r,0,Math.PI/2,-Math.PI/2,true);c.closePath();c.fill()};

/* Jahreszeit: Farbe der Wiese, Farbe und Dichte des Laubs je Monat */
const LAND=R([0,'#77745c'],[2,'#7d8152'],[3.5,'#6da24a'],[5,'#4f9c48'],[7.3,'#5a9044'],[8.6,'#84903f'],[9.8,'#a07c3a'],[11,'#7b725a'],[12,'#77745c']);
const LEAF=R([3,'#a5cf62'],[4.5,'#62ab48'],[6,'#3f8640'],[8,'#5a8a3a'],[9,'#c9952e'],[10.3,'#c8622a']);
const leaves=()=>ramp([[2.8,[0]],[4.2,[1]],[9.3,[1]],[10.9,[0]]],M.mo)[0];
const glow=e=>Math.exp(-(((e+.5)/5.5)**2));                          // Morgen- und Abendrot
const sunY=()=>Math.cos(cl(Math.abs(M.sun.f))*Math.PI/2);          // 0 am Horizont, 1 mittags
const tree=(c,x,y,s,t,dk)=>{const n=leaves(),b=X.wx*.0035*(1+.25*Math.sin(t*2.4+x));c.save();c.translate(x,y);c.transform(1,0,-cl(b,-.35,.35),1,0,0);
  c.strokeStyle=css(dk([88,68,52]));c.lineCap='round';c.lineWidth=s*.09;c.beginPath();c.moveTo(0,s*.05);c.lineTo(0,-s*.55);c.stroke();
  c.lineWidth=s*.045;c.beginPath();[[-.3,-.85,-.35],[.3,-.88,-.42],[0,-1,-.5],[-.38,-.6,-.3],[.38,-.64,-.34]].forEach(([p,q,o])=>{c.moveTo(0,s*o);c.lineTo(s*p,s*q)});c.stroke();
  if(n>.02){const col=dk(ramp(LEAF,M.mo));c.globalAlpha*=cl(n*1.6);[[-.24,-.62,.27],[.25,-.64,.27],[0,-.86,.3],[0,-.58,.28]].forEach(([p,q,r],i)=>{c.fillStyle=css(mixc(col,i%2?WHITE:[0,0,0],.07));c.beginPath();circ(c,s*p,s*q,s*r*(.45+.55*n));c.fill()})}
  c.restore()};

function derive(t){
  X.snow = S.t<=.6; X.wet = Math.sqrt(cl(S.r/30));
  X.cloud = cl(cl((S.h-50)/50)*.55+(S.r>.05?.35:0)+X.wet*.3);
  X.mist = cl((S.h-62)/37)**1.6;
  const u=-Math.sin(S.d*Math.PI/180); X.ux=cl(u*1.8,-1,1);
  const gu=Math.max(0,Math.sin(t*.7)*.6+Math.sin(t*1.9+1)*.4);
  X.now = mix(S.w,Math.max(S.w,S.g),gu**2);          // Wind samt Böe
  X.wx = X.now*X.ux;
  X.amt = cl(S.s/40,0,1.2);
}
/* Regen oder Schnee in einem Rechteck. floor(x) liefert die Bodenhöhe, hit(x,y) den Aufprall. */
class Fall{
  constructor(n=220){this.p=Array.from({length:n},()=>({x:Math.random(),y:Math.random(),z:Math.random(),f:Math.random()*6}))}
  draw(c,x0,y0,w,h,dt,t,{col='rgba(205,226,250,.75)',floor,hit,lw=1.5}={}){
    if(S.r<.03)return;
    const n=Math.ceil(this.p.length*cl(.08+X.wet*.95)), sn=X.snow, vx=X.wx*(sn?2.2:5);
    c.beginPath();
    for(let i=0;i<n;i++){const p=this.p[i], k=.6+p.z*.6, vy=(sn?48:h*2.1+160)*k;
      p.y+=vy*dt/h; p.x+=(vx*k+(sn?Math.sin(t*1.4+p.f)*14:0))*dt/w; p.x-=Math.floor(p.x);
      const x=x0+p.x*w, y=y0+p.y*h, fl=floor?floor(x,p):y0+h;
      if(y>=fl||p.y>1){if(hit&&y>=fl)hit(x,fl,p);p.y=-Math.random()*.15;p.x=Math.random();continue}
      if(p.y<0)continue;
      if(sn)circ(c,x,y,1+p.z*1.9); else{const L=(9+p.z*13)/vy; c.moveTo(x,y);c.lineTo(x-vx*k*L,y-vy*L)}
    }
    if(sn){c.fillStyle='rgba(255,255,255,.95)';c.fill()}else{c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.stroke()}
  }
}
/* Ringe auf Wasser */
class Rings{
  constructor(){this.a=[]}
  add(x,y,r=12){if(this.a.length<90)this.a.push({x,y,r,l:0})}
  draw(c,dt,q=.35,col='255,255,255'){this.a=this.a.filter(o=>(o.l+=dt*1.5)<1);c.lineWidth=1.2;for(const o of this.a){c.strokeStyle=`rgba(${col},${(1-o.l)*.7})`;c.beginPath();c.ellipse(o.x,o.y,o.r*o.l+1,(o.r*o.l+1)*q,0,0,TAU);c.stroke()}}
}
const clouds=(c,w,y,t,n,s,col,sh)=>{for(let i=0;i<n;i++){const sp=w+s*8,x=((hash(i)*sp+drift*(.5+hash(i+9)*.5))%sp+sp)%sp-s*4,yy=y+hash(i+4)*s*1.3,k=s*(.7+hash(i+7)*.5);
  const f=(dx,dy)=>{c.beginPath();[[-1.5,.1,.6],[-.7,-.35,.85],[.25,-.5,1],[1.15,-.05,.75],[1.9,.2,.45]].forEach(([a,b,r])=>circ(c,x+a*k+dx,yy+b*k+dy,r*k));c.fill()};
  if(sh){c.fillStyle=sh;f(3,5)}c.fillStyle=col;f(0,0)}};
let drift=0;

const fenster=()=>{const lo=cv(72,44),lo2=cv(34,21),l2=lo2.getContext('2d'),l=lo.getContext('2d');let fog,fc,W=0,H=0,k=0;const sl=[],be=Array.from({length:230},(_,i)=>({x:hash(i),y:hash(i+500),r:.7+hash(i+900)**3*3.6}));
 const fr=[];for(let i=0;i<46;i++){const e=hash(i*3),side=i%4;fr.push({s:side,p:e,l:.12+hash(i*5)*.26,a:(hash(i*9)-.5)*.9,b:Array.from({length:6},(_,j)=>hash(i*11+j))})}
 return{size(w,h){W=w;H=h;fog=cv(w/2,h/2);fc=fog.getContext('2d');fc.fillStyle='#dfe6ec';fc.fillRect(0,0,w,h)},
 draw(c,w,h,dt,t){
  const sky=mixc(ramp(R([-10,'#8fb4e0'],[8,'#7fa9c9'],[20,'#6fb0e0'],[34,'#8cc2e6']),S.t),[88,98,112],X.cloud*.8),land=mixc(ramp(LAND,M.mo),WHITE,X.snow&&S.r>.03?.7:0),gl=glow(M.sun.e)*.8*(1-X.cloud*.7),lv=leaves();
  l.fillStyle=lg(l,0,0,0,30,[0,css(mixc(sky,[20,40,80],.25))],[.6,css(mixc(sky,[240,128,62],gl))],[1,css(sky)]);l.fillRect(0,0,72,44);
  l.fillStyle=S.n>.5?`rgba(255,255,255,${(1-X.cloud*.7)*S.n})`:`rgba(255,226,150,${(1-X.cloud)*(1-S.n)})`;l.beginPath();if(S.n>.5)circ(l,54,9,3.5);else circ(l,36+31*M.sun.f,28-sunY()*(17+5*M.sun.q),5);l.fill();
  l.fillStyle=css(mixc(land,sky,.45));l.beginPath();l.moveTo(0,44);for(let x=0;x<=72;x+=3)l.lineTo(x,27+Math.sin(x*.12)*3);l.lineTo(72,44);l.fill();
  l.fillStyle=css(mixc(mixc([92,78,64],ramp(LEAF,M.mo),lv),[0,0,0],.18),.45+.55*lv);for(let i=0;i<6;i++){const b=X.wx*.07*(1+.3*Math.sin(t*3+i));l.beginPath();l.ellipse(6+i*13+b,27+hash(i)*4,5.5,8+hash(i+3)*4,b*.05,0,TAU);l.fill()}
  l.fillStyle=css(mixc(land,[0,0,0],.38));l.fillRect(0,37,72,7);
  if(S.n>.01){l.globalCompositeOperation='multiply';l.fillStyle=css(mixc(WHITE,[52,64,104],S.n*(1-gl*.5)));l.fillRect(0,0,72,44);l.globalCompositeOperation='source-over'}
  l2.imageSmoothingQuality='high';l2.drawImage(lo,0,0,34,21);c.imageSmoothingQuality='high';c.drawImage(lo2,0,0,w,h);
  if(++k%4===0){fc.globalCompositeOperation='source-over';fc.fillStyle='rgba(223,230,236,.03)';fc.fillRect(0,0,w,h)}
  const want=X.snow?0:X.wet*34;if(S.r>.03&&!X.snow&&sl.length<want&&Math.random()<dt*22)sl.push({x:Math.random()*w,y:-5,r:2+Math.random()*3.2,v:20,p:0});
  fc.globalCompositeOperation='destination-out';fc.lineCap='round';fc.fillStyle='#000';
  for(let i=sl.length;i--;){const d=sl[i];d.p-=dt;if(d.p<0){d.p=.15+Math.random()*.6;d.v=Math.random()<.3?4:40+Math.random()*190*(.5+X.wet)}
   const x0=d.x,y0=d.y;d.y+=d.v*dt;d.x+=X.wx*.35*dt*d.v/60;fc.lineWidth=d.r*.9;fc.beginPath();fc.moveTo(x0/2,y0/2);fc.lineTo(d.x/2,d.y/2);fc.stroke();if(d.y>h+8)sl.splice(i,1)}
  c.globalAlpha=cl(.05+X.mist*.72)*(1-S.n*.68);c.drawImage(fog,0,0,w,h);c.globalAlpha=1;
  const bead=(x,y,r,s=1.15)=>{c.fillStyle='rgba(20,34,50,.36)';c.beginPath();c.ellipse(x,y,r,r*s,0,0,TAU);c.fill();c.fillStyle='rgba(235,244,252,.5)';c.beginPath();c.ellipse(x,y+r*.35,r*.72,r*s*.55,0,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.95)';c.beginPath();circ(c,x-r*.3,y-r*.4,Math.max(.5,r*.2));c.fill()};
  if(!X.snow){const n=be.length*cl(X.wet*1.3+(X.mist>.5?(X.mist-.5)*.8:0));for(let i=0;i<n;i++)bead(be[i].x*w,be[i].y*h,be[i].r);sl.forEach(d=>bead(d.x,d.y,d.r,1.5))}
  if(X.snow&&S.r>.03)f2.draw(c,0,0,w,h,dt,t);
  const ic=cl(-S.t/8);if(ic>0){c.strokeStyle=`rgba(255,255,255,${.35+ic*.5})`;c.lineWidth=1.1;c.beginPath();fr.forEach(o=>{const L=o.l*h*(.4+ic),[x,y,a]=[[o.p*w,0,Math.PI/2],[w,o.p*h,Math.PI],[o.p*w,h,-Math.PI/2],[0,o.p*h,0]][o.s],A=a+o.a;c.moveTo(x,y);c.lineTo(x+Math.cos(A)*L,y+Math.sin(A)*L);o.b.forEach((b,j)=>{const q=(j+1)/7,px=x+Math.cos(A)*L*q,py=y+Math.sin(A)*L*q;for(const s of[-1,1]){c.moveTo(px,py);c.lineTo(px+Math.cos(A+s*.9)*L*.3*(1-q)*(.5+b),py+Math.sin(A+s*.9)*L*.3*(1-q)*(.5+b))}})});c.stroke()}
  c.fillStyle=lg(c,0,h*.68,0,h,[0,'rgba(10,18,28,0)'],[1,'rgba(10,18,28,.62)']);c.fillRect(0,h*.68,w,h);
  const ly=h-3-X.amt*42;if(S.s>.1){c.fillStyle='rgba(120,180,225,.42)';c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=6)c.lineTo(x,ly+Math.sin(x*.05-t*2)*(.6+S.w*.03));c.lineTo(w,h);c.fill()}
 }}};
const f2=new Fall(140);

const tag=fut=>{const Q=fut?F:H,nowI=fut?0:1;const st=Array.from({length:260},()=>({x:Math.random(),y:Math.random(),z:Math.random()}));
 return{draw(c,w,h,dt,t){
  const N=24,x0=16,x1=w-16,X_=i=>x0+(x1-x0)*i/N;
  const hr=Q.t?Q.t.slice():Array(25).fill(S.t);if(!fut)hr[N]=S.t;const fl=fut&&F.f;const ra=Q.r||Array(N).fill(0);
  const lo=Math.min(...hr),hi=Math.max(...hr),lo2=fl?Math.min(lo,...fl):lo,hi2=fl?Math.max(hi,...fl):hi,Y=q=>mix(h*(fl?.74:.68),h*.5,(q-lo2)/Math.max(6,hi2-lo2)),yAt=x=>{const f=cl((x-x0)/(x1-x0))*N,i=Math.min(N-1,f|0);const u=f-i,e=u*u*(3-2*u);return Y(mix(hr[i],hr[i+1],e))};
  const es=Q.e||Array(49).fill(M.sun.e),day=(e,i)=>mixc(mixc(hex('#2e6aa8'),[70,82,98],i===48*nowI?X.cloud*.8:0),[13,21,46],cl((3-e)/9));
  c.fillStyle=lg(c,x0,0,x1,0,...es.map((e,i)=>[i/48,css(day(e,i))]));c.fillRect(0,0,w,h);
  c.fillStyle=lg(c,x0,0,x1,0,...es.map((e,i)=>[i/48,css([240,128,62],glow(e)*.62)]));c.fillRect(0,0,w,h);
  c.fillStyle=lg(c,0,0,0,h*.62,[0,'rgba(14,24,50,.62)'],[1,'rgba(14,24,50,0)']);c.fillRect(0,0,w,h*.62);
  c.fillStyle='#fff';for(let i=0;i<70;i++){const u=hash(i+21),e=es[Math.round(u*48)];if(e>-4)continue;c.globalAlpha=.35+.3*Math.sin(t*1.2+i);c.beginPath();circ(c,X_(u*24),h*(.22+hash(i+60)*.34),.5+hash(i+5)*.7);c.fill()}c.globalAlpha=1;
  const mx=Math.max(4,...ra),top=Math.min(h*.45,Math.max(h*.265,M.top||0)),cw=(x1-x0)/N;
  ra.forEach((q,i)=>{if(q<.03)return;const H=q/mx*(h*.25)+3,x=X_(i);c.fillStyle='rgba(120,195,250,.5)';c.beginPath();c.roundRect(x+1.5,top,cw-3,H,[0,0,3,3]);c.fill()});
  c.strokeStyle='rgba(190,225,255,.8)';c.lineWidth=1.3;c.beginPath();st.forEach((o,n)=>{const i=Math.min(N-1,o.x*N|0),q=ra[i];if(q<.03||o.z>.15+Math.sqrt(q/mx))return;const x=X_(o.x*N),b=yAt(x);o.y+=dt*(.9+o.z);if(o.y>1)o.y=0;const y=mix(top+4,b,o.y);if(fut?hr[i]<=.6:X.snow){circ(c,x,y,1.3)}else{c.moveTo(x,y);c.lineTo(x-X.ux*2,y-8)}});c.stroke();
  if(Q.p){const a=Math.min(...Q.p),z=Math.max(...Q.p),m=(a+z)/2,g=Math.max(6,z-a),py=q=>Math.max(h*.4,top+h*.07)-(q-m)/g*h*.13;c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=1.6;c.setLineDash([2,5]);c.lineCap='round';c.beginPath();Q.p.forEach((q,i)=>i?c.lineTo(X_(i),py(q)):c.moveTo(X_(0),py(q)));c.stroke();c.setLineDash([])}
  const mh=8+X.mist*44;c.fillStyle=`rgba(230,240,248,${.12+X.mist*.4})`;c.beginPath();c.moveTo(0,yAt(0));for(let x=0;x<=w;x+=6)c.lineTo(x,yAt(x)-mh-Math.sin(x*.03+t*.6)*(2+X.mist*5));c.lineTo(w,h);c.lineTo(0,h);c.fill();
  c.fillStyle=lg(c,x0,0,x1,0,...hr.map((q,i)=>[i/N,css(ramp(TEMP,q))]));c.beginPath();c.moveTo(0,h);for(let x=0;x<=w+4;x+=4)c.lineTo(x,yAt(x));c.lineTo(w,h);c.fill();
  [.09,.33,.58,.84].forEach((u,i)=>{const X0=x0+(x1-x0)*u;tree(c,X0,yAt(X0)+1,h*(.085+.02*hash(i)),t,q=>mixc(q,[10,16,34],cl((3-es[Math.round(u*48)])/9)*.5))});
  c.fillStyle=lg(c,0,h*.55,0,h,[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.42)']);c.fillRect(0,h*.55,w,h*.45);
  if(fl){c.strokeStyle='#fff';c.lineWidth=2;c.setLineDash([5,5]);c.lineCap='round';c.beginPath();fl.forEach((q,i)=>i?c.lineTo(X_(i),Y(q)):c.moveTo(X_(0),Y(q)));c.stroke();c.setLineDash([])}
  c.font='700 14px Roboto,sans-serif';c.textAlign='center';c.fillStyle='#fff';
  if(!fut&&hi-lo>.5||fut&&Q.t&&hi-lo>.5)for(const e of[lo,hi]){const i=hr.indexOf(e),x=cl(X_(i),x0+20,x1-22);c.fillText(Math.round(e*(M.f?1.8:1)+(M.f?32:0)).toString().replace('-','−')+'°',x,yAt(X_(i))+(fut?-9:18))}
  c.beginPath();const xn=fut?x0:x1;circ(c,xn,yAt(xn),4.5+Math.sin(t*3));c.fill();
  c.strokeStyle='#fff';c.lineWidth=1.8;c.lineCap='round';
  if(Q.w)Q.w.forEach((q,i)=>{if(q===null)return;const L=4+Math.sqrt(q)*1.3,x=mix(x0+14,x1-14,i/8),y=h-44,dd=Q.d&&Q.d[i];c.globalAlpha=i===8*nowI?1:.75;c.beginPath();
   if(dd===null||dd===undefined){c.moveTo(x,y+L);c.lineTo(x,y-L)}   // Richtung unbekannt: nur die Stärke
   else{const a=(dd+90)*Math.PI/180+Math.sin(t*3+i)*.03*cl(q/20),k=Math.cos(a)*L,s=Math.sin(a)*L;c.moveTo(x-k,y-s);c.lineTo(x+k,y+s);c.lineTo(x+k-Math.cos(a-.6)*6,y+s-Math.sin(a-.6)*6);c.moveTo(x+k,y+s);c.lineTo(x+k-Math.cos(a+.6)*6,y+s-Math.sin(a+.6)*6)}
   c.stroke()});c.globalAlpha=1;
  c.font='400 13px Roboto,sans-serif';c.textAlign='left';(fut?M.fx||[]:[TX.ago24,TX.ago12,TX.now]).forEach((s,i,a)=>{const n=a.length-1;c.textAlign=i===0?'left':i===n?'right':'center';if(fut&&w<330&&i%2)return;c.fillText(s,x0+(x1-x0)*i/n,h-12)});
 }}};

const ring=()=>{const f=new Fall(110),ri=new Rings();return{draw(c,w,h,dt,t){
  c.fillStyle='#14181d';c.fillRect(0,0,w,h);const{x,y,r}=M.ring||{x:w/2,y:h/2,r:Math.min(w,h)*.4},ni=(q,k)=>mixc(q,[10,16,34],S.n*k);
  c.save();c.beginPath();circ(c,x,y,r);c.clip();
  const sky0=mixc(ramp(R([-10,'#7fa3dc'],[8,'#6fa2bd'],[20,'#4ea3e0'],[34,'#7fbde6']),S.t),[84,94,108],X.cloud*.75);const sky=ni(sky0,.86),gl=glow(M.sun.e)*.75*(1-X.cloud*.7);c.fillStyle=lg(c,0,y-r,0,y+r,[0,css(mixc(sky,[10,30,70],.3))],[1,css(sky)],[.68,css(mixc(mixc(sky,WHITE,.25*(1-S.n*.6)),[240,128,62],gl))]);c.fillRect(x-r,y-r,2*r,2*r);
  c.globalAlpha=(1-X.cloud*.9)*(1-S.n);c.fillStyle=sunCol();c.beginPath();circ(c,x+r*.8*M.sun.f,y+r*(.32-sunY()*(.7+.24*M.sun.q)),r*.15);c.fill();
  if(S.n>.02){c.fillStyle='#fff';for(let i=0;i<34;i++){c.globalAlpha=S.n*(1-X.cloud*.9)*(.45+.4*Math.sin(t*1.3+i*2));c.beginPath();circ(c,x+(hash(i+40)*2-1)*r,y-r+hash(i+80)*r*1.15,.6+hash(i+7)*.9);c.fill()}
   c.globalAlpha=S.n*(1-X.cloud*.65);moon(c,x+r*.45,y-r*.5,r*.15)}
  c.globalAlpha=1;
  c.save();c.translate(x-r,0);clouds(c,2*r,y-r*.72,t,Math.round(X.cloud*5),r*.15,css(ni(mixc(WHITE,[130,140,152],X.wet),.68),.95));c.restore();
  const land=ni(mixc(ramp(LAND,M.mo),WHITE,X.snow&&S.r>.03?.8:0),.62);
  [[.3,.35],[.52,0]].forEach(([o,m],i)=>{c.fillStyle=css(mixc(land,sky,m));c.beginPath();c.moveTo(x-r,y+r);for(let k=-r;k<=r;k+=5)c.lineTo(x+k,y+r*o+Math.sin(k/r*3+i*2)*r*.1);c.lineTo(x+r,y+r);c.fill();[[-.76,.27],[.7,.3],[-.52,.2],[.88,.22]].slice(i*2,i*2+2).forEach(([k,s])=>tree(c,x+r*k,y+r*(o+Math.sin(k*3+i*2)*.1+.02),r*s*(i?1.15:1),t,q=>ni(q,.62)))});
  if(X.mist>.02){c.globalAlpha=1-S.n*.65;c.fillStyle=lg(c,0,y-r*.2,0,y+r,[0,'rgba(236,241,245,0)'],[.5,`rgba(236,241,245,${X.mist*.65})`],[1,`rgba(236,241,245,${X.mist*.2})`]);c.fillRect(x-r,y-r*.2,2*r,1.2*r);c.globalAlpha=1}
  const ly=y+r-cl(X.amt)*r*.95;if(S.s>.1){c.fillStyle=X.snow?'rgba(244,248,252,.92)':'rgba(52,132,205,.8)';c.beginPath();c.moveTo(x-r,y+r);for(let k=-r;k<=r;k+=4)c.lineTo(x+k,ly+Math.sin(k*.07-t*2.4*(X.ux||1))*(1+S.w*.05));c.lineTo(x+r,y+r);c.fill()}
  ri.draw(c,dt,.3);f.draw(c,x-r,y-r,2*r,2*r,dt,t,{floor:()=>S.s>.1?ly:y+r,hit:(a,b)=>{if(!X.snow&&S.s>.1&&Math.random()<.5)ri.add(a,b,8)}});
  c.restore();
  // Skala der Luftfeuchtigkeit. Die Himmelsrichtungen stehen in der Skala, damit der Ring den Platz ausnutzt.
  const z=r/100,names=r>=78;
  for(let i=0;i<60;i++){if(names&&i%15===0)continue;const a=i/60*TAU-Math.PI/2,on=M.h&&i<S.h*.6;c.strokeStyle=on?'#62bdf5':'rgba(255,255,255,.16)';c.lineWidth=(on?4:2.6)*z;c.lineCap='round';c.beginPath();c.moveTo(x+Math.cos(a)*(r+7*z),y+Math.sin(a)*(r+7*z));c.lineTo(x+Math.cos(a)*(r+15*z),y+Math.sin(a)*(r+15*z));c.stroke()}
  if(names){c.font=`700 ${Math.round(cl(r*.125,11,20))}px Roboto,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#dfe6ee';TX.card.forEach((s,i)=>{if(M.d&&Math.abs(((S.d-i*90+540)%360)-180)<9)return;const a=i*Math.PI/2-Math.PI/2;c.fillText(s,x+Math.cos(a)*(r+11*z),y+Math.sin(a)*(r+11*z))});c.textBaseline='alphabetic'}
  const a=(S.d-90)*Math.PI/180,wo=Math.sin(t*7)*.012*cl(S.w/40);c.save();c.translate(x,y);c.rotate(a+wo);if(M.d){c.fillStyle='#ffd45c';c.strokeStyle='#14181d';c.lineWidth=5*z;c.lineJoin='round';c.beginPath();c.moveTo(r-6*z,0);c.lineTo(r+19*z,-12*z);c.lineTo(r+14*z,0);c.lineTo(r+19*z,12*z);c.closePath();c.stroke();c.fill()}
  c.strokeStyle='#ffd45c';c.lineWidth=2;for(let i=0;i<7;i++){const u=(hash(i)+t*(.12+S.w*.012))%1,R0=mix(r*1.0,-r,u),o=(i-3)*r*.2;if(o*o+R0*R0>r*r*.95)continue;c.globalAlpha=Math.sin(u*Math.PI)*.75*cl(S.w/12);c.beginPath();c.moveTo(R0,o);c.lineTo(R0+8+S.w*.35,o);c.stroke()}c.restore();c.globalAlpha=1;
 }}};

const SC = { ring: ring(), forecast: tag(true), window: fenster(), day: tag() };
let clock = 0;
return {
  S, M, H, F,
  size: (v, w, h) => { if (SC[v].size) SC[v].size(w, h); },
  step(v, c, w, h, T, dt, snap) {
    clock += dt;
    const f = snap ? 1 : 1 - Math.exp(-dt * 2.6);
    Object.keys(S).forEach((k) => {
      if (k === 'd') S.d = (S.d + (((T.d - S.d + 540) % 360) - 180) * f + 360) % 360;
      else S[k] += (T[k] - S[k]) * f;
    });
    derive(clock);
    drift += X.ux * (6 + X.now * 1.6) * dt;
    SC[v].draw(c, w, h, dt, clock);
  },
};
}

/* ================================================================== *
 *  Karte
 * ================================================================== */
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V4M6 10l6-6 6 6"/></svg>';

/* ================================================================== *
 *  Vorhersage: die nächsten 24 Stunden aus einer Wetter-Entität
 * ================================================================== */
/* Gefühlte Temperatur nach Steadman (Bureau of Meteorology), aus °C, % und km/h.
   Ohne Luftfeuchtigkeit: Windchill bei Kälte und Wind, sonst die Temperatur. */
function feelsLike(t, h, w) {
  if (t === null) return null;
  if (h !== null && w !== null) return t + 0.33 * (h / 100) * 6.105 * Math.exp((17.27 * t) / (237.7 + t)) - 0.7 * (w / 3.6) - 4;
  if (w !== null && t <= 10 && w > 4.8) return 13.12 + 0.6215 * t - 11.37 * w ** 0.16 + 0.3965 * t * w ** 0.16;
  return t;
}

/* Liste der Wetter-Entität in Stundenwerte ab der laufenden Stunde: 25 Zeitpunkte, 24 Regenstunden. */
function hoursOf(list, at, now) {
  const L = (list || []).map((x) => {
    const t = toC(num(x.temperature), at.temperature_unit); const h = num(x.humidity); const w = toKmh(num(x.wind_speed), at.wind_speed_unit);
    const own = toC(num(x.apparent_temperature), at.temperature_unit);
    return { ms: +new Date(x.datetime), t, h, w, f: own === null ? feelsLike(t, h, w) : own, g: toKmh(num(x.wind_gust_speed), at.wind_speed_unit),
      d: toDeg(x.wind_bearing), p: toHpa(num(x.pressure), at.pressure_unit), r: toMm(num(x.precipitation), at.precipitation_unit) };
  }).filter((x) => Number.isFinite(x.ms)).sort((a, b) => a.ms - b.ms);
  if (L.length < 2 || L[L.length - 1].ms < now) return null;
  const from = Math.floor(now / HOUR) * HOUR;
  const val = (k, ms) => {
    const a = L.filter((x) => x.ms <= ms && x[k] !== null).pop(); const b = L.find((x) => x.ms > ms && x[k] !== null);
    if (a && b && b.ms - a.ms <= 6 * HOUR) return k === 'd' ? (ms - a.ms < b.ms - ms ? a.d : b.d) : a[k] + ((b[k] - a[k]) * (ms - a.ms)) / (b.ms - a.ms);
    const q = a && ms - a.ms <= HOUR ? a : b && b.ms - ms <= 3 * HOUR ? b : null;
    return q ? q[k] : null;
  };
  const rain = (ms) => {
    const i = L.findIndex((x, n) => x.ms <= ms && (n + 1 < L.length ? L[n + 1].ms > ms : ms - x.ms < HOUR));
    if (i < 0 || L[i].r === null) return null;
    return L[i].r / Math.max(1, i + 1 < L.length ? (L[i + 1].ms - L[i].ms) / HOUR : 1);   // auch 3-Stunden-Schritte
  };
  const row = (k, n = 25) => Array.from({ length: n }, (_, i) => val(k, from + i * HOUR));
  const F = { from, t: row('t'), f: row('f'), h: row('h'), w: row('w'), g: row('g'), d: row('d'), p: row('p'), r: Array.from({ length: 24 }, (_, i) => rain(from + i * HOUR)) };
  return F.t.some((x) => x !== null) ? F : null;
}

/* Dienste ohne Stundenwerte: heutiger Tag aus der Tagesvorhersage, sonst der nächste. */
function dayOf(list, at, now) {
  const d0 = new Date(now); d0.setHours(0, 0, 0, 0);
  const L = (list || []).filter((x) => +new Date(x.datetime) >= +d0 - 12 * HOUR && num(x.temperature) !== null).sort((a, b) => new Date(a.datetime) - new Date(b.datetime));
  const same = (x, off) => { const a = new Date(x.datetime); const b = new Date(now); b.setDate(b.getDate() + off); return a.toDateString() === b.toDateString(); };
  const off = L.some((x) => same(x, 0)) ? 0 : 1;
  const D = L.filter((x) => same(x, off));   // bei Tag- und Nachtwerten zwei Einträge
  if (!D.length) return null;
  const ext = (g) => { const v = D.flatMap(g).filter((x) => x !== null); return v.length ? [Math.min(...v), Math.max(...v)] : [null, null]; };
  const w = ext((x) => [toKmh(num(x.wind_speed), at.wind_speed_unit)])[1];
  const feel = (t, x) => feelsLike(t, num(x.humidity), toKmh(num(x.wind_speed), at.wind_speed_unit));
  const r = D.map((x) => toMm(num(x.precipitation), at.precipitation_unit)).filter((x) => x !== null);
  return { off, t: ext((x) => [toC(num(x.temperature), at.temperature_unit), toC(num(x.templow), at.temperature_unit)]),
    f: ext((x) => (num(x.apparent_temperature) !== null ? [toC(num(x.apparent_temperature), at.temperature_unit)] : [feel(toC(num(x.temperature), at.temperature_unit), x), feel(toC(num(x.templow), at.temperature_unit), x)])),
    w, g: ext((x) => [toKmh(num(x.wind_gust_speed), at.wind_speed_unit)])[1], r: r.length ? r.reduce((a, b) => a + b, 0) : null };
}

/* ================================================================== *
 *  Verlauf eines Messwerts: 24 Stunden bis 1 Jahr, dazu der Vergleich der Jahre
 *  Bis 24 Stunden aus dem Verlauf, darüber aus der Langzeitstatistik.
 *  Ohne Statistik (keine state_class) bleibt der Verlauf, soweit er reicht.
 * ================================================================== */
const DAY = 24 * HOUR;
const RANGES = [
  { k: 'fc', fc: true, d: 1 },
  { k: 'h24', d: 1, line: 'raw', rain: 'hour' }, { k: 'd3', d: 3, line: 'hour', rain: 'h3' }, { k: 'd7', d: 7, line: 'hour', rain: 'day' },
  { k: 'm1', d: 30, line: 'day', rain: 'day' }, { k: 'm3', d: 91, line: 'day', rain: 'week' }, { k: 'm6', d: 182, line: 'day', rain: 'week' },
  { k: 'y1', d: 365, line: 'day', rain: 'month' }, { k: 'cmp', cmp: true, line: 'day', rain: 'month' },
];
const CMP_YEARS = 8;   // so viele Kalenderjahre höchstens
const CMP_ON = 4;      // so viele sind anfangs eingeblendet
const YCOL = {         // Farben für helle und dunkle Oberfläche, Reihenfolge ab dem laufenden Jahr rückwärts
  light: ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647'],
  dark: ['#338ced', '#e76624', '#00a888', '#d28e05', '#e24d8b', '#0aac23', '#9887ef', '#eb6263'],
};
const HCOL = { t: '#e0602c', h: '#2f8fd4', p: '#8b72d6', w: '#b98200', s: '#3a86d8', r: '#3a86d8' };

/* Anfang der Stunde, des Tages, der Woche oder des Monats, in Ortszeit */
function floorTo(ms, unit) {
  const d = new Date(ms);
  if (unit === 'hour') d.setMinutes(0, 0, 0);
  else if (unit === 'h3') d.setHours(Math.floor(d.getHours() / 3) * 3, 0, 0, 0);
  else {
    d.setHours(0, 0, 0, 0);
    if (unit === 'week') d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    if (unit === 'month') d.setDate(1);
  }
  return +d;
}
function nextOf(ms, unit) {
  const d = new Date(ms);
  if (unit === 'hour') return ms + HOUR;
  if (unit === 'h3') d.setHours(d.getHours() + 3);
  else if (unit === 'day') d.setDate(d.getDate() + 1);
  else if (unit === 'week') d.setDate(d.getDate() + 7);
  else d.setMonth(d.getMonth() + 1);
  return Math.max(+d, ms + HOUR);
}
function binsOf(a, b, unit) {
  const out = [];
  for (let x = floorTo(a, unit); x < b; x = nextOf(x, unit)) out.push({ a: x, b: nextOf(x, unit), v: null });
  return out;
}
function niceTicks(lo, hi, n) {
  const raw = (hi - lo) / n || 1; const p = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((q) => q * p).find((q) => q >= raw);
  const out = [];
  for (let i = Math.floor(lo / step + 1e-9); out.length < 2 || out[out.length - 1] < hi - 1e-9; i += 1) out.push(+(i * step).toFixed(6));
  return { ticks: out, step };
}

class HistoryPanel {
  constructor(card) { this.card = card; this.k = 'h24'; this.off = new Map(); }

  /** Welche Entität gehört zum Wert? kind: bars = Regenmenge, line = Messwert. */
  source(role) {
    const c = this.card._config;
    if (c.demo) return { role: role === 'r' ? 's' : role, id: null, bars: role === 'r' || role === 's' };
    if (role === 'r' || role === 's') {
      if (role === 'r' && this.card._rateOk()) return { role: 'r', id: c.rain_rate };
      if (c.rain_total) return { role: 's', id: c.rain_total, bars: true };
      return c.rain_rate ? { role: 'r', id: c.rain_rate } : null;
    }
    const q = this.card._src(role);
    return q && { role, id: q.id, w: q.w };
  }

  /** Gibt es für den Wert eine Vorhersage? */
  hasFc() { const F = this.card._F; const k = this.src.role === 's' ? 'r' : this.src.role; return !!F && F[k].some((x) => x !== null); }

  open(role, fc) {
    let src = this.source(role);
    if (!src && fc) src = { role, id: null, bars: role === 's', only: true };
    if (!src) return false;
    if (fc) this.k = 'fc'; else if (this.k === 'fc') this.k = 'h24';
    this.src = src;
    this.data = null;
    if (this.k === 'fc' && !this.hasFc()) this.k = 'h24';
    if (src.only && this.k !== 'fc') return false;
    const L = this.L = I18N[this.card._lang];
    this.close();
    const D = this.el = document.createElement('dialog');
    D.className = 'hist';
    D.setAttribute('aria-label', L[`t_${src.role}`]);
    D.innerHTML = `<div class="box"><header><h2>${L[`t_${src.role}`]}</h2><button type="button" class="x" aria-label="${L.close}">✕</button></header>
      <div class="chips" role="group">${RANGES.filter((r) => (r.fc ? this.hasFc() : !src.only)).map((r) => `<button type="button" data-k="${r.k}">${L[r.k]}</button>`).join('')}</div>
      <div class="sum"></div><div class="plot" tabindex="0" role="group"><svg aria-hidden="true"></svg><div class="tip" hidden aria-live="polite"></div><div class="info" hidden></div></div>
      <p class="note"></p><details class="tab" hidden><summary>${L.table}</summary><div></div></details>${src.id ? `<button type="button" class="more">${L.more}</button>` : ''}</div>`;
    this.card.shadowRoot.append(D);
    const q = (s) => D.querySelector(s);
    q('.x').addEventListener('click', () => this.close());
    D.addEventListener('click', (e) => { e.stopPropagation(); if (e.target === D) this.close(); });
    D.addEventListener('close', () => { if (this.el === D) this.close(); });
    D.querySelectorAll('[data-k]').forEach((b) => b.addEventListener('click', () => { this.k = b.dataset.k; this.load(); }));
    if (q('.more')) q('.more').addEventListener('click', () => { this.close(); this.card._moreInfo(src.id); });
    const P = q('.plot');
    P.addEventListener('pointermove', (e) => this.hover(e.clientX - P.getBoundingClientRect().left));
    P.addEventListener('pointerdown', (e) => this.hover(e.clientX - P.getBoundingClientRect().left));
    P.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') this.point(null); });
    P.addEventListener('keydown', (e) => {
      const n = this.pts ? this.pts.length : 0; const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (!n || !s) return;
      e.preventDefault();
      this.point(Math.max(0, Math.min(n - 1, (this.at === null ? n : this.at) + s)));
    });
    this.ro = new ResizeObserver(() => this.draw());
    this.ro.observe(P);
    D.showModal();
    this.load();
    return true;
  }

  close() {
    if (!this.el) return;
    const D = this.el;
    this.el = null;
    this.req = null;
    this.ro.disconnect();
    if (D.open) D.close();
    D.remove();
  }

  async load() {
    const R = RANGES.find((r) => r.k === this.k); const L = this.L;
    this.el.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === this.k)));
    const tok = this.req = {};
    this.el.querySelector('.tab').hidden = true;
    this.el.querySelector('.plot').classList.add('busy');
    if (!this.data) this.info(L.loading);
    const to = Date.now(); const from = R.cmp ? +new Date(new Date(to).getFullYear() - (this.src.id ? CMP_YEARS - 1 : 3), 0, 1) : to - R.d * DAY;
    let data = null; let failed = false;
    if (R.cmp) R.d = Math.ceil((to - from) / DAY);
    try { data = R.fc ? this.forecast() : this.src.bars ? await this.rain(R, from, to) : await this.line(R, from, to); if (R.cmp && data) data = this.years(data, to); } catch (e) {
      console.warn(`[${TAG}] history:`, e);
      failed = true;
    }
    if (this.req !== tok || !this.el) return;
    this.data = { R, from: R.fc && data ? data.from : from, to: R.fc && data ? data.from + DAY : to, ...(data || { pts: [] }) };
    this.el.querySelector('.plot').classList.remove('busy');
    const has = this.data.pts.some((p) => p.v !== null);
    this.info(has ? '' : failed ? L.failed : L.noHist);
    this.at = null;
    if (R.cmp && has) this.legend();
    this.draw();
  }

  /* ---- Daten ---- */

  read(v) {
    const st = this.card._hass.states[this.src.id];
    return v === null || v === undefined ? null : READ[this.src.role](v, (st && st.attributes) || {}, false);
  }

  async stats(id, from, to, period, types) {
    const a = await this.card._hass.callWS({ type: 'recorder/statistics_during_period', start_time: new Date(from).toISOString(), end_time: new Date(to).toISOString(), statistic_ids: [id], period, types });
    return (a && a[id]) || [];
  }

  /** Einzelwerte als [Zeit, Wert]. Bei der Wetter-Entität stecken sie in den Attributen. */
  async raw(from, to) {
    const { id, w, role } = this.src;
    const start = Math.max(from, to - 31 * DAY);
    const a = await this.card._hass.callWS({ type: 'history/history_during_period', start_time: new Date(start).toISOString(), end_time: new Date(to).toISOString(), entity_ids: [id], minimal_response: !w, no_attributes: !w, significant_changes_only: false });
    let at = ((this.card._hass.states[id] || {}).attributes) || {};
    return ((a && a[id]) || []).map((x) => { if (x.a) at = { ...at, ...x.a }; return [(x.lu || x.lc) * 1000, READ[role](x.s, at, w)]; });
  }

  async line(R, from, to) {
    const { role, id, w } = this.src;
    const now = this.card._read(role);
    if (!id) return this.demo(R, from, to);
    if (R.line !== 'raw' && !w) {
      const rows = await this.stats(id, from, to, R.line, ['mean', 'min', 'max']);
      if (rows.some((x) => x.mean !== null && x.mean !== undefined)) {
        const pts = rows.map((x) => ({ a: x.start, b: Math.min(x.end, to), v: this.read(x.mean), lo: this.read(x.min), hi: this.read(x.max) }));
        const g = role === 'w' && this.card._config.wind_gust;
        if (g) {
          const st = this.card._hass.states[g];
          const top = new Map((await this.stats(g, from, to, R.line, ['max'])).map((x) => [x.start, READ.g(x.max, (st && st.attributes) || {}, false)]));
          pts.forEach((p) => { const x = top.get(p.a); if (x !== null && x !== undefined) p.hi = Math.max(p.hi, x); });
        }
        return { pts, unit: R.line, band: true, now };
      }
    }
    const ser = await this.raw(from, to);
    if (!ser.length) return { pts: [] };
    const step = R.line === 'raw' ? DAY / 96 : R.line === 'hour' ? HOUR : 0;
    const bins = step ? Array.from({ length: Math.round((to - from) / step) }, (_, i) => ({ a: from + i * step, b: from + (i + 1) * step })) : binsOf(from, to, 'day');
    const pts = [];
    let i = 0; let held = null;
    bins.forEach((x) => {
      const b = Math.min(x.b, to); let lo = held; let hi = held;
      while (i < ser.length && ser[i][0] < b) { const y = ser[i][1]; held = y; if (y !== null) { lo = lo === null ? y : Math.min(lo, y); hi = hi === null ? y : Math.max(hi, y); } i += 1; }
      if (b > ser[0][0]) pts.push({ a: x.a, b, v: meanOf(ser, Math.max(x.a, ser[0][0]), b), lo, hi });
    });
    return { pts, unit: R.line, band: R.line !== 'raw', now };
  }

  async rain(R, from, to) {
    const { id } = this.src;
    if (!id) return this.demo(R, from, to);
    const bins = binsOf(R.rain === 'hour' ? to - 23 * HOUR : R.rain === 'h3' ? from + 3 * HOUR : R.d <= 30 ? floorTo(to, 'day') - (R.d - 1.5) * DAY : from, to, R.rain);
    const a = bins[0].a;
    const put = (t, v) => { const b = bins.find((x) => t >= x.a && t < x.b); if (b) b.v = (b.v || 0) + v; };
    const fine = R.d <= 7;
    let rows = R.d > 1 ? await this.stats(id, a - (fine ? HOUR : 0), to, fine ? 'hour' : 'day', ['change', 'max']) : [];
    rows = rows.filter((x) => (x.change !== null && x.change !== undefined) || (x.max !== null && x.max !== undefined));
    let first = rows.length ? rows[0].start : null;
    let seen = a;                       // bis hierhin reicht die Statistik
    if (rows.length) {
      const sum = rows.some((x) => x.change !== null && x.change !== undefined);
      if (sum) rows.forEach((x) => { if (x.start >= a) put(x.start, Math.max(0, this.read(x.change || 0) || 0)); });
      else if (fine) { const ser = rows.map((x) => [x.start, this.read(x.max)]); rows.forEach((x) => { if (x.start >= a) put(x.start, riseOf(ser, x.start - 1, x.start)); }); }
      else if (this.card._config.rain_total_mode === 'counter') { const ser = rows.map((x) => [x.start, this.read(x.max)]); rows.forEach((x) => put(x.start, riseOf(ser, x.start - 1, x.start))); }
      else rows.forEach((x) => put(x.start, this.read(x.max) || 0));
      seen = fine ? rows[rows.length - 1].end : to;
    }
    if (!rows.length || fine) {         // Rest seit der letzten vollen Stunde, oder alles aus dem Verlauf
      const ser = await this.raw(seen - HOUR, to);
      if (ser.length) {
        if (first === null) first = ser[0][0];
        const start = Math.max(seen, rows.length ? 0 : ser[0][0]);
        bins.forEach((x) => { const p = Math.max(x.a, start); const q = Math.min(x.b, to); if (q > p) x.v = (x.v || 0) + riseOf(ser, p, q); });
      }
    } else {                            // die Tageswerte enthalten die laufende Stunde noch nicht
      const last = rows[rows.length - 1]; const day = floorTo(to, 'day');
      const cur = this.card._V ? this.card._V.s : null;
      const had = last.start >= day ? Math.max(0, this.read(last.change === null || last.change === undefined ? last.max : last.change) || 0) : 0;
      if (cur !== null && cur > had && (this.card._config.rain_total_mode !== 'counter' || last.change !== undefined)) put(to - 1, cur - had);
    }
    return { pts: bins, unit: R.rain, bars: true, first };
  }

  /** Stundenwerte der nächsten 24 Stunden */
  forecast() {
    const F = this.card._F; const { role, bars } = this.src;
    if (!F) return null;
    const v = F[role === 's' ? 'r' : role]; const mid = (a, i) => (a[i] === null ? null : a[i + 1] === null || a[i + 1] === undefined || bars || role === 'r' ? a[i] : (a[i] + a[i + 1]) / 2);
    const pts = Array.from({ length: 24 }, (_, i) => ({ a: F.from + i * HOUR, b: F.from + (i + 1) * HOUR, v: mid(v, i), lo: null, hi: null, f: role === 't' ? mid(F.f, i) : null, g: role === 'w' ? mid(F.g, i) : null }));
    return { from: F.from, pts, unit: 'hour', bars };
  }

  /** Tageswerte oder Monatssummen nach Kalenderjahr und Monat ordnen, neuestes Jahr zuerst */
  years(d, to) {
    const by = new Map(); let first = null;
    d.pts.forEach((p) => {
      if (p.v === null || p.v === undefined) return;
      if (first === null) first = p.a;
      const t = new Date((p.a + p.b) / 2); const y = t.getFullYear(); const m = t.getMonth();
      if (!by.has(y)) by.set(y, Array.from({ length: 12 }, () => null));
      const row = by.get(y); const q = row[m] || (row[m] = { s: 0, n: 0, lo: null, hi: null }); const len = d.bars ? 1 : p.b - p.a;
      q.s += p.v * len; q.n += len;
      if (p.lo !== null && p.lo !== undefined) q.lo = q.lo === null ? p.lo : Math.min(q.lo, p.lo);
      if (p.hi !== null && p.hi !== undefined) q.hi = q.hi === null ? p.hi : Math.max(q.hi, p.hi);
    });
    const start = d.first ? Math.max(d.first, d.pts[0].a) : first; const now = new Date(to).getFullYear();
    const list = [...by.keys()].sort((a, b) => b - a).map((y) => {
      const m = by.get(y).map((q) => q && { v: d.bars ? q.s : q.s / q.n, lo: q.lo, hi: q.hi });
      const sum = by.get(y).reduce((a, q) => (q ? { s: a.s + q.s, n: a.n + q.n } : a), { s: 0, n: 0 });
      const from = start !== null && new Date(start).getFullYear() === y && start - +new Date(y, 0, 1) > 1.5 * DAY ? start : null;
      return { y, m, all: d.bars ? sum.s : sum.s / sum.n, slot: now - y, from, run: y === now };
    });
    return { years: list, bars: d.bars, first: start, pts: list.flatMap((x) => x.m.filter(Boolean)) };
  }

  shown(i) { const { y } = this.data.years[i]; return this.off.has(y) ? this.off.get(y) : i < CMP_ON; }

  /** Jahre zum Ein- und Ausblenden, mit Jahresmittel oder Jahressumme */
  legend() {
    const d = this.data; const L = this.L; const sum = this.el.querySelector('.sum');
    const [r, g, b] = (getComputedStyle(this.el).color.match(/[\d.]+/g) || [255, 255, 255]).map(Number);
    this.col = YCOL[r + g + b > 380 ? 'dark' : 'light'];
    sum.innerHTML = d.years.map((x, i) => `<button type="button" class="yr" data-i="${i}"><i style="background:${this.col[x.slot]}"></i><b>${x.y}</b> ${this.num(this.show(x.all))} ${this.unit()}<small>${x.from ? `${L.from} ${this.time(x.from, { day: 'numeric', month: 'short' })}` : x.run ? L.toDate : d.bars ? L.total : L.mean}${this.bft(this.show(x.all))}</small></button>`).join('');
    sum.querySelectorAll('.yr').forEach((e) => {
      const i = Number(e.dataset.i);
      const set = () => e.setAttribute('aria-pressed', String(this.shown(i)));
      set();
      e.addEventListener('click', () => { this.off.set(d.years[i].y, !this.shown(i)); set(); this.draw(); });
    });
    const T = this.el.querySelector('.tab'); T.hidden = false;
    const cell = (q) => (q ? this.num(this.show(q.v)) : '–');
    T.querySelector('div').innerHTML = `<table><thead><tr><th scope="col">${this.unit()}</th>${d.years.map((x) => `<th scope="col">${x.y}</th>`).join('')}</tr></thead><tbody>${Array.from({ length: 12 }, (_, m) => `<tr><th scope="row">${this.time(+new Date(2026, m, 15), { month: 'short' })}</th>${d.years.map((x) => `<td>${cell(x.m[m])}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }

  drawYears(w, h, svg) {
    const d = this.data; const L = this.L; const { role } = this.src;
    const on = d.years.filter((_, i) => this.shown(i)).reverse();   // links das älteste Jahr
    const all = on.flatMap((x) => x.m.filter(Boolean).map((q) => this.show(q.v)));
    this.el.querySelector('.note').textContent = [d.bars ? L.cmpRain : L.cmpLine, d.years.length < 2 ? L.cmpOne : ''].filter(Boolean).join(' ');
    this.pts = [];
    if (!all.length) { svg.innerHTML = ''; return; }
    let lo = d.bars ? 0 : Math.min(...all); let hi = Math.max(...all, d.bars ? 1 : -Infinity);
    const min = { t: 4, h: 10, p: 6, w: 5, r: 1 }[role] || 0;
    if (!d.bars && hi - lo < min) { const m = (hi + lo) / 2; lo = m - min / 2; hi = m + min / 2; }
    if (['h', 'w', 'r'].includes(role)) lo = Math.max(0, lo);
    const { ticks, step } = niceTicks(lo, hi, 4);
    const y0 = ticks[0]; const y1 = role === 'h' ? Math.min(100, ticks[ticks.length - 1]) : ticks[ticks.length - 1];
    const lab = ticks.filter((t) => t <= y1).map((t) => [t, this.num(t, step < 1 ? 1 : 0)]);
    const left = 12 + Math.max(...lab.map((q) => q[1].length)) * 7; const right = w - 10; const top = 10; const bot = h - 24; const mw = (right - left) / 12;
    const Y = (v) => bot - ((v - y0) / (y1 - y0)) * (bot - top); const f = (x) => x.toFixed(1);
    let s = lab.map(([t, x]) => `<line x1="${left}" x2="${right}" y1="${f(Y(t))}" y2="${f(Y(t))}" class="g"/><text x="${left - 6}" y="${f(Y(t) + 4)}" text-anchor="end">${x}</text>`).join('');
    const every = mw < 34 ? 2 : 1;
    this.pts = Array.from({ length: 12 }, (_, m) => {
      const x = left + (m + 0.5) * mw;
      if (m % every === 0) s += `<text x="${f(x)}" y="${h - 6}" text-anchor="middle">${this.time(+new Date(2026, m, 15), { month: 'short' })}</text>`;
      return { x, m, rows: on.filter((q) => q.m[m]).reverse() };
    }).filter((p) => p.rows.length);
    if (d.bars) {
      const gap = mw * 0.2; const slot = (mw - gap) / on.length; const bw = Math.min(24, Math.max(1.2, slot - (slot > 5 ? 2 : 0.8)));
      on.forEach((x, k) => x.m.forEach((q, m) => {
        if (!q || q.v <= 0.004) return;
        const a = left + (m + 0.5) * mw + (k - (on.length - 1) / 2) * Math.min(slot, 26) - bw / 2; const y = Y(q.v); const r = Math.min(4, bw / 2, bot - y);
        s += `<path d="M${f(a)} ${bot}V${f(y + r)}Q${f(a)} ${f(y)} ${f(a + r)} ${f(y)}H${f(a + bw - r)}Q${f(a + bw)} ${f(y)} ${f(a + bw)} ${f(y + r)}V${bot}Z" fill="${this.col[x.slot]}"/>`;
      }));
    } else {
      on.forEach((x) => {
        let path = ''; let pen = false; let dots = '';
        x.m.forEach((q, m) => {
          if (!q) { pen = false; return; }
          const px = f(left + (m + 0.5) * mw); const py = f(Y(this.show(q.v)));
          path += `${pen ? 'L' : 'M'}${px} ${py}`; pen = true;
          dots += `<circle cx="${px}" cy="${py}" r="4" fill="${this.col[x.slot]}" class="dot"/>`;
        });
        s += `<path d="${path}" fill="none" stroke="${this.col[x.slot]}" stroke-width="${x.run ? 3 : 2}" stroke-linejoin="round" stroke-linecap="round"/>${dots}`;
      });
    }
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = `${s}<line class="cur" y1="${top}" y2="${bot}" visibility="hidden"/>`;
    this.box = { left, right, w };
  }

  /** Beispielwerte für den Demomodus */
  demo(R, from, to) {
    const V = this.card._collect(); const { role } = this.src;
    const n = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5; return s - Math.floor(s); };
    if (this.src.bars) {
      const pts = binsOf(from + (R.d < 4 ? HOUR : 0), to, R.rain);
      const days = (pts[0].b - pts[0].a) / DAY;
      pts.forEach((x, i) => { x.v = days < 1 ? (n(i) > 0.72 ? n(i + 7) * 2.4 : 0) : Math.max(0, n(i) - 0.35) * 11 * Math.sqrt(days) * 1.6; });
      return { pts, unit: R.rain, bars: true };
    }
    const amp = { t: [4, 9], h: [12, 8], p: [2, 12], w: [6, 9] }[role];
    const step = R.line === 'raw' ? DAY / 96 : R.line === 'hour' ? HOUR : DAY; const N = Math.round((to - from) / step);
    const y = (ms) => { const d = (ms - to) / DAY; return amp[0] * (role === 't' || role === 'w' ? Math.sin(d * 6.28 + 1) - Math.sin(1) : Math.sin(d * 2.1)) + amp[1] * (Math.sin(d / 5.3) * 0.5 + (role === 't' ? 1 - Math.cos((d / 365) * 6.28) : Math.sin(d / 2.7) * 0.5)); };
    const lim = (v) => (role === 'h' ? Math.max(20, Math.min(100, v)) : role === 'w' ? Math.max(0, v) : v);
    const pts = Array.from({ length: N }, (_, i) => { const a = from + i * step; const v = V[role] + (R.cmp ? (n(new Date(a).getFullYear() * 12 + new Date(a).getMonth()) - 0.5) * amp[0] * (a > to - 20 * DAY ? 0 : 1) : 0) + (step === DAY ? y(a) - y(a) * 0.2 : y(a)) - (y(to) || 0); const s = step === DAY ? amp[0] : 0.6; return { a, b: a + step, v: lim(v), lo: lim(v - s * (0.7 + n(i) * 0.5)), hi: lim(v + s * (0.7 + n(i + 3) * 0.7)) }; });
    return { pts, unit: R.line, band: R.line !== 'raw', now: V[role] };
  }

  /* ---- Anzeige ---- */

  /** Umrechnung in die angezeigte Einheit */
  show(v) {
    const c = this.card._config; const { role } = this.src;
    if (role === 't' && this.card._sc.M.f) return v * 1.8 + 32;
    return role === 'w' ? v / WIND[c.wind_unit] : v;
  }

  unit() { return { t: this.card._sc.M.f ? '°F' : '°C', h: '%', p: 'hPa', w: this.card._config.wind_unit, s: 'l/m²', r: 'mm/h' }[this.src.role]; }

  num(v, n = { h: 0, p: 0, w: this.card._config.wind_unit === 'm/s' ? 1 : 0 }[this.src.role]) {
    const m = n === undefined ? 1 : n;
    return new Intl.NumberFormat(LOCALE[this.card._lang], { minimumFractionDigits: m, maximumFractionDigits: m, useGrouping: this.src.role !== 'p' }).format(v).replace(/^-(?=0([.,]0*)?$)/, '').replace('-', '−');
  }

  /** Windstärke zu einem Wert in der angezeigten Einheit, sonst leer */
  bft(v) { return this.src.role === 'w' ? ` · Bft ${toBft(v * WIND[this.card._config.wind_unit])}` : ''; }

  time(ms, o) { return new Intl.DateTimeFormat(LOCALE[this.card._lang], o).format(new Date(ms)); }

  info(text) { const e = this.el.querySelector('.info'); e.textContent = text; e.hidden = !text; }

  draw() {
    const d = this.data;
    if (!d || !this.el) return;
    const L = this.L; const P = this.el.querySelector('.plot'); const svg = P.querySelector('svg');
    const w = P.clientWidth; const h = P.clientHeight;
    if (d.years) { this.point(null); if (w >= 80) this.drawYears(w, h, svg); return; }
    const pts = this.pts = d.pts.filter((p) => p.v !== null && p.v !== undefined).map((p) => ({ ...p, f: p.f === null || p.f === undefined ? null : this.show(p.f), g: p.g === null || p.g === undefined ? null : this.show(p.g), v: this.show(p.v), lo: d.band && p.lo !== null ? this.show(p.lo) : null, hi: d.band && p.hi !== null ? this.show(p.hi) : null }));
    this.point(null);
    const sum = this.el.querySelector('.sum'); const note = this.el.querySelector('.note');
    if (!pts.length || w < 80) { svg.innerHTML = ''; sum.textContent = ''; note.textContent = ''; return; }
    const all = pts.flatMap((p) => [p.v, p.lo, p.hi, p.f]).filter((x) => x !== null && x !== undefined);
    if (!d.bars && d.now !== null && d.now !== undefined) all.push(this.show(d.now));
    let lo = d.bars ? 0 : Math.min(...all); let hi = Math.max(...all);
    if (!d.bars) { const min = { t: 4, h: 10, p: 6, w: 5, r: 1 }[this.src.role]; if (hi - lo < min) { const m = (hi + lo) / 2; lo = m - min / 2; hi = m + min / 2; } if (['h', 'w', 'r'].includes(this.src.role)) lo = Math.max(0, lo); }
    if (d.bars) hi = Math.max(hi, 1);
    const { ticks, step } = niceTicks(lo, hi, 4);
    const y0 = ticks[0]; const y1 = this.src.role === 'h' ? Math.min(100, ticks[ticks.length - 1]) : ticks[ticks.length - 1];
    const dec = step < 1 ? 1 : 0;
    const lab = ticks.filter((t) => t <= y1).map((t) => [t, this.num(t, dec)]);
    const left = 12 + Math.max(...lab.map((q) => q[1].length)) * 7; const right = w - 10; const top = 10; const bot = h - 24;
    const from = d.bars ? d.pts[0].a : d.from; const to = d.bars ? d.pts[d.pts.length - 1].b : d.to;
    const X = this.X = (t) => left + ((t - from) / (to - from)) * (right - left);
    const Y = this.Y = (v) => bot - ((v - y0) / (y1 - y0)) * (bot - top);
    const f = (x) => x.toFixed(1); const col = HCOL[this.src.role];
    let s = lab.map(([t, x]) => `<line x1="${left}" x2="${right}" y1="${f(Y(t))}" y2="${f(Y(t))}" class="g"/><text x="${left - 6}" y="${f(Y(t) + 4)}" text-anchor="end">${x}</text>`).join('');
    // Zeitachse
    const D = d.R.d; let last = -99; let t = floorTo(from, D > 40 ? 'month' : 'day');
    const o = D === 1 ? { hour: '2-digit', minute: '2-digit' } : D <= 7 ? { weekday: 'short' } : D < 40 ? { day: 'numeric', month: 'numeric' } : { month: 'short' };
    while (t < to) {
      const mid = d.bars && d.unit === (D > 40 ? 'month' : 'day') ? (nextOf(t, d.unit) - t) / 2 : 0;
      const x = X(t + mid); const tx = this.time(t, o); const half = tx.length * 3.4;
      if (t >= from && x - half > last + 10 && x + half < w) { s += `<line x1="${f(x)}" x2="${f(x)}" y1="${bot}" y2="${bot + 4}" class="g"/><text x="${f(x)}" y="${h - 6}" text-anchor="${x - half < 0 ? 'start' : 'middle'}">${tx}</text>`; last = x + half; }
      if (D === 1) { const q = new Date(t); q.setHours(q.getHours() + 3); t = +q; } else t = nextOf(t, D > 40 ? 'month' : 'day');
    }
    if (d.bars) {
      pts.forEach((p) => {
        const a = X(p.a); const b = X(p.b); const bw = Math.min(24, Math.max(1.5, b - a - 2)); const x = (a + b) / 2 - bw / 2; const y = Y(p.v); const r = Math.min(4, bw / 2, bot - y);
        p.x = (a + b) / 2;
        if (p.v > 0.004) s += `<path class="b" d="M${f(x)} ${bot}V${f(y + r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}H${f(x + bw - r)}Q${f(x + bw)} ${f(y)} ${f(x + bw)} ${f(y + r)}V${bot}Z" fill="${col}"/>`;
      });
    } else {
      const seg = []; pts.forEach((p, i) => { p.x = Math.max(left, X((p.a + p.b) / 2)); if (!i || p.a - pts[i - 1].b > (p.b - p.a) * 1.5) seg.push([]); seg[seg.length - 1].push(p); });
      if (d.band) seg.forEach((g) => { if (g.length > 1) s += `<path d="M${g.map((p) => `${f(p.x)} ${f(Y(p.hi === null ? p.v : p.hi))}`).join('L')}L${g.slice().reverse().map((p) => `${f(p.x)} ${f(Y(p.lo === null ? p.v : p.lo))}`).join('L')}Z" fill="${col}" opacity=".2"/>`; });
      seg.forEach((g) => { s += `<path d="M${g.map((p) => `${f(p.x)} ${f(Y(p.v))}`).join('L')}${g.length === 1 ? 'h.1' : ''}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`; });
      const fl = pts.filter((p) => p.f !== null);
      if (fl.length > 1) s += `<path d="M${fl.map((p) => `${f(p.x)} ${f(Y(p.f))}`).join('L')}" fill="none" stroke="${col}" stroke-width="2" stroke-dasharray="5 5" stroke-linecap="round"/>`;
      if (d.now !== null && d.now !== undefined) s += `<circle cx="${f(right)}" cy="${f(Y(this.show(d.now)))}" r="4" fill="${col}" class="dot"/>`;
    }
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = `${s}<line class="cur" y1="${top}" y2="${bot}" visibility="hidden"/>`;
    this.box = { left, right, w };
    const cell = (k, v) => `<span><b>${v}</b> ${this.unit()}<small>${k}</small></span>`;
    if (d.bars) {
      const total = pts.reduce((a, p) => a + p.v, 0);
      sum.innerHTML = cell(L.total, this.num(total)) + cell({ hour: L.maxHour, h3: L.max3h, day: L.maxDay, week: L.maxWeek, month: L.maxMonth }[d.unit], this.num(Math.max(...pts.map((p) => p.v))));
    } else {
      const wsum = pts.reduce((a, p) => a + (p.b - p.a), 0);
      const val = (k, v) => cell(k + this.bft(v), this.num(v));
      sum.innerHTML = val(L.min, Math.min(...pts.map((p) => (p.lo === null ? p.v : p.lo)))) + val(L.mean, pts.reduce((a, p) => a + p.v * (p.b - p.a), 0) / wsum) + val(L.max, Math.max(...pts.map((p) => (p.hi === null ? p.v : p.hi))));
    }
    const start = d.first ? Math.max(d.first, from) : pts[0].a;
    const late = start - from > Math.max(1.5 * (pts[0].b - pts[0].a), HOUR);
    note.textContent = d.R.fc ? (pts.some((p) => p.f !== null) ? L.fcNote : '') : [d.band ? (this.src.role === 'w' && this.card._config.wind_gust ? L.bandGust : L.band) : '', late ? `${L.since} ${this.time(start, { day: 'numeric', month: 'long', year: 'numeric' })}` : ''].filter(Boolean).join(' ');
  }

  hover(x) {
    if (!this.pts || !this.pts.length) return;
    let best = 0;
    this.pts.forEach((p, i) => { if (Math.abs(p.x - x) < Math.abs(this.pts[best].x - x)) best = i; });
    this.point(best);
  }

  point(i) {
    this.at = i;
    if (!this.el) return;
    const tip = this.el.querySelector('.tip'); const cur = this.el.querySelector('.cur');
    tip.hidden = i === null;
    if (cur) cur.setAttribute('visibility', i === null ? 'hidden' : 'visible');
    if (i === null) return;
    const p = this.pts[i]; const d = this.data; const L = this.L;
    const day = { weekday: 'short', day: 'numeric', month: 'short', ...(d.R.d > 200 ? { year: 'numeric' } : {}) }; const hm = { hour: '2-digit', minute: '2-digit' };
    const when = d.years ? null : { raw: () => this.time((p.a + p.b) / 2, { weekday: 'short', ...hm }), day: () => this.time(p.a, day), week: () => `${this.time(p.a, { day: 'numeric', month: 'short' })} – ${this.time(p.b - HOUR, { day: 'numeric', month: 'short' })}`, month: () => this.time(p.a, { month: 'long', year: 'numeric' }) }[d.unit]
      || (() => `${this.time(p.a, day)}, ${this.time(p.a, hm)} – ${this.time(p.b, hm)}`);
    tip.textContent = '';
    const add = (tag, text) => { const e = document.createElement(tag); e.textContent = text; tip.append(e); };
    if (d.years) {
      add('small', this.time(+new Date(2026, p.m, 15), { month: 'long' }));
      p.rows.forEach((x) => {
        const q = x.m[p.m]; add('span', ''); const e = tip.lastChild; const k = document.createElement('i'); k.style.background = this.col[x.slot]; const v = document.createElement('b'); v.textContent = `${this.num(this.show(q.v))} ${this.unit()}${this.bft(this.show(q.v))}`;
        e.className = 'row'; e.append(k, v, ` ${x.y}`);
      });
    } else {
      add('b', `${this.num(p.v)} ${this.unit()}${this.bft(p.v)}`);
      if (d.band && p.lo !== null && p.hi !== null) add('span', `${this.num(p.lo)} – ${this.num(p.hi)} ${this.unit()}`);
      if (p.f !== null) add('span', `${L.feels} ${this.num(p.f)} ${this.unit()}`);
      if (p.g !== null) add('span', `${L.gust} ${this.num(p.g)} ${this.unit()}`);
      add('small', when());
    }
    cur.setAttribute('x1', p.x); cur.setAttribute('x2', p.x);
    const tw = tip.offsetWidth;
    tip.style.left = `${Math.max(0, Math.min(this.box.w - tw, p.x > this.box.w / 2 ? p.x - tw - 10 : p.x + 10))}px`;
  }
}

const HIST_CSS = `
.hist{border:0;padding:0;margin:auto;width:min(720px,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 24px);overflow:auto;border-radius:16px;
  background:var(--ha-card-background,var(--card-background-color,#1c1f24));color:var(--primary-text-color,#e8edf4);box-shadow:0 12px 48px rgba(0,0,0,.5);
  font-family:var(--ha-font-family-body,Roboto,"Segoe UI",system-ui,sans-serif);line-height:1.3}
.hist::backdrop{background:rgba(0,0,0,.6)}
.hist .box{padding:16px 18px;box-sizing:border-box}
.hist header{display:flex;align-items:center;justify-content:space-between;gap:12px}.hist h2{margin:0;font-size:20px;font-weight:500}
.hist .x{width:40px;height:40px;margin:-6px -8px -6px 0;text-align:center;border-radius:50%;font-size:17px}
.hist .chips{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}
.hist .chips button{padding:7px 12px;border-radius:18px;border:1px solid var(--divider-color,#3a3f47);font-size:13px;white-space:nowrap}
.hist .chips button[aria-pressed=true]{background:var(--primary-color,#2f8fd4);border-color:transparent;color:var(--text-primary-color,#fff);font-weight:500}
.hist button:focus-visible{outline:2px solid var(--primary-color,#2f8fd4);outline-offset:2px;border-radius:18px}
.hist .sum{display:flex;flex-wrap:wrap;gap:8px 28px;min-height:44px;font-size:14px}.hist .sum b{font-size:20px;font-weight:600}
.hist .sum small{display:block;color:var(--secondary-text-color,#9aa4af);font-size:12px}
.hist .plot{position:relative;height:clamp(180px,38dvh,300px);margin-top:10px;touch-action:pan-y;outline-offset:4px}
.hist svg{position:absolute;inset:0;width:100%;height:100%;transition:opacity .2s}.hist .busy svg{opacity:.45}
.hist text{fill:var(--secondary-text-color,#9aa4af);font-size:12px;font-variant-numeric:tabular-nums}
.hist .g{stroke:var(--divider-color,#3a3f47);stroke-width:1}.hist .cur{stroke:var(--secondary-text-color,#9aa4af);stroke-width:1}
.hist .dot{stroke:var(--ha-card-background,var(--card-background-color,#1c1f24));stroke-width:2}
.hist .tip{position:absolute;top:0;padding:6px 10px;border-radius:8px;background:#0c1016;color:#fff;font-size:13px;white-space:nowrap;pointer-events:none;box-shadow:0 2px 10px rgba(0,0,0,.35)}
.hist .tip>*{display:block}.hist .tip b{font-size:16px}.hist .tip small{opacity:.8}
.hist .tip[hidden],.hist .info[hidden]{display:none}
.hist .info{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--secondary-text-color,#9aa4af);font-size:14px;text-align:center}
.hist .yr{padding:5px 10px 6px;border-radius:10px;border:1px solid var(--divider-color,#3a3f47);font-size:13px;white-space:nowrap}
.hist .sum:has(.yr){gap:6px}.hist .sum .yr b{font-size:15px}.hist .yr i,.hist .tip i{display:inline-block;width:14px;height:4px;border-radius:2px;margin-right:6px;vertical-align:middle}
.hist .yr small{margin-left:20px}.hist .yr[aria-pressed=false]{opacity:.65;border-style:dashed}
.hist .tip .row{margin-top:2px}.hist .tip .row b{font-size:14px;font-variant-numeric:tabular-nums}
.hist .tab{margin-top:8px;font-size:13px}.hist .tab[hidden]{display:none}.hist summary{cursor:pointer;padding:6px 0}.hist .tab div{overflow-x:auto}
.hist table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}.hist th,.hist td{padding:4px 8px;text-align:right;border-bottom:1px solid var(--divider-color,#3a3f47);font-weight:400;white-space:nowrap}.hist th:first-child{text-align:left}.hist thead th{font-weight:600}
.hist .note{margin:8px 0 0;min-height:16px;font-size:12px;color:var(--secondary-text-color,#9aa4af)}
.hist .more{margin-top:10px;font-size:14px;color:var(--primary-color,#5fb0ea);padding:6px 0}
`;

class WeatherCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._ser = {};
    this._hist = 'none';
    this._visible = true;
    this._panel = new HistoryPanel(this);
    this._T = { t: 12, h: 60, r: 0, s: 0, w: 6, g: 8, d: 250, n: 0 };
    this._calm = matchMedia('(prefers-reduced-motion: reduce)');
    this._tick = this._tick.bind(this);
    this._onVis = () => this._run();
  }

  static getConfigForm() {
    const root = document.querySelector('home-assistant');
    const L = I18N[langOf(root && root.hass)];
    const ent = (domain, cls) => ({ entity: { filter: [{ domain, ...(cls ? { device_class: cls } : {}) }] } });
    const any = { entity: { filter: [{ domain: 'sensor' }] } };
    const sel = (list) => ({ select: { mode: 'dropdown', options: list } });
    const sect = (name, schema, expanded) => ({ type: 'expandable', name: '', title: L[name], flatten: true, expanded: !!expanded, schema });
    return {
      schema: [
        { name: 'view', selector: sel(VIEWS.map((v) => ({ value: v, label: L[v] }))) },
        sect('s_base', [
          { name: 'temperature', selector: ent('sensor', 'temperature') },
          { name: 'humidity', selector: ent('sensor', 'humidity') },
          { name: 'pressure', selector: { entity: { filter: [{ domain: 'sensor', device_class: ['atmospheric_pressure', 'pressure'] }] } } },
        ], true),
        sect('forecast', [
          { name: 'weather', selector: ent('weather') },
          { name: 'show_forecast', selector: { boolean: {} } },
        ], true),
        sect('s_rain', [
          { name: 'rain', selector: ent('binary_sensor') },
          { name: 'rain_total', selector: any },
          { name: 'rain_total_mode', selector: sel([{ value: 'day', label: L.m_day }, { value: 'counter', label: L.m_counter }]) },
          { name: 'rain_rate', selector: any },
        ]),
        sect('s_wind', [
          { name: 'wind_speed', selector: any },
          { name: 'wind_gust', selector: any },
          { name: 'wind_direction', selector: any },
          { name: 'wind_unit', selector: sel(['km/h', 'm/s', 'kn', 'mph'].map((u) => ({ value: u, label: u }))) },
        ]),
        sect('s_look', [
          { name: 'tap_switch', selector: { boolean: {} } },
          { name: 'return_after', selector: { number: { min: 0, max: 3600, mode: 'box' } } },
          { name: 'height', selector: { number: { min: 160, max: 800, mode: 'box' } } },
          { name: 'language', selector: sel([{ value: 'auto', label: L.auto }, { value: 'en', label: 'English' }, { value: 'de', label: 'Deutsch' }, { value: 'fr', label: 'Français' }, { value: 'ja', label: '日本語' }]) },
          { name: 'demo', selector: { boolean: {} } },
        ]),
      ],
      computeLabel: (s) => L[`f_${s.name}`],
      computeHelper: (s) => (s.name === 'demo' ? `Version ${VERSION}` : L[`h_${s.name}`]),
    };
  }

  static getStubConfig(hass) {
    const w = Object.keys((hass && hass.states) || {}).find((e) => e.startsWith('weather.'));
    return w ? { view: 'ring', weather: w } : { view: 'ring', demo: true };
  }

  setConfig(config) {
    if (!config || typeof config !== 'object') throw new Error('Invalid configuration');
    if (config.view && !VIEWS.includes(config.view)) throw new Error(`view: ${VIEWS.join(' | ')}`);
    this._config = { view: 'ring', tap_switch: true, show_forecast: true, return_after: 60, wind_unit: 'km/h', rain_total_mode: 'day', ...config };
    if (!WIND[this._config.wind_unit]) this._config.wind_unit = 'km/h';
    this._view = this._config.view;
    this._ser = {};
    this._hist = 'none';
    this._snap = true;
    this._stopFeeds();
    this._build();
    if (this._hass) { this._update(); this._startFeeds(); }
  }

  set hass(hass) {
    const first = !this._hass;
    const langNew = first || langOf(this._hass, this._config && this._config.language) !== langOf(hass, this._config && this._config.language);
    const conn = this._hass && this._hass.connection !== hass.connection;
    const old = this._hass;
    this._hass = hass;
    if (!this._config) return;
    if (langNew) this._build();
    if (conn) this._stopFeeds();
    if (langNew || conn || old.states['sun.sun'] !== hass.states['sun.sun'] || this._ids().some((id) => old.states[id] !== hass.states[id])) this._update();
    this._startFeeds();
  }

  /** Home Assistant nennt hier die Umgebung: 'grid' = Abschnitte, die Höhe kommt vom Raster. */
  set layout(v) { this._layout = v; this.classList.toggle('grid', v === 'grid'); }

  get layout() { return this._layout; }

  getCardSize() { return Math.ceil((this._config && this._config.height ? this._config.height : 360) / 50); }

  getGridOptions() {
    const h = this._config && this._config.height;
    return { columns: 6, rows: h ? Math.max(3, Math.round((h + 8) / 64)) : this._config && this._config.show_forecast === false ? 5 : 6, min_columns: 4, max_columns: 12, min_rows: 3 };
  }

  connectedCallback() {
    this._on = true;
    document.addEventListener('visibilitychange', this._onVis);
    this._calm.addEventListener('change', this._onVis);
    this._io = new IntersectionObserver((e) => { this._visible = e[e.length - 1].isIntersecting; this._run(); });
    this._io.observe(this);
    this._ro = new ResizeObserver(() => { if (this._calm.matches) this._still(); });
    this._ro.observe(this);
    if (this._config && this._hass) { this._update(); this._startFeeds(); }
    this._run();
  }

  disconnectedCallback() {
    this._on = false;
    this._panel.close();
    document.removeEventListener('visibilitychange', this._onVis);
    this._calm.removeEventListener('change', this._onVis);
    this._io.disconnect();
    this._ro.disconnect();
    clearTimeout(this._back);
    clearTimeout(this._dotT);
    this._stopFeeds();
    cancelAnimationFrame(this._raf);
    this._raf = 0;
  }

  /* -------------------- Daten -------------------- */

  _ids() { return [...new Set([...Object.values(KEY), 'rain', 'weather'].map((k) => this._config[k]).filter(Boolean))]; }

  /** Quelle einer Rolle: eigener Sensor, sonst die Wetter-Entität. */
  _src(role) {
    const own = this._config[KEY[role]];
    if (own) return { id: own, w: false };
    return this._config.weather && FROM_WEATHER.includes(role) ? { id: this._config.weather, w: true } : null;
  }

  /**
   * Taugt rain_rate als Wert pro Stunde? Netatmo meldet unter „Niederschlagsmenge“ nur
   * die Menge des letzten Messintervalls (mm, state_class measurement). Gibt es daneben
   * eine Regenmenge, rechnet die Karte lieber mit deren Zuwachs.
   */
  _rateOk() {
    const c = this._config;
    if (!c.rain_rate) return false;
    const a = (this._hass.states[c.rain_rate] || {}).attributes || {};
    return !(c.rain_total && a.state_class === 'measurement' && /^(mm|cm|in|l\/m²)$/i.test(a.unit_of_measurement || ''));
  }

  /** Sonne und Jahreszeit am Ort von Home Assistant, für jetzt und die letzten 24 Stunden. */
  _sky(demo) {
    const cfg = this._hass.config || {};
    let lat = num(cfg.latitude); let lon = num(cfg.longitude); let ms = Date.now();
    if (demo) { lat = 50; lon = 10; ms = Date.UTC(2026, Math.floor(demo.mo), 1 + (demo.mo % 1) * 30, demo.n ? 22 : 9); }
    const known = lat !== null && lon !== null;
    const out = { mo: seasonOf(ms, known ? lat : 50), sun: { e: 40, f: 0.5, q: 0.7 }, day: null, next: null, ms };
    if (known) {
      out.sun = sunAt(ms, lat, lon);
      out.day = Array.from({ length: 49 }, (_, i) => sunAt(ms - (48 - i) * HOUR / 2, lat, lon).e);
      out.next = Array.from({ length: 49 }, (_, i) => sunAt(Math.floor(ms / HOUR) * HOUR + (i * HOUR) / 2, lat, lon).e);
      return out;
    }
    // Ohne Ort: Sonnen-Entität, sonst die Wetter-Entität.
    const s = this._hass.states['sun.sun'];
    const w = this._config.weather && this._hass.states[this._config.weather];
    const e = s ? num((s.attributes || {}).elevation) : null;
    if (e !== null) out.sun.e = e;
    else if (s ? s.state === 'below_horizon' : w && w.state === 'clear-night') out.sun.e = -20;
    return out;
  }

  _read(role) {
    const q = this._src(role);
    const st = q && this._hass.states[q.id];
    if (!st || st.state === 'unavailable' || st.state === 'unknown') return null;
    return READ[role](st.state, st.attributes || {}, q.w);
  }

  _startFeeds() {
    if (!this._on || !this._hass || !this._config) return;
    if (this._config.demo) {
      if (!this._demoTimer) { this._demoI = this._demoI || 0; this._demoTimer = setInterval(() => { this._demoI = (this._demoI + 1) % DEMO.length; this._update(); }, 12000); }
      return;
    }
    if (!this._histTimer) {
      this._histTimer = setInterval(() => { this._loadHistory(); this._update(); }, HISTORY_MS);
      this._loadHistory();
    }
    const src = this._fc ? null : this._fcEntity();
    if (src && this._hass.connection) this._subscribe(src.id, src.type);
  }

  _subscribe(id, type) {
    const tok = { id, type };
    this._fc = tok;
    this._hass.connection.subscribeMessage((ev) => { if (this._fc === tok) { this._forecast = ev.forecast || []; this._update(); } },
      { type: 'weather/subscribe_forecast', forecast_type: type, entity_id: id })
      .then((un) => { if (this._fc === tok) tok.un = un; else un(); })
      .catch(() => {
        if (this._fc !== tok) return;
        if (type === 'hourly') this._subscribe(id, 'daily');   // Dienst ohne stündliche Vorhersage
        else { this._forecast = []; this._update(); }
      });
  }

  /** Quelle der Vorhersage: die eingestellte Wetter-Entität, sonst die erste mit Stundenwerten, sonst mit Tageswerten. */
  _fcEntity() {
    const S = this._hass.states; const own = this._config.weather;
    const bits = (id) => Number((S[id].attributes || {}).supported_features) || 0;
    const type = (id) => (bits(id) & 2 ? 'hourly' : bits(id) & 1 ? 'daily' : bits(id) & 4 ? 'twice_daily' : null);
    if (own && (!S[own] || (S[own].attributes || {}).supported_features === undefined || type(own))) return { id: own, type: (S[own] && type(own)) || 'hourly' };
    if (this._fcSeen && Date.now() - this._fcSeen < 30e3) return null;   // nicht bei jeder Änderung alles durchsuchen
    this._fcSeen = Date.now();
    const all = Object.keys(S).filter((id) => id.startsWith('weather.')).sort().map((id) => ({ id, type: type(id) }));
    return all.find((x) => x.type === 'hourly') || all.find((x) => x.type) || null;
  }

  /** Stundenwerte der Vorhersage, im Demomodus Beispielwerte */
  _hours(sky) {
    if (this._config.demo) {
      const d = DEMO[this._demoI || 0]; const from = Math.floor(sky.ms / HOUR) * HOUR; const row = (f) => Array.from({ length: 25 }, (_, i) => f(i));
      const wave = (i) => Math.sin(((new Date(from + i * HOUR).getHours() - 9) / 24) * Math.PI * 2);
      const T = row((i) => d.t + 3.5 * (wave(i) - wave(0))); const W = row((i) => Math.max(1, d.w * (1 + 0.35 * Math.sin(i * 0.5)))); const hum = row((i) => Math.max(25, Math.min(99, d.h - 8 * (wave(i) - wave(0)))));
      return { from, t: T, h: hum, w: W, f: T.map((x, i) => feelsLike(x, hum[i], W[i])), g: W.map((x) => (x * d.g) / Math.max(1, d.w)), d: row((i) => (d.d + i * 2) % 360), p: row((i) => d.p + d.pt * 0.25 * i * Math.exp(-i / 14)),
        r: Array.from({ length: 24 }, (_, i) => (d.r ? d.r * Math.max(0, Math.sin(i * 0.5 + 1.2)) * 0.6 : 0)) };
    }
    const st = this._fc && this._hass.states[this._fc.id];
    return this._fc && this._fc.type !== 'hourly' ? null : hoursOf(this._forecast, (st && st.attributes) || {}, Date.now());
  }

  _today() {
    const st = this._fc && this._hass.states[this._fc.id];
    return this._config.demo || !this._fc || this._fc.type === 'hourly' ? null : dayOf(this._forecast, (st && st.attributes) || {}, Date.now());
  }

  _stopFeeds() {
    clearInterval(this._histTimer);
    clearInterval(this._demoTimer);
    this._histTimer = 0;
    this._demoTimer = 0;
    this._req = null;
    if (this._fc && this._fc.un) { try { Promise.resolve(this._fc.un()).catch(() => {}); } catch (e) { /* Verbindung schon weg */ } }
    this._fc = null;
    this._fcSeen = 0;
    this._forecast = null;
  }

  async _loadHistory() {
    const roles = 'thprswd'.split('').filter((r) => this._src(r));
    if (!roles.length || !this._hass.callWS) return;
    const tok = {};
    this._req = tok;
    if (this._hist !== 'ok') this._hist = 'loading';
    const now = Date.now();
    const own = [...new Set(roles.map((r) => this._src(r)).filter((q) => !q.w).map((q) => q.id))];
    const wea = roles.some((r) => this._src(r).w) ? [this._config.weather] : [];
    const ask = (ids, attrs) => (ids.length ? this._hass.callWS({
      type: 'history/history_during_period', start_time: new Date(now - 24.5 * HOUR).toISOString(), end_time: new Date(now).toISOString(),
      entity_ids: ids, minimal_response: !attrs, no_attributes: !attrs, significant_changes_only: false,
    }) : Promise.resolve({}));
    try {
      const [a, b] = await Promise.all([ask(own, false), ask(wea, true)]);
      if (this._req !== tok) return;
      const all = { ...a, ...b };
      roles.forEach((role) => {
        const q = this._src(role);
        const cur = ((this._hass.states[q.id] || {}).attributes) || {};
        let at = cur;
        const ser = (all[q.id] || []).map((x) => { if (x.a) at = { ...cur, ...x.a }; return [(x.lu || x.lc) * 1000, READ[role](x.s, at, q.w)]; });
        // Was seit der Abfrage live dazukam, bleibt erhalten.
        const last = ser.length ? ser[ser.length - 1][0] : 0;
        this._ser[role] = ser.concat((this._ser[role] || []).filter((p) => p[0] > last));
      });
      this._hist = Object.values(this._ser).some((s) => s.length > 1) ? 'ok' : 'none';
    } catch (e) {
      if (this._req !== tok) return;
      console.warn(`[${TAG}] history:`, e);
      if (this._hist !== 'ok') this._hist = 'error';
    }
    this._update();
  }

  _collect() {
    const c = this._config;
    const V = { ca: {}, r: null, s: null };
    if (c.demo) {
      const d = DEMO[this._demoI || 0];
      return { ...d, ca: {}, s24: d.s, H: this._demoHistory(d), src: {} };
    }
    const now = Date.now();
    'thpwgdrs'.split('').forEach((r) => {
      V[r] = this._read(r);
      if (r === 'g' || !this._src(r)) return;
      const ser = this._ser[r] || (this._ser[r] = []);
      const last = ser[ser.length - 1];
      if (!last || last[1] !== V[r]) ser.push([now, V[r]]);
      while (ser.length > 2 && ser[1][0] < now - 25 * HOUR) ser.shift();
    });
    const mid = new Date(now); mid.setHours(0, 0, 0, 0);
    const wet = c.rain && this._hass.states[c.rain] ? this._hass.states[c.rain].state : null;
    const S = this._ser;
    const total = S.s || []; const rate = S.r || [];
    const hist = this._hist === 'ok';
    // Regenmenge: gemessen, aus dem Zähler berechnet oder aus der Rate aufsummiert.
    if (c.rain_total && c.rain_total_mode === 'counter') V.s = hist && V.s !== null ? riseOf(total, +mid, now) : null;
    else if (!c.rain_total && c.rain_rate && hist) { V.s = (meanOf(rate, +mid, now) || 0) * ((now - mid) / HOUR); V.ca.s = true; }
    // Pro Stunde: gemessen, Zuwachs der letzten Stunde oder Vorhersage.
    const own = this._rateOk();
    let soon = null;
    if (!own) {
      if (c.rain_total) {
        V.r = hist ? riseOf(total, now - HOUR, now) : null;
        soon = hist ? riseOf(total, now - HOUR / 2, now) * 2 : null;   // Szene: regnet es noch?
      }
      else if (c.weather && this._fc && this._fc.type === 'hourly' && this._fc.id === c.weather && !c.rain_rate && this._forecast && this._forecast.length) {
        const f = this._forecast.filter((x) => +new Date(x.datetime) <= now).pop() || this._forecast[0];
        const wst = this._hass.states[c.weather];
        V.r = toMm(num(f.precipitation), wst && wst.attributes.precipitation_unit);
        V.ca.r = true;
      }
    }
    V.anim = (soon === null ? V.r : soon) || 0;
    if (wet === 'on') V.anim = Math.max(V.anim, 1);
    if (wet === 'off' && !own) V.anim = 0;
    V.wet = wet;
    // 24 Stunden
    const at = (i) => now - (24 - i) * HOUR;
    const fill = (a) => { let p = a.find((x) => x !== null); if (p === undefined) return null; return a.map((x) => { if (x !== null) p = x; return p; }); };
    const H = { t: null, r: null, w: null, d: null, p: null };
    V.pt = null;
    if (hist) {
      const tt = S.t ? fill(Array.from({ length: 25 }, (_, i) => (i === 24 ? V.t : meanOf(S.t, at(i) - HOUR / 2, at(i) + HOUR / 2)))) : null;
      H.t = tt;
      if (c.rain_total) H.r = Array.from({ length: 24 }, (_, i) => riseOf(total, at(i), at(i + 1)));
      else if (c.rain_rate) H.r = Array.from({ length: 24 }, (_, i) => meanOf(rate, at(i), at(i + 1)) || 0);
      if (S.p) {
        H.p = fill(Array.from({ length: 25 }, (_, i) => (i === 24 ? V.p : meanOf(S.p, at(i) - HOUR / 2, at(i) + HOUR / 2))));
        const p3 = meanOf(S.p, now - 3.25 * HOUR, now - 2.75 * HOUR);
        if (p3 !== null && V.p !== null) V.pt = V.p - p3;   // Tendenz über 3 Stunden
      }
      if (S.w) H.w = Array.from({ length: 9 }, (_, i) => (i === 8 ? V.w : meanOf(S.w, at(i * 3) - HOUR, at(i * 3) + HOUR)));
      if (S.d) H.d = Array.from({ length: 9 }, (_, i) => (i === 8 ? V.d : meanDir(S.d, at(i * 3) - HOUR, at(i * 3) + HOUR)));
    }
    V.H = H;
    V.s24 = H.r ? H.r.reduce((a, b) => a + b, 0) : null;
    return V;
  }

  _demoHistory(d) {
    const hs = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5; return s - Math.floor(s); };
    const w = Array.from({ length: 24 }, (_, i) => Math.max(0, Math.sin(i * 0.55 + 0.4) + Math.sin(i * 1.3) * 0.5 - 0.2));
    const last = Math.min(d.r, d.s); w[23] = 0;
    const sum = w.reduce((a, b) => a + b, 0);
    const r = w.map((x) => (x / sum) * (d.s - last)); r[23] = last;
    return {
      p: Array.from({ length: 25 }, (_, i) => d.p - d.pt * ((24 - i) / 3) * 0.6 + Math.sin(i * 0.5) * 0.8 - Math.sin(12) * 0.8),
      t: Array.from({ length: 25 }, (_, i) => d.t + 3 * (Math.sin(((i - 3) / 24) * Math.PI * 2) - Math.sin((21 / 24) * Math.PI * 2))), r,
      w: Array.from({ length: 9 }, (_, i) => (i === 8 ? d.w : d.w * (0.5 + hs(i) * 0.6))), d: Array.from({ length: 9 }, (_, i) => d.d + (i === 8 ? 0 : (hs(i + 3) - 0.5) * 50)),
    };
  }

  /* -------------------- Anzeige -------------------- */

  _update() {
    if (!this._hass || !this._config || !this._el) return;
    const V = this._V = this._collect();
    const c = this._config;
    const lang = langOf(this._hass, c.language);
    const L = I18N[lang];
    const f = (x, n) => (x === null || x === undefined ? '–' : new Intl.NumberFormat(LOCALE[lang], { minimumFractionDigits: n, maximumFractionDigits: n }).format(Object.is(Math.round(x * 10 ** n), -0) ? 0 : x).replace('-', '−'));
    const ca = (k) => (V.ca[k] && V[k] !== null ? L.approx : '');
    const tq = this._src('t');
    const ts = tq && this._hass.states[tq.id];
    const fahr = !c.demo && ts && /F/.test((tq.w ? ts.attributes.temperature_unit : ts.attributes.unit_of_measurement) || '');
    const wu = (x, n = c.wind_unit === 'm/s' ? 1 : 0) => f(x === null || x === undefined ? null : x / WIND[c.wind_unit], n);
    const noRate = V.r === null || V.r === undefined;
    const sky = this._sky(c.demo ? V : null);
    const F = this._F = this._hours(sky);
    const ext = (a) => { const q = (a || []).filter((x) => x !== null); return q.length ? [Math.min(...q), Math.max(...q)] : [null, null]; };
    const deg = (x) => (x === null ? '–' : `${f(fahr ? x * 1.8 + 32 : x, 0)}°`);
    const D = F ? null : this._today();
    const [t0, t1] = D ? D.t : ext(F && F.t); const [f0, f1] = D ? D.f : ext(F && F.f); const w1 = D ? D.w : ext(F && F.w)[1]; const g1 = D ? D.g : ext(F && F.g)[1];
    const rs = D ? D.r : F && F.r.some((x) => x !== null) ? F.r.reduce((a, b) => a + (b || 0), 0) : null;
    const noFc = F || D ? '' : this._fc && this._forecast === null ? L.fcLoad : L.noFc;
    const range = (a, b) => (deg(a) === deg(b) ? deg(a) : `${deg(a)} ${L.to} ${deg(b)}`);
    const text = {
      fh: D ? (D.off ? L.tomorrow : L.today1) : L.fcHead,
      fs: noFc || (D ? `${L.forecast}: ${D.off ? L.tomorrow : L.today1}` : L.fcShort),
      ft: range(t0, t1),
      ff: `${L.feels} ${range(f0, f1)}`,
      fb: w1 === null ? c.wind_unit : `${c.wind_unit} · Bft ${toBft(w1)}`,
      fr: f(rs, 1),
      fw: wu(w1),
      fwu: `${c.wind_unit}${w1 === null ? '' : ` · ${L.bft} ${toBft(w1)}`}`,
      fg: g1 === null ? '' : `${L.gust} ${wu(g1)}`,
      t: V.t === null ? '–' : `${f(fahr ? V.t * 1.8 + 32 : V.t, 1)}°`,
      h: V.h === null ? '–' : `${f(V.h, 0)} %`,
      p: `${V.p === null ? '–' : Math.round(V.p)} hPa`,
      r: noRate && V.wet ? (V.wet === 'on' ? L.rain : L.dry) : ca('r') + f(V.r, 1),
      ru: noRate && V.wet ? '' : L.rate,
      s: ca('s') + f(V.s, 1),
      s24: ca('s') + f(V.s24, 1),
      w: wu(V.w),
      wu: c.wind_unit + (V.d === null ? '' : ` ${L.card[Math.round(V.d / 45) % 8]}`),
      bf: V.w === null || V.w === undefined ? '' : `${L.bft} ${toBft(V.w)}`,
      g: V.g === null ? '' : `${L.gust} ${wu(V.g)}`,
    };
    this.shadowRoot.querySelectorAll('[data-v]').forEach((e) => { const x = text[e.dataset.v]; if (e.textContent !== x) e.textContent = x; });
    this.shadowRoot.querySelectorAll('.arr').forEach((e) => { e.hidden = V.d === null; e.style.transform = `rotate(${(V.d || 0) + 180}deg)`; });
    this.shadowRoot.querySelectorAll('.fcs').forEach((e) => e.classList.toggle('none', !!noFc));
    const rose = V.pt === null || V.pt === undefined ? null : V.pt >= 1 ? 'up' : V.pt <= -1 ? 'down' : 'flat';
    this.shadowRoot.querySelectorAll('.pr').forEach((e) => {
      e.hidden = !c.demo && !c.pressure && V.p === null;
      e.title = rose ? `${L.f_pressure}: ${L[rose]}` : L.f_pressure;
      const a = e.querySelector('.tr3');
      a.hidden = !rose;
      a.style.transform = `rotate(${{ up: 45, flat: 90, down: 135 }[rose] || 0}deg)`;
    });
    const T = this._T;
    if (V.t !== null) T.t = V.t;
    if (V.h !== null) T.h = V.h;
    T.r = V.anim === undefined ? V.r || 0 : V.anim;
    T.s = V.s || 0;
    T.w = V.w || 0;
    T.g = Math.max(T.w, V.g || 0);
    T.d = V.d === null ? 270 : V.d;
    T.n = nightOf(sky.sun.e);
    this._sc.M.sun = sky.sun;
    this._sc.M.mo = sky.mo;
    this._sc.M.f = fahr;
    this._sc.M.h = V.h !== null;
    this._sc.M.d = V.d !== null;
    Object.assign(this._sc.H, V.H, { e: sky.day });
    const full = (a) => { if (!a || !a.some((x) => x !== null)) return null; let p = a.find((x) => x !== null); return a.map((x) => { if (x !== null) p = x; return p; }); };
    Object.assign(this._sc.F, { t: full(F && F.t), f: full(F && F.f), r: F ? F.r.map((x) => x || 0) : null, w: F ? [0, 3, 6, 9, 12, 15, 18, 21, 24].map((i) => F.w[i]) : null, d: F ? [0, 3, 6, 9, 12, 15, 18, 21, 24].map((i) => F.d[i]) : null, e: sky.next });
    const hm = new Intl.DateTimeFormat(LOCALE[lang], { hour: '2-digit', minute: '2-digit' });
    this._sc.M.fx = F ? [0, 6, 12, 18, 24].map((i) => (i ? hm.format(new Date(F.from + i * HOUR)) : L.now)) : [];
    const none = !c.demo && !this._ids().length && !F && !D;
    const msg = none ? L.setup : this._view === 'day' && !V.H.t ? (this._hist === 'loading' ? L.loading : L.noHist) : this._view === 'forecast' ? noFc : '';
    this._el.msg.textContent = msg;
    this._el.msg.hidden = !msg;
    this._place();
    if (this._calm.matches) this._still();
  }

  _build() {
    if (!this._config) return;
    this._panel.close();
    this._lang = langOf(this._hass, this._config.language);
    const L = I18N[this._lang];
    this._sc = makeScenes({ card: [L.card[0], L.card[2], L.card[4], L.card[6]], ago24: L.ago24, ago12: L.ago12, now: L.now });
    const val = (role, inner, cls = '') => `<button type="button" class="v ${cls}" data-role="${role}">${inner}</button>`;
    const strip = (sum, unit) => `<div class="strip">${val('r', '<b data-v="r"></b><small data-v="ru"></small>')}${val('s', `<b data-v="${sum}"></b><small>${unit}</small>`)}${val('h', `<b data-v="h"></b><small>${L.hum}</small>`)}${val('w', `<b><span class="arr">${ARROW}</span><span data-v="w"></span></b><small data-v="wu"></small><small data-v="bf"></small>`)}</div>`;
    const press = val('p', `<span data-v="p"></span><span class="tr3">${ARROW}</span>`, 'pr');
    const html = {
      ring: `${val('t', '<span data-v="t"></span>', 'mid')}${press}
        ${val('r', '<b data-v="r"></b><small data-v="ru"></small>', 'tl')}${val('s', `<b data-v="s"></b><small>${L.today}</small>`, 'tr')}
        ${val('h', `<b data-v="h"></b><small>${L.hum}</small>`, 'bl')}${val('w', '<b data-v="w"></b><small data-v="wu"></small><small data-v="bf"></small><small data-v="g"></small>', 'br')}${this._config.show_forecast ? `<button type="button" class="fcs"><small class="fh"><span data-v="fs"></span><i>›</i></small><span class="fr"><span><b data-v="ft"></b><small data-v="ff"></small></span><span><b data-v="fr"></b><small>${L.fcRain}</small></span><span><b data-v="fw"></b><small data-v="fb"></small></span></span></button>` : ''}`,
      forecast: `<div class="top"><div><small class="hd" data-v="fh"></small>${val('t', '<b data-v="ft"></b><small data-v="ff"></small>', 'dt')}</div><div class="strip">${val('s', `<b data-v="fr"></b><small>${L.fcRain}</small>`)}${val('w', '<b data-v="fw"></b><small data-v="fwu"></small><small data-v="fg"></small>')}</div></div>`,
      window: `${val('t', '<span data-v="t"></span>', 'pane')}${press}${strip('s', L.today)}`,
      day: `<div class="top"><div>${val('t', '<b data-v="t"></b>', 'dt')}${press}</div>${strip('s24', L.in24)}</div>`,
    };
    const fix = this._config.height ? `${Number(this._config.height)}px` : '';
    this.shadowRoot.innerHTML = `<style>${CSS}${HIST_CSS}</style><ha-card><div class="stage${this._config.show_forecast ? ' tall' : ''}"${fix ? ` style="height:${fix}"` : ''}>
      <canvas aria-hidden="true"></canvas>
      ${this._config.tap_switch ? `<button type="button" class="tap" aria-label="${L.next}"></button>` : ''}
      ${VIEWS.map((v) => `<div class="view ${v}">${html[v]}</div>`).join('')}
      <div class="msg" hidden></div><div class="dots" aria-hidden="true">${VIEWS.map(() => '<i></i>').join('')}</div>
    </div></ha-card>`;
    const q = (s) => this.shadowRoot.querySelector(s);
    this._el = { stage: q('.stage'), cv: q('canvas'), msg: q('.msg'), dots: q('.dots') };
    this._ctx = this._el.cv.getContext('2d');
    this._w = 0;
    this.shadowRoot.querySelectorAll('.v').forEach((b) => b.addEventListener('click', () => {
      const r = b.dataset.role; const c = this._config;
      if (this._panel.open(r, this._view === 'forecast')) return;
      const id = r === 'r' || r === 's' ? c.rain || c.weather : null;   // nur Regen ja/nein oder Vorhersage: kein Verlauf
      if (id) this._moreInfo(id);
    }));
    if (q('.tap')) q('.tap').addEventListener('click', () => this._next());
    if (q('.fcs')) q('.fcs').addEventListener('click', () => this._go('forecast'));
    this._show();
  }

  _moreInfo(entityId) { this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId }, bubbles: true, composed: true })); }

  _show() {
    this._el.stage.dataset.view = this._view;
    this._el.dots.querySelectorAll('i').forEach((d, i) => d.classList.toggle('on', VIEWS[i] === this._view));
    this._w = 0;
  }

  _next() { this._go(VIEWS[(VIEWS.indexOf(this._view) + 1) % VIEWS.length]); }

  _go(view) {
    this._view = view;
    this._show();
    this._update();
    this._el.dots.classList.add('see');
    clearTimeout(this._dotT);
    this._dotT = setTimeout(() => this._el.dots.classList.remove('see'), 1600);
    clearTimeout(this._back);
    const s = Number(this._config.return_after);
    if (s > 0 && this._view !== this._config.view) this._back = setTimeout(() => { this._view = this._config.view; this._show(); this._update(); }, s * 1000);
  }

  _fit() {
    const { cv, stage } = this._el;
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return false;
    if (w !== this._w || h !== this._h) {
      const p = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(w * p);
      cv.height = Math.round(h * p);
      this._ctx.setTransform(p, 0, 0, p, 0, 0);
      this._w = w;
      this._h = h;
      this._sc.size(this._view, w, h);
      this._place();
    }
    return true;
  }

  /** Größter Ring, der zwischen die vier Eckwerte und die Ränder passt. */
  _place() {
    if (this._view === 'day' || this._view === 'forecast') { const e = this.shadowRoot.querySelector(`.${this._view} .top`); this._sc.M.top = e.offsetTop + e.offsetHeight + 5; }
    if (this._view !== 'ring' || !this._w) return;
    const strip = this.shadowRoot.querySelector('.fcs'); const fb = strip ? strip.offsetHeight : 0;
    this._el.stage.style.setProperty('--fb', `${fb}px`);
    const w = this._w; const h = this._h - fb; const x = w / 2;
    const box = [...this.shadowRoot.querySelectorAll('.ring .tl,.ring .tr,.ring .bl,.ring .br')]
      .map((e) => [e.offsetLeft, e.offsetTop, e.offsetLeft + e.offsetWidth, e.offsetTop + e.offsetHeight]);
    let best = 0; let y = h / 2;
    for (let i = 0; i <= h * 0.3; i += 1) {   // von der Mitte aus nach oben und unten suchen
      const cy = h / 2 + (i % 2 ? 1 : -1) * Math.ceil(i / 2);
      const o = Math.min(x - 5, cy - 5, h - cy - 5,
        ...box.map(([l, t, r, b]) => Math.hypot(Math.max(l - x, 0, x - r), Math.max(t - cy, 0, cy - b)) - 4));
      if (o > best + 0.5) { best = o; y = cy; }
    }
    const r = Math.max(20, best / 1.2);   // außerhalb des Bildes: Striche und Windpfeil
    this._sc.M.ring = { x, y, r };
    this._el.stage.style.setProperty('--r', `${r.toFixed(1)}px`);
    this._el.stage.style.setProperty('--cy', `${y.toFixed(1)}px`);
  }

  _draw(dt, snap) {
    if (!this._el || !this._fit()) return;
    this._sc.step(this._view, this._ctx, this._w, this._h, this._T, dt, snap);
  }

  /** Bei reduzierter Bewegung: ein stehendes Bild. */
  _still() { if (this._on) for (let i = 0; i < 30; i += 1) this._draw(0.033, true); }

  _run() {
    const go = this._on && this._visible && !document.hidden && !this._calm.matches;
    if (go && !this._raf) { this._last = 0; this._raf = requestAnimationFrame(this._tick); }
    if (!go && this._raf) { cancelAnimationFrame(this._raf); this._raf = 0; }
    if (this._on && this._calm.matches) this._still();
  }

  _tick(now) {
    this._raf = requestAnimationFrame(this._tick);
    const dt = this._last ? Math.min(0.05, (now - this._last) / 1000) : 0.016;
    this._last = now;
    this._draw(dt, this._snap);
    if (this._hass) this._snap = false;
  }
}

const CSS = `
:host{display:block;height:100%}
ha-card{display:block;height:100%;overflow:hidden;border-radius:var(--ha-card-border-radius,12px)}
.stage{position:relative;height:300px;container-type:size;overflow:hidden;border-radius:inherit;background:#14181d;color:#fff;
  font-family:var(--ha-font-family-body,Roboto,"Segoe UI",system-ui,sans-serif);font-variant-numeric:tabular-nums;line-height:1.2}
.stage.tall{height:360px}
:host(.grid) .stage{height:100%;min-height:120px}
canvas,.tap{position:absolute;inset:0;width:100%;height:100%;display:block}
button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;text-align:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
button:focus-visible{outline:2px solid #fff;outline-offset:-3px;border-radius:8px}
.view{position:absolute;inset:0;display:none;pointer-events:none;text-shadow:0 1px 3px rgba(0,0,0,.55)}
.view button{pointer-events:auto}
.stage[data-view=ring] .ring,.stage[data-view=window] .window,.stage[data-view=day] .day,.stage[data-view=forecast] .forecast{display:block}
.hd{display:block;font-size:clamp(10px,min(4.3cqh,3.6cqw),14px);opacity:.85;white-space:nowrap}.forecast .strip{justify-content:flex-end;gap:min(28px,5cqw)}.forecast .strip .v{text-align:right}.forecast .top .dt b{font-size:clamp(17px,min(9cqh,6.4cqw),36px)}
.v b{display:block;font-weight:700;white-space:nowrap}.v small{display:block;font-size:clamp(10px,min(4.3cqh,3.6cqw),14px);white-space:nowrap}
.ring .v{position:absolute}.ring .v b{font-size:clamp(16px,min(8cqh,6cqw),32px)}
.ring .mid{left:50%;top:var(--cy,50%);transform:translate(-50%,-56%);font-weight:700;font-size:calc(var(--r,80px)*.5);white-space:nowrap}
.ring .tl{left:16px;top:12px}.ring .tr{right:16px;top:12px;text-align:right}
.ring .bl{left:16px;bottom:calc(var(--fb,0px) + 10px);color:#8fd0f8}.ring .br{right:16px;bottom:calc(var(--fb,0px) + 10px);text-align:right;color:#ffd45c}
.fcs{position:absolute;left:0;right:0;bottom:0;padding:5px 16px 8px;background:rgba(255,255,255,.07);border-top:1px solid rgba(255,255,255,.14)}
.fcs small{display:block;font-size:clamp(9.5px,min(4.3cqh,3.7cqw),14px);white-space:nowrap}.fcs b{display:block;font-weight:700;white-space:nowrap;font-size:clamp(14px,min(6cqh,5.2cqw),24px)}
.fcs .fh{display:flex;justify-content:space-between;opacity:.8}.fcs .fh i{font-style:normal}.fcs .fr{display:flex;justify-content:space-between;gap:8px}.fcs .fr>span:last-child{text-align:right}
.fcs.none .fr{display:none}.fcs.none .fh{white-space:normal}
.window .pane{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);font-weight:300;font-size:min(30cqh,21cqw);line-height:1;letter-spacing:-.02em;white-space:nowrap}
.strip{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;flex:1}.strip b{font-size:clamp(15px,min(6.4cqh,4.6cqw),24px)}
.window .strip{position:absolute;left:18px;right:18px;bottom:max(12px,5cqh)}
:is(.day,.forecast) .top{position:absolute;left:16px;right:16px;top:10px;display:flex;align-items:flex-start;gap:min(20px,3.5cqw)}
:is(.day,.forecast) .dt b{font-size:clamp(22px,min(11.5cqh,7.6cqw),44px)}
.arr{display:inline-block;margin-right:4px;vertical-align:-.1em;transition:transform .5s}.arr[hidden]{display:none}
.arr svg{display:block;width:.8em;height:.8em;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.pr{white-space:nowrap;font-size:clamp(11px,min(4.8cqh,3.8cqw),19px)}.pr[hidden]{display:none!important}
.tr3{display:inline-block;margin-left:4px;vertical-align:-.08em}.tr3[hidden]{display:none}.tr3 svg{display:block;width:.85em;height:.85em;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.ring .pr{left:50%;top:calc(var(--cy,50%) + var(--r,80px)*.28);font-size:clamp(11px,calc(var(--r,80px)*.17),24px);transform:translateX(-50%);background:rgba(10,14,20,.38);padding:1px 8px;border-radius:12px}
.window .pr{position:absolute;left:50%;top:calc(40% + min(15cqh,10.5cqw));transform:translateX(-50%);font-size:clamp(12px,min(6cqh,4.6cqw),24px)}
:is(.day,.forecast) .top>div:first-child .v{display:block}:is(.day,.forecast) .pr{margin-top:2px;font-size:clamp(10px,min(4.3cqh,3.6cqw),14px)}
.msg{position:absolute;left:50%;top:62%;transform:translateX(-50%);background:rgba(10,14,20,.78);padding:6px 12px;border-radius:8px;font-size:14px;pointer-events:none;white-space:nowrap}
.msg[hidden]{display:none}
.dots{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);display:flex;gap:7px;padding:6px 9px;border-radius:12px;background:rgba(10,14,20,.7);opacity:0;transition:opacity .3s;pointer-events:none}
.dots.see{opacity:1}.dots i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.4)}.dots i.on{background:#fff}
@container (max-width:400px){:is(.day,.forecast) .top{flex-direction:column;align-items:stretch;gap:3px}.strip{gap:4px}.strip small{font-size:clamp(9px,3.7cqw,14px)}:is(.day,.forecast) .top>div:first-child{display:flex;align-items:baseline;justify-content:space-between}:is(.day,.forecast) .pr{margin:0}}
@container (max-width:400px){.forecast .top>div:first-child{flex-wrap:wrap}.forecast .hd{width:100%}.forecast .strip{justify-content:space-between}.forecast .strip .v:first-child{text-align:left}}
@container (max-width:235px){.fcs .fr{flex-wrap:wrap}.fcs .fr>span:first-child{width:100%}.strip{display:grid;grid-template-columns:auto auto;gap:2px 8px}.strip .v:nth-child(even){text-align:right}}
@container (max-height:259px){.fcs{display:none}}
@container (max-height:210px){.ring .v small[data-v=g]{display:none}}
@media (prefers-reduced-motion:reduce){.arr,.dots{transition:none}}
`;

if (!customElements.get(TAG)) customElements.define(TAG, WeatherCard);
// Bis 1.3.0 hieß die Karte anders. Dashboards mit dem alten Typ laufen weiter.
if (!customElements.get(OLD_TAG)) customElements.define(OLD_TAG, class extends WeatherCard {});
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === TAG)) {
  window.customCards.push({ type: TAG, name: 'Weather Card by Lutarym', preview: true,
    description: 'Outdoor temperature, humidity, rain and wind as an animated scene: climate ring, through the window or day landscape.' });
}
console.info(`%c Weather Card by Lutarym %c v${VERSION} `, 'background:#62bdf5;color:#0B1017;font-weight:700', 'background:#131A24;color:#E8EDF4');
})();
