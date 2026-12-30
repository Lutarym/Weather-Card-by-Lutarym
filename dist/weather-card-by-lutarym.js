/**
 * weather-card-by-lutarym.js
 * Version 2.0.0
 * Lovelace Custom Card für Home Assistant: Außenklima als animierte Szene.
 *
 * 15 Ansichten, Hauptansicht ab Werk: ring (Klimaring).
 * Sprachen: Englisch, Deutsch, Französisch, Japanisch
 * Einrichtung und alle Optionen: siehe README.md
 * Lizenz: GPL-3.0
 */
(() => {
const VERSION = '2.0.0';
const TAG = 'weather-card-by-lutarym';
const OLD_TAG = 'outdoor-klima-by-lutarym';
const MODERN = ['sky', 'flow', 'stream', 'tiles', 'digit', 'isle', 'map', 'sunpath', 'gang'];
const FUN = [...MODERN.slice(0, 8), 'cloud', 'pixel', 'gang'];
const VIEWS = ['ring', 'forecast', 'window', 'day', ...FUN];
const GONE = ['duck', 'cactus', 'sheep', 'frog', 'ice', 'laundry'];   // Ansichten aus 1.9.0
const HOUR = 3600e3;
const HISTORY_MS = 10 * 60e3;

/* ================================================================== *
 *  Texte
 * ================================================================== */
const I18N = {
  de: {
    cloud: 'Launische Wolke', pixel: 'Pixelspiel', sky: 'Echter Himmel', flow: 'Farbfluss', stream: 'Windströmung', tiles: 'Kacheln', digit: 'Große Ziffer', isle: 'Miniaturinsel', map: 'Wetterkarte', sunpath: 'Sonnenbahn', gang: 'Tropfenbande',
    next12: 'Nächste 12 Stunden', last12: 'Letzte 12 Stunden', hi: 'H', lo: 'T',
    f_views: 'Ansichten beim Antippen (leer = alle)', s_views: 'Ansichten',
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
    cloud: 'Moody cloud', pixel: 'Pixel game', sky: 'Real sky', flow: 'Colour flow', stream: 'Wind stream', tiles: 'Tiles', digit: 'Big number', isle: 'Miniature island', map: 'Weather map', sunpath: 'Sun path', gang: 'Droplet gang',
    next12: 'Next 12 hours', last12: 'Last 12 hours', hi: 'H', lo: 'L',
    f_views: 'Views when tapping (empty = all)', s_views: 'Views',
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
    cloud: 'Nuage lunatique', pixel: 'Jeu en pixels', sky: 'Ciel réel', flow: 'Flux de couleurs', stream: 'Courants de vent', tiles: 'Tuiles', digit: 'Grand chiffre', isle: 'Île miniature', map: 'Carte météo', sunpath: 'Course du soleil', gang: 'Bande de gouttes',
    next12: 'Prochaines 12 heures', last12: '12 dernières heures', hi: 'A', lo: 'D',
    f_views: 'Vues au toucher (vide = toutes)', s_views: 'Vues',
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
    cloud: '気まぐれ雲', pixel: 'ピクセルゲーム', sky: 'リアルな空', flow: '色の流れ', stream: '風の流れ', tiles: 'タイル', digit: '大きな数字', isle: 'ミニチュアの島', map: '天気図', sunpath: '太陽の軌道', gang: 'しずくの仲間',
    next12: '今後12時間', last12: '過去12時間', hi: '高', lo: '低',
    f_views: 'タップで切り替える表示(空欄 = すべて)', s_views: '表示の種類',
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
/* WebGL: ein Kontext für die ganze Seite, damit viele Karten den Browser nicht überlasten.
   Ohne WebGL zeichnen die Ansichten einen einfachen Farbverlauf. */
let GLX = null;
function glGet(id, frag) {
  if (GLX === false) return null;
  if (!GLX) {
    const cv = document.createElement('canvas');
    const g = cv.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: true });
    if (!g) { GLX = false; return null; }
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); GLX = null; });
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    GLX = { cv, g, P: {} };
  }
  const { cv, g, P } = GLX;
  if (P[id] === undefined) {
    const sh = (type, src) => { const o = g.createShader(type); g.shaderSource(o, src); g.compileShader(o); return o; };
    const p = g.createProgram();
    g.attachShader(p, sh(g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));
    g.attachShader(p, sh(g.FRAGMENT_SHADER, frag));
    g.bindAttribLocation(p, 0, 'a');
    g.linkProgram(p);
    if (!g.getProgramParameter(p, g.LINK_STATUS)) P[id] = null;
    else { const L = {}; ['R', 'T', 'CL', 'SN', 'RN', 'N', 'E', 'SX', 'WX', 'W', 'A', 'B', 'C', 'D'].forEach((u) => { L[u] = g.getUniformLocation(p, u); }); P[id] = { p, L }; }
  }
  if (!P[id]) return null;
  g.useProgram(P[id].p);
  g.enableVertexAttribArray(0);
  g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  return { g, cv, L: P[id].L };
}

/* ================================================================== *
 *  Neue Ansichten: Echter Himmel, Farbfluss, Windströmung, Kacheln, Große Ziffer,
 *  Miniaturinsel, Wetterkarte, Sonnenbahn, Tropfenbande
 * ================================================================== */
function makeModern(TX,M,H,F){
const TAU=Math.PI*2,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,k)=>a+(b-a)*k,ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
const hex=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),css=(c,a=1)=>`rgba(${c.map(v=>v|0)},${a})`,mixc=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k)),WHITE=[255,255,255];
const hash=n=>{const x=Math.sin(n*127.1+3.7)*43758.5453;return x-Math.floor(x)};
const ramp=(A,v)=>{if(v<=A[0][0])return A[0][1];for(let i=1;i<A.length;i++)if(v<=A[i][0])return mixc(A[i-1][1],A[i][1],(v-A[i-1][0])/(A[i][0]-A[i-1][0]));return A[A.length-1][1]};
const RR=(...a)=>a.map(([v,h])=>[v,hex(h)]);
const circ=(c,x,y,r)=>{c.moveTo(x+r,y);c.arc(x,y,r,0,TAU)},lg=(c,x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach(([o,k])=>g.addColorStop(o,k));return g},rg=(c,x,y,r,...s)=>{const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach(([o,k])=>g.addColorStop(o,k));return g};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),h=(a,b)=>hash(a*1.7+b*57.3);return mix(mix(h(i,j),h(i+1,j),u),mix(h(i,j+1),h(i+1,j+1),u),v)};
const S={t:12,fe:12,h:60,p:1013,w:6,d:250,r:0,s:0,cl:.4,sn:0,n:0},X={ux:0,uy:0,sx:1};let NOWT=0,sf=.5,el0=.7;
const TC=RR([-12,'#5b6cff'],[0,'#3fa2ff'],[10,'#25c2c0'],[17,'#7fd06a'],[21,'#ffd23e'],[26,'#ffb02e'],[31,'#ff7a2f'],[38,'#f0304a']);
const sunF=()=>sf;                       // 0 Aufgang, 1 Untergang
/* Zustand der Karte übernehmen */
const sync=(C,dt,t)=>{for(const k of['t','h','p','w','r','s','d','n'])S[k]=C.S[k];NOWT=t;const rn=S.r>.04,k=1-Math.exp(-dt*2.2),cold=S.t<=.6;
 S.cl=mix(S.cl,cl(Math.max(M.cl===null?C.X.cloud:M.cl,rn?.8:0)),k);S.sn=mix(S.sn,cold?rn?1:.45:0,k);
 const a=S.d*Math.PI/180;X.ux=-Math.sin(a);X.uy=Math.cos(a);X.sx=X.ux<0?-1:1;sf=cl((M.sun.f+1)/2);el0=Math.cos(cl(Math.abs(M.sun.f))*Math.PI/2)*(.4+.6*M.sun.q)};
/* Tropfen und Flocken */
class Drops{constructor(n){this.a=Array.from({length:n},(_,i)=>({x:Math.random()*1.4-.2,y:Math.random(),z:.4+Math.random()*.6,p:i}))}
 draw(c,w,h,dt,o={}){const k=S.r<.04?0:Math.ceil(this.a.length*cl(.18+S.r/7));if(!k)return;const sl=X.ux*cl(S.w/70)*.75,sn=S.sn>.5;c.strokeStyle=c.fillStyle=o.col||'rgba(255,255,255,.7)';c.lineCap='round';
 for(let i=0;i<k;i++){const d=this.a[i],v=(sn?70:620)*d.z;d.y+=dt*v/h;d.x+=dt*v*sl/w+(sn?Math.sin(NOWT+d.p)*.0006:0);const x=(((d.x+.2)%1.4+1.4)%1.4-.2)*w,y=d.y*h,g=o.floor?o.floor(x):h;
  if(y>g||d.y>1.02){if(o.hit&&y>g)o.hit(x,g,sn);d.y=-.05-Math.random()*.1;d.x=Math.random()*1.4-.2;continue}
  c.globalAlpha=(o.a||.8)*d.z;if(sn){c.beginPath();circ(c,x,y,(o.r||2.4)*d.z);c.fill()}else{const L=(o.len||17)*d.z;c.lineWidth=(o.lw||1.5)*d.z;c.beginPath();c.moveTo(x,y);c.lineTo(x-sl*L,y-L);c.stroke()}}c.globalAlpha=1}}
/* WebGL */
const NOISE=`precision highp float;uniform vec2 R;uniform float T,CL,SN,RN,N,E,SX,WX,W;uniform vec3 A,B,C,D;
float h2(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`;
/* Ein gemeinsamer WebGL-Kontext für alle Karten der Seite */
const glScene=(id,frag,fall)=>{let ph=0;return{draw(c,w,h,dt,t){ph+=dt*(.012+S.w*.0011)*X.sx;const col=this.cols&&this.cols(),G=glGet(id,NOISE+frag);if(!G){fall(c,w,h,col);return}
 const q=Math.min(1.25,Math.sqrt(420000/(w*h)),Math.max(1,window.devicePixelRatio||1)),W1=Math.max(2,Math.round(w*q)),H1=Math.max(2,Math.round(h*q)),{g,cv,L}=G;if(cv.width!==W1||cv.height!==H1){cv.width=W1;cv.height=H1}g.viewport(0,0,W1,H1);
 const v=(k,...a)=>L[k]&&g['uniform'+a.length+'f'](L[k],...a);v('R',W1,H1);v('T',t%600);v('CL',S.cl);v('SN',S.sn);v('RN',cl(S.r/8)*(S.r>.04?1:0));v('N',S.n);v('E',el0);v('SX',.12+.76*sunF());v('WX',ph);v('W',X.ux*cl(S.w/70));if(col)['A','B','C','D'].forEach((k,i)=>v(k,...col[i].map(z=>z/255)));g.drawArrays(g.TRIANGLES,0,3);c.drawImage(cv,0,0,w,h)}}};
const INK='#23303f';
const dusk=(q,k=.6)=>mixc(q,[10,16,34],S.n*k);                    // Farbe bei Nacht abdunkeln
const paint=(s,k)=>css(dusk(hex(s),k));
const disc=(c,x,y,r,ry=r,a=0)=>{c.beginPath();c.ellipse(x,y,r,ry,a,0,TAU);c.fill()};
const shades=(c,x,y,s)=>{c.fillStyle='#151b24';c.beginPath();c.roundRect(x-s*.78,y-s*.26,s*.7,s*.5,s*.2);c.roundRect(x+s*.08,y-s*.26,s*.7,s*.5,s*.2);c.rect(x-s*.12,y-s*.18,s*.24,s*.1);c.fill();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=s*.06;c.lineCap='round';c.beginPath();c.moveTo(x-s*.6,y+s*.08);c.lineTo(x-s*.42,y-s*.12);c.moveTo(x+s*.26,y+s*.08);c.lineTo(x+s*.44,y-s*.12);c.stroke()};
const zzz=(c,x,y,s,t)=>{c.fillStyle='#fff';c.textAlign='center';for(let i=0;i<3;i++){const u=(t*.28+i/3)%1;c.globalAlpha=Math.sin(u*Math.PI)*.9;c.font=`700 ${Math.round(s*(.3+u*.45))}px Roboto,sans-serif`;c.fillText('z',x+u*s*1.1+Math.sin(u*7)*s*.12,y-u*s*1.5)}c.globalAlpha=1};
const woolly=(c,x,y,s,col='#e2504f')=>{c.fillStyle=paint(col,.4);c.beginPath();c.arc(x,y,s*.62,Math.PI,0);c.fill();c.fillStyle=paint('#ffffff',.4);c.beginPath();c.roundRect(x-s*.7,y-s*.1,s*1.4,s*.26,s*.13);c.fill();disc(c,x,y-s*.68,s*.17)};
const face=(c,x,y,s,m,t,o={})=>{
 const e=s*.42,blink=(t+(o.f||0))%4.3<.13;c.save();c.translate(m==='cold'?x+Math.sin(t*38)*s*.035:x,y);c.lineCap=c.lineJoin='round';c.strokeStyle=c.fillStyle=o.ink||INK;c.lineWidth=s*.1;
 if(o.cheek!==0){c.fillStyle=m==='cold'?'rgba(90,150,240,.45)':'rgba(255,110,120,.42)';disc(c,-s*.74,s*.3,s*.19,s*.13);disc(c,s*.74,s*.3,s*.19,s*.13);c.fillStyle=o.ink||INK}
 if(m==='hot')shades(c,0,0,s*1.05);
 else if(m==='sleep'||blink){c.beginPath();for(const q of[-e,e]){c.moveTo(q-s*.16,0);c.quadraticCurveTo(q,s*.16,q+s*.16,0)}c.stroke()}
 else if(m==='wind'){c.beginPath();for(const q of[-1,1]){c.moveTo(q*(e+s*.16),-s*.14);c.lineTo(q*(e-s*.12),0);c.lineTo(q*(e+s*.16),s*.14)}c.stroke()}
 else{const lx=cl(X.ux,-1,1)*s*.05;for(const q of[-e,e]){c.fillStyle=o.ink||INK;disc(c,q,0,s*.15,s*.19);c.fillStyle='#fff';disc(c,q+s*.05+lx,-s*.07,s*.06)}
  if(m==='sad'){c.beginPath();for(const q of[-1,1]){c.moveTo(q*(e+s*.2),-s*.24);c.lineTo(q*(e-s*.14),-s*.38)}c.stroke()}}
 c.fillStyle=o.ink||INK;c.beginPath();const my=s*.36;
 if(m==='happy'){c.arc(0,my-s*.08,s*.24,.15,Math.PI-.15);c.closePath();c.fill();c.fillStyle='#ff7d86';c.beginPath();c.ellipse(0,my+s*.1,s*.12,s*.06,0,0,TAU);c.fill()}
 else if(m==='hot'){c.arc(0,my,s*.2,.1,Math.PI-.1);c.stroke();c.fillStyle='#ff7d86';c.beginPath();c.roundRect(s*.02,my+s*.14,s*.17,s*(.2+.04*Math.sin(t*9)),s*.08);c.fill()}
 else if(m==='sad'){c.arc(0,my+s*.24,s*.18,Math.PI+.35,TAU-.35);c.stroke()}
 else if(m==='wind'){for(let i=0;i<=8;i++)c.lineTo((i/8-.5)*s*.6,my+s*.05+Math.sin(i*1.6+t*14)*s*.06);c.stroke()}
 else if(m==='cold'){for(let i=0;i<=6;i++)c.lineTo((i/6-.5)*s*.46,my+(i%2?s*.11:0));c.stroke()}
 else disc(c,0,my+s*.02,s*.07,s*(.08+.03*Math.sin(t*1.6)));
 c.restore()};

const DS={};
/* Temperatur von vor 12 Stunden bis in 12 Stunden, Lücken sind null */
const day24=()=>{const v=Array.from({length:25},(_,i)=>i<12?(H.t?H.t[12+i]:null):i===12?(H.t?H.t[24]:F.t?F.t[0]:S.t):(F.t?F.t[i-12]:null));return v.filter(q=>q!==null).length>1?v:null};
/* Die nächsten 12 Stunden, ohne Vorhersage die letzten 12 */
const next12=()=>F.t?{t:F.t.slice(0,12),r:F.r}:H.t?{past:true,t:H.t.slice(13,25),r:H.r&&H.r.slice(12)}:null;
/* 1 Echter Himmel */
DS.sky=({
 ...glScene('sky',`
float den(vec2 q){vec2 w=vec2(ns(q*1.3+T*.02),ns(q*1.3+9.));float n=fb(q+w*.55);float c=mix(.74,.26,CL);return smoothstep(c,c+.34,n);}
void main(){vec2 uv=gl_FragCoord.xy/R;float as=R.x/R.y;vec2 p=vec2((uv.x-.5)*as,uv.y);
 vec3 top=mix(vec3(.07,.30,.70),vec3(.32,.40,.50),CL*.8),hor=mix(vec3(.60,.81,.97),vec3(.66,.71,.76),CL*.8);
 float lo=1.-smoothstep(.0,.75,E);hor=mix(hor,vec3(1.,.62,.36),lo*(1.-CL*.75));top=mix(top,vec3(.17,.20,.42),lo*.6);
 top=mix(top,vec3(.012,.022,.075),N);hor=mix(hor,vec3(.07,.12,.27),N);
 vec3 sky=mix(hor,top,pow(uv.y,.72));
 vec2 sp=vec2((mix(SX,.76,N)-.5)*as,mix(mix(.34,.80,E),.70,N));float d=length(p-sp);
 vec3 lc=mix(vec3(1.,.95,.84),vec3(.72,.80,1.),N);
 sky+=lc*(exp(-d*7.)*.55+exp(-d*2.2)*.18)*(1.-CL*.7)*mix(1.,.45,N);
 float mo=smoothstep(.058,.054,d)*mix(1.,smoothstep(.050,.054,length(p-sp-vec2(.026,.014))),N);sky=mix(sky,mix(vec3(1.,.985,.93),vec3(.95,.95,.88),N),mo*(1.-CL*.97));
 vec2 g=uv*vec2(as,1.)*16.;vec2 gi=floor(g);vec2 gr=fract(sin(vec2(dot(gi,vec2(127.1,311.7)),dot(gi,vec2(269.5,183.3))))*43758.5);float st=smoothstep(.075*gr.x+.02,.0,length(fract(g)-.15-gr*.7))*step(.45,fract(gr.x*7.3+gr.y*3.1))*N*(1.-CL)*(.55+.45*sin(T*2.+gr.y*40.));sky+=st*smoothstep(.1,.6,uv.y);
 float y=uv.y+.16;vec2 q=vec2(p.x/y*.95+WX*7.,1.15/y+T*.004);float a=den(q);
 vec2 ld=normalize(sp-p+1e-4)*vec2(1.,-1.);float s=den(q+ld*.13)*.6+den(q+ld*.30)*.5;float lit=exp(-1.55*s*(.5+CL));
 vec3 br=mix(mix(vec3(1.),vec3(1.,.80,.62),lo),vec3(.36,.42,.60),N),dk=mix(mix(vec3(.52,.58,.68),vec3(.20,.235,.29),smoothstep(.0,.8,RN)*(1.-SN)),vec3(.035,.05,.11),N);
 vec3 cc=mix(dk,br*mix(1.,.80,CL),lit);cc+=lc*exp(-d*5.)*.35*(1.-a)*(1.-CL*.5);
 vec3 col=mix(sky,cc,a*smoothstep(.0,.22,uv.y+.10));
 col=mix(col,hor*mix(.92,.62,RN),smoothstep(.30,.0,uv.y)*.65);
 if(RN>.001){for(int i=0;i<3;i++){float f=float(i),z=1.+f*.7;vec2 r=uv;r.x-=(1.-r.y)*W*.42;
  if(SN<.5){vec2 k=vec2(r.x*34.*z*as,r.y*2.3*z+T*(3.4+f*.6));k.y+=h2(vec2(floor(k.x),f))*9.;vec2 id=floor(k),c=fract(k);float o=step(1.-(.12+RN*.55),h2(id+f*7.));col+=o*smoothstep(.16,.0,abs(c.x-.5))*smoothstep(0.,.5,c.y)*smoothstep(1.,.55,c.y)*.26/z;}
  else{vec2 k=vec2(uv.x*as*(5.+f*4.)+sin(T*.5+uv.y*5.+f)*.25-T*W*.8,uv.y*(5.+f*4.)+T*(.55+f*.12));vec2 id=floor(k),c=fract(k)-.5;c+=(vec2(h2(id+f),h2(id+f+5.))-.5)*.62;float o=step(.35-RN*.3,h2(id+f*3.));col=mix(col,vec3(1.),o*smoothstep(.115,.045,length(c))*(.95-f*.2));}}}
 col+=(h2(gl_FragCoord.xy+T)-.5)*.014;gl_FragColor=vec4(col,1.);}`,(c,w,h)=>{const n=S.n;c.fillStyle=lg(c,0,0,0,h,[0,css(mixc(mixc([40,96,178],[96,108,126],S.cl),[6,10,28],n))],[1,css(mixc(mixc([150,200,240],[164,174,186],S.cl),[22,34,70],n))]);c.fillRect(0,0,w,h)})});
/* 2 Farbfluss */
const PAL=[RR([-8,'#0b1a57'],[4,'#0c3f6e'],[14,'#0b5a63'],[23,'#e0486b'],[35,'#7a0c3a']),RR([-8,'#3a68f2'],[4,'#2b93d8'],[14,'#1fa89a'],[23,'#ff8a4a'],[35,'#f5284c']),RR([-8,'#86bcfa'],[4,'#6cc4e4'],[14,'#5fc29a'],[23,'#ffc65a'],[35,'#ff8420']),RR([-8,'#b4d2fb'],[4,'#a5d8e4'],[14,'#b5d694'],[23,'#ffd98a'],[35,'#ffd34a'])];
DS.flow=({
 cols:()=>PAL.map((P,i)=>{let c=ramp(P,S.t);c=mixc(c,[70,88,112],S.cl*.34*(1-S.sn));return mixc(c,[[4,8,26],[14,22,66],[40,60,140],[110,96,190]][i],S.n*.8)}),
 ...glScene('flow',`void main(){vec2 uv=gl_FragCoord.xy/R;float as=R.x/R.y;float rib=smoothstep(0.,.25,RN)*(1.-SN);float k=uv.x*as*15.;float f=fract(k)-.5;vec2 p=vec2(uv.x*as-f*f*sign(f)*.55*rib,uv.y);
 p.y+=rib*.05*sin(floor(k)*2.4+T*.5);float t=T*.05;vec2 o=vec2(WX*3.,0.);
 vec2 z=p*2.1+o;float u=T*.13;for(int i=1;i<5;i++){float f2=float(i);z+=vec2(.62/f2*sin(f2*1.35*z.y+u+f2*1.7),.62/f2*cos(f2*1.2*z.x-u*.8+f2*2.3));}
 float a1=.5+.5*sin(z.x*1.1+z.y*.5),a2=.5+.5*sin(z.y*1.3-z.x*.45+1.4),a3=.5+.5*cos(z.x*.8-z.y*1.05+u*.5);
 vec3 c=mix(B,A,smoothstep(.45,1.,a1)*.75);c=mix(c,C,smoothstep(.35,1.,a2));c=mix(c,D,smoothstep(.6,1.,a3)*.85);
 c=mix(c,A,smoothstep(.62,.0,uv.y)*.62);c*=1.-.16*smoothstep(.75,1.,uv.y);c*=1.+rib*(f*.22);
 float dr=0.;if(rib>0.){float id=floor(k);float y=fract(uv.y*.9+T*(.35+.4*h2(vec2(id,1.)))+h2(vec2(id,4.)));dr=smoothstep(.0,.03,y)*smoothstep(.30,.03,y)*step(.45-RN*.4,h2(vec2(id,8.)));c+=dr*.16*rib;}
 if(SN>.5&&RN>0.){vec2 g=vec2(uv.x*as*9.+sin(uv.y*6.+T*.6)*.3,uv.y*9.+T*.5);vec2 id=floor(g),h=fract(g)-.5+(vec2(h2(id),h2(id+4.))-.5)*.5;c=mix(c,vec3(1.),smoothstep(.2,.02,length(h))*step(.5,h2(id+2.))*.8);}
 c+=(h2(gl_FragCoord.xy+fract(T)*91.)-.5)*.04;gl_FragColor=vec4(c,1.);}`,(c,w,h,k)=>{c.fillStyle=lg(c,0,h,w,0,[0,css(k[0])],[.4,css(k[1])],[.8,css(k[2])],[1,css(k[3])]);c.fillRect(0,0,w,h)})});
/* 3 Windströmung */
DS.stream=({
 mk(){let P=[],o,l,W0=0,H0=0;const rn=[];return{draw(c,w,h,dt,t){if(W0!==w||H0!==h){W0=w;H0=h;o=document.createElement('canvas');const q=Math.min(2,devicePixelRatio||1);o.width=w*q;o.height=h*q;l=o.getContext('2d');l.scale(q,q);P=Array.from({length:Math.min(900,Math.round(w*h/150))},()=>({x:Math.random()*w,y:Math.random()*h,a:Math.random()*4}))}
  const T=ramp(TC,S.t);c.fillStyle=lg(c,0,0,w,h,[0,css(mixc([12,16,26],T,.10))],[1,css(mixc([7,9,16],T,.03))]);c.fillRect(0,0,w,h);
  l.globalCompositeOperation='destination-out';l.fillStyle=`rgba(0,0,0,${1-Math.pow(.945,dt*60)})`;l.fillRect(0,0,w,h);l.globalCompositeOperation='source-over';
  const sp=16+S.w*3.2,B=5,A=Array.from({length:B},()=>[]),tr=1.1-cl(S.w/70)*.45;for(const p of P){const n=vn(p.x*.011+t*.05,p.y*.011)-.5,n2=vn(p.x*.03+9,p.y*.03-t*.08)-.5,a=Math.atan2(X.uy,X.ux)+n*2.6*tr+n2*1.1*tr,v=sp*(.55+vn(p.x*.013+30,p.y*.013)*1);const x=p.x+Math.cos(a)*v*dt,y=p.y+Math.sin(a)*v*dt;A[cl(Math.floor((v/sp-.55)*B),0,B-1)].push(p.x,p.y,x,y);p.x=x;p.y=y;p.a-=dt;if(p.a<0||x<-4||y<-4||x>w+4||y>h+4){p.x=Math.random()*w;p.y=Math.random()*h;p.a=1.5+Math.random()*3.5}}
  l.lineCap='round';A.forEach((q,i)=>{l.strokeStyle=css(mixc(mixc(T,[20,30,60],.35),mixc(T,WHITE,.65),i/(B-1)),.5+i*.12);l.lineWidth=.8+i*.22;l.beginPath();for(let j=0;j<q.length;j+=4){l.moveTo(q[j],q[j+1]);l.lineTo(q[j+2],q[j+3])}l.stroke()});c.drawImage(o,0,0,w,h);
  if(S.r>.05&&Math.random()<dt*(4+S.r*7))rn.push({x:Math.random()*w,y:Math.random()*h,a:0});for(let i=rn.length;i--;){const r=rn[i];r.a+=dt*(S.sn>.5?.5:1.1);if(r.a>1){rn.splice(i,1);continue}c.beginPath();if(S.sn>.5){circ(c,r.x+X.ux*r.a*30,r.y+r.a*20,2.2);c.fillStyle=`rgba(255,255,255,${Math.sin(r.a*Math.PI)*.9})`;c.fill()}else{circ(c,r.x,r.y,2+r.a*20);c.strokeStyle=`rgba(190,225,255,${(1-r.a)*.75})`;c.lineWidth=1.2;c.stroke()}}
  c.fillStyle=lg(c,0,0,0,h,[0,'rgba(7,9,16,.72)'],[.32,'rgba(7,9,16,0)'],[cl(1-(M.bot+34)/h,.33,.9),'rgba(7,9,16,0)'],[cl(1-(M.bot-6)/h,.34,.95),'rgba(7,9,16,.62)'],[1,'rgba(7,9,16,.84)']);c.fillRect(0,0,w,h)}}}});
/* 4 Kacheln */
DS.tiles=({
 mk(){const f=new Drops(26);return{draw(c,w,h,dt,t){const n=S.n,dark=n>.5;this.ink=dark?'#f1f3f7':'#141a24';const bg=mixc([232,236,241],[13,15,20],n),tile=mixc([255,255,255],[27,30,38],n);c.fillStyle=css(bg);c.fillRect(0,0,w,h);
  const box=(q,k,fn)=>{const o=M.box&&M.box[q];if(!o||!o[2])return;const[x,y,a,b]=o;c.save();c.beginPath();c.roundRect(x,y,a,b,16);c.fillStyle=k;c.fill();c.clip();c.translate(x,y);fn(a,b);c.restore()};
  const T=ramp(TC,S.t),T2=ramp(TC,S.t+9);
  box('b1','#000',(a,b)=>{c.fillStyle=lg(c,0,0,a,b,[0,css(mixc(T,[10,14,40],n*.45))],[1,css(mixc(T2,[10,14,40],n*.6))]);c.fillRect(0,0,a,b);const v=day24();if(!v)return;const v0=v.findIndex(q=>q!==null),v1=v.length-1-[...v].reverse().findIndex(q=>q!==null),z=v.filter(q=>q!==null),lo=Math.min(...z)-1,hi=Math.max(...z)+1,Y=i=>b*(.93-.36*(v[i]-lo)/(hi-lo));c.beginPath();for(let i=v0;i<v1;i++){const x=i/24*a,x1=(i+1)/24*a,m=(x+x1)/2;if(i===v0)c.moveTo(x,Y(i));c.bezierCurveTo(m,Y(i),m,Y(i+1),x1,Y(i+1))}c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=2.5;c.stroke();c.lineTo(v1/24*a,b);c.lineTo(v0/24*a,b);c.fillStyle='rgba(255,255,255,.2)';c.fill();if(v[12]===null)return;const pr=(t*.5)%1;c.fillStyle='#fff';c.beginPath();circ(c,a/2,Y(12),5);c.fill();c.globalAlpha=1-pr;c.beginPath();circ(c,a/2,Y(12),5+pr*12);c.fill();c.globalAlpha=1});
  box('b2',css(mixc([214,234,255],[20,34,58],n)),(a,b)=>{const lv=b*(1-.12-.5*cl(S.s/30));f.draw(c,a,lv,dt,{col:dark?'#8cc4ff':'#2f7fe0',len:12,r:2.6});for(const [o,k] of[[0,.55],[1.8,1]]){c.fillStyle=css(S.sn>.5?mixc([255,255,255],[150,180,220],n):mixc([58,140,240],[36,92,190],n),k);c.beginPath();c.moveTo(0,b);for(let x=0;x<=a+3;x+=3)c.lineTo(x,lv+(S.sn>.5?Math.sin(x*.05+o)*3:Math.sin(x*.055+t*2.1+o)*(1.5+S.w*.06))-(k<1?4:0));c.lineTo(a,b);c.fill()}});
  box('b3',css(tile),(a,b)=>{const cut=Math.max(b*.56,Math.min(b-16,M.hy||0));c.translate(0,cut);b-=cut;const nx=Math.max(6,Math.floor(a/10)),ny=Math.max(3,Math.floor(b/9));for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const u=1-(j+.5)/ny,on=ss(-.06,.06,S.h/100-(i+.5)/nx+(vn(i*.6+t*.25,j*.9)-.5)*.16);c.fillStyle=css(mixc(mixc([214,221,229],[52,58,70],n),[22,176,190],on),.28+on*.32);c.beginPath();circ(c,(i+.5)*a/nx,(j+.5)*b/ny,1.5+on*2.5);c.fill()}});
  box('b4',css(tile),(a,b)=>{if(a<95)return;const r=Math.min(a*.15,b*.23),x=a-r-11,y=r+11;c.strokeStyle=css(mixc([190,198,208],[74,82,96],n));c.lineWidth=2;for(let i=0;i<24;i++){const q=i/24*TAU;c.beginPath();c.moveTo(x+Math.cos(q)*r,y+Math.sin(q)*r);c.lineTo(x+Math.cos(q)*r*(i%6?.88:.76),y+Math.sin(q)*r*(i%6?.88:.76));c.stroke()}c.save();c.translate(x,y);c.rotate(Math.atan2(X.uy,X.ux)+Math.sin(t*3)*cl(S.w/80)*.18);c.fillStyle='#ff5a36';c.beginPath();c.moveTo(r*.74,0);c.lineTo(-r*.42,r*.34);c.lineTo(-r*.2,0);c.lineTo(-r*.42,-r*.34);c.fill();c.restore()});
  box('b5',css(tile),(a,b)=>{if(b<44)return;const x0=14,x1=a-14,y=b-16,k=cl((S.p-970)/80);c.lineCap='round';c.lineWidth=6;c.strokeStyle=css(mixc([226,231,237],[52,58,70],n));c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();c.strokeStyle='#7a5cff';c.beginPath();c.moveTo(x0,y);c.lineTo(mix(x0,x1,k),y);c.stroke();c.fillStyle='#fff';c.beginPath();circ(c,mix(x0,x1,k),y,6);c.fill();c.strokeStyle='#7a5cff';c.lineWidth=3;c.stroke()})}}}});
/* 5 Ziffern */
DS.digit=({
 mk(){const f=new Drops(110);let m,mk='',top=[],snow=[],sp=[];return{draw(c,w,h,dt,t){const txt=M.t===false?'–':String(Math.round(M.f?S.t*1.8+32:S.t)||0).replace('-','−')+'°',key=txt+w+h;
  const bg=mixc(mixc(ramp(RR([-8,'#c9dcf5'],[6,'#a9cfe0'],[14,'#b9dccb'],[23,'#ffd569'],[34,'#ff7a45']),S.t),[142,156,172],S.cl*.5),[14,17,34],S.n*.94),fg=mixc(ramp(RR([-8,'#1c3f94'],[6,'#0f4c66'],[14,'#134f49'],[23,'#d5401f'],[34,'#7d1030']),S.t),[238,236,220],S.n);
  if(mk!==key){mk=key;m=document.createElement('canvas');m.width=w;m.height=h;const k=m.getContext('2d',{willReadFrequently:true});const A0=M.top,B0=h-M.bot,mh=(A0+B0)/2;let z=(B0-A0)*1.02;k.font=`900 ${z}px Roboto,sans-serif`;z=Math.min(z,z*(w*.9)/k.measureText(txt).width);k.font=`900 ${z}px Roboto,sans-serif`;k.textAlign='center';k.textBaseline='alphabetic';const q=k.measureText(txt),hh=q.actualBoundingBoxAscent;k.fillStyle='#fff';k.fillText(txt,w/2+z*.03,mh+hh/2);const D=k.getImageData(0,0,w,h).data;top=[];m.y0=mh-hh/2;m.y1=mh+hh/2;for(let x=0;x<w;x++){let y=0;while(y<h&&D[(y*w+x)*4+3]<128)y++;top[x]=y}snow=top.map(()=>0)}
  c.fillStyle=css(bg);c.fillRect(0,0,w,h);
  const X0=(.5-sunF())*w*.14,o=document.createElement?this.o||(this.o=document.createElement('canvas')):0;if(o.width!==w*2){o.width=w*2;o.height=h*2}const l=o.getContext('2d');
  // Schatten
  const tint=(col,al)=>{l.setTransform(1,0,0,1,0,0);l.globalCompositeOperation='source-over';l.clearRect(0,0,w*2,h*2);l.setTransform(2,0,0,2,0,0);l.drawImage(m,0,0,w,h);l.globalCompositeOperation='source-in';l.fillStyle=col;l.fillRect(0,0,w,h)};
  tint(css(mixc(bg,[0,0,0],.3)));const sh=(1-S.cl)*.75*(1-S.n);if(sh>.03){c.save();c.beginPath();c.rect(0,0,w,h);c.clip();c.globalAlpha=sh*.5;c.translate(0,m.y1);c.transform(1,0,-X0/w*5,-.3,0,0);c.translate(0,-m.y1);c.drawImage(o,0,0,w,h);c.restore()}
  tint(css(fg));l.globalCompositeOperation='source-atop';const lv=mix(m.y1+4,m.y0,cl(S.s/32)*.92);if(S.s>.2){const K=S.sn>.5?[236,244,255]:mixc([52,146,240],[60,120,220],S.n);for(const [q,a] of[[0,.55],[2,1]]){l.fillStyle=css(K,a);l.beginPath();l.moveTo(0,h);for(let x=0;x<=w+4;x+=4)l.lineTo(x,lv-(a<1?6:0)+Math.sin(x*.035+t*2.2*X.sx+q)*(2+S.w*.09));l.lineTo(w,h);l.fill()}}
  const tr=cl(S.w/75)*w*.018;if(tr>.5){for(let y=0;y<h;y+=3)c.drawImage(o,0,y*2,w*2,6,Math.sin(y*.035+t*5)*tr*(1-(y-m.y0)/(m.y1-m.y0)*.8),y,w,3)}else c.drawImage(o,0,0,w,h);
  // Schnee auf den Ziffern
  for(let x=0;x<w;x++)if(S.sn<.5||S.r<.05)snow[x]=Math.max(0,snow[x]-dt*3);const sc=S.n>.5?'#e8eefc':'#fff';if(S.sn>.5){for(let x=2;x<w-2;x++)snow[x]=mix(snow[x],(snow[x-2]+snow[x+2]+snow[x-1]+snow[x+1])/4,.12)}
  c.fillStyle=sc;c.beginPath();for(let x=0;x<w;x++)if(snow[x]>.3&&top[x]<h)c.rect(x,top[x]-snow[x],1.2,snow[x]+2);c.fill();
  f.draw(c,w,h,dt,{col:S.sn>.5?sc:css(mixc(fg,[60,130,220],.6)),a:.95,lw:2,r:3,floor:x=>{const i=Math.round(x);return i>=0&&i<w&&top[i]<h?top[i]-snow[i]:h+20},hit:(x,y,s)=>{if(y>h)return;if(s){for(let q=-7;q<=7;q++){const i=Math.round(x)+q;if(top[i]!==undefined&&Math.abs(top[i]-y-snow[i])<14&&snow[i]<h*.035)snow[i]+=(1-Math.abs(q)/8)*1.5}}else for(let i=0;i<3;i++)sp.push({x,y,vx:(Math.random()-.5)*110+X.ux*S.w,vy:-50-Math.random()*90,a:.45})}});
  c.fillStyle=css(mixc(fg,[60,130,220],.6));sp=sp.filter(q=>{q.a-=dt;q.vy+=420*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.a<=0)return false;c.beginPath();circ(c,q.x,q.y,1.7);c.fill();return true});
  this.ink=css(mixc(fg,[0,0,0],.12*(1-S.n)))}}}});
/* 6 Miniaturinsel */
DS.isle=({
 mk(){const N=13,H=[],hh=(i,j)=>{const x=i-(N-1)/2,y=j-(N-1)/2,p=Math.exp(-((x-1.6)**2+(y-1.4)**2)/8.5),m=Math.exp(-((x+3.1)**2+(y+2.8)**2)/8);return Math.max(.25,1.25+m*3.4-p*1.35+(hash(i*13+j*7)-.5)*.22)};for(let i=0;i<N;i++)for(let j=0;j<N;j++){const r=Math.hypot(i-(N-1)/2,j-(N-1)/2);if(r<6.35+hash(i*3+j*11)*.5)H.push({i:i-(N-1)/2,j:j-(N-1)/2,z:hh(i,j),e:hash(i*5+j*17),dp:1+hash(i*7+j*3)*.8+Math.max(0,5.5-r)*.62})}
  const TR=[[-5,1],[-4,3],[-2,4],[-1,-5],[2,-4],[4,-3],[-5,-1],[0,5],[1,-2],[5,-1],[-2,2]];const dr=Array.from({length:70},()=>({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()}));
  return{draw(c,w,h,dt,t){const n=S.n,bg0=mixc(mixc(ramp(RR([-6,'#dfe9f7'],[10,'#cfe3ea'],[22,'#ffe7c2'],[35,'#ffc79a']),S.t),[196,206,217],S.cl*.6),[20,24,48],n),bg1=mixc(mixc(ramp(RR([-6,'#b7cdea'],[10,'#a3c9d6'],[22,'#ffc58f'],[35,'#ff9a78']),S.t),[150,164,182],S.cl*.6),[8,10,24],n);c.fillStyle=lg(c,0,0,0,h,[0,css(bg0)],[1,css(bg1)]);c.fillRect(0,0,w,h);
   if(n>.1){c.fillStyle='#fff';for(let i=0;i<34;i++){c.globalAlpha=n*(1-S.cl)*(.35+.5*Math.sin(t*1.4+i*2)**2);c.beginPath();circ(c,hash(i)*w,hash(i+60)*h*.6,.7+hash(i+9)*.7);c.fill()}c.globalAlpha=1}
   const Bt=h-M.bot,u=Math.min(w/15.4,(Bt-M.top*.6)/13.2),yaw=.7+t*.09,cy=Math.cos(yaw),sy=Math.sin(yaw),ox=w/2,oy=Bt-u*6.3+Math.sin(t*.9)*u*.18,P=(x,y,z)=>[ox+(x*cy-y*sy)*u,oy+(x*sy+y*cy)*u*.5-z*u*.8],dep=(x,y)=>x*sy+y*cy;
   const day=1-n;if(u<3)return;const li=[Math.cos(-.8),Math.sin(-.8)],sh=(col,k)=>css(mixc(mixc(col,[0,0,0],1-k),[16,22,58],n*.62));
   c.fillStyle=`rgba(20,30,60,${.13+.05*day})`;c.beginPath();c.ellipse(ox,oy+u*5.3,u*6.4,u*1.25,0,0,TAU);c.fill();
   const poly=(p,k)=>{c.fillStyle=k;c.strokeStyle=k;c.lineWidth=.7;c.beginPath();p.forEach(q=>c.lineTo(q[0],q[1]));c.closePath();c.fill();c.stroke()};
   const gr=mixc(ramp(RR([-2,'#8fae7c'],[8,'#79b061'],[20,'#6fbf52'],[33,'#b9b354']),S.t),WHITE,S.sn*.94),rk=[146,132,124],so=[122,88,66],wl=.62+cl(S.s/32)*.95,ice=S.t<0;
   const list=H.map(o=>({o,d:dep(o.i,o.j)}));TR.forEach(([a,b],i)=>list.push({tr:i,a,b,d:dep(a,b)+.6}));list.sort((a,b)=>a.d-b.d);
   const nx=[[1,0],[0,1],[-1,0],[0,-1]];
   for(const L of list){if(L.o){const {i,j,z,e,dp}=L.o,wt=z<wl,Z=wt?wl+(ice?0:Math.sin(t*2+i*1.3+j)*.05*(1+S.w*.03)):z,top=wt?(ice?[206,232,246]:mixc([54,152,222],[120,200,240],.3+.3*Math.sin(t*1.6+i*2+j*1.4))):z>3.3?mixc(rk,WHITE,cl((z-3.5)+S.sn)):mixc(gr,[255,255,255],(e-.5)*.12);
     for(const [a,b] of nx){if(a*sy+b*cy<=0)continue;const f=.62+.26*Math.max(0,(a*cy-b*sy)*-1*.9+.2),p=[[a?a/2:-.5,b?b/2:-.5],[a?a/2:.5,b?b/2:.5]].map(([x,y])=>[i+x,j+y]);const q=(z0,z1,k)=>poly([P(...p[0],z0),P(...p[1],z0),P(...p[1],z1),P(...p[0],z1)],k);q(Z,Z-.42,sh(wt?mixc(top,[20,80,150],.3):top,f));q(Z-.42,-dp,sh(mixc(so,rk,e*.5),f*.95))}
     poly([P(i-.5,j-.5,Z),P(i+.5,j-.5,Z),P(i+.5,j+.5,Z),P(i-.5,j+.5,Z)],sh(top,1))}
    else{const {a,b,tr}=L,o=H.find(q=>q.i===a&&q.j===b);if(!o||o.z<wl)continue;const p=P(a,b,o.z),s=u*(.8+hash(tr)*.35),bend=X.ux*cl(S.w/70)*s*1.1+Math.sin(t*(1.5+S.w*.05)+tr)*s*(.05+S.w*.003);c.strokeStyle=sh([112,78,56],1);c.lineWidth=s*.22;c.beginPath();c.moveTo(...p);c.lineTo(p[0]+bend*.3,p[1]-s);c.stroke();
      const lf=mixc([[58,140,86],[92,160,72],[42,120,92]][tr%3],WHITE,S.sn*.75);for(let k=0;k<3;k++){const y=p[1]-s*(.7+k*.72),r=s*(.95-k*.24),q=bend*(.35+k*.4);c.fillStyle=sh(lf,.82+k*.09);c.beginPath();c.moveTo(p[0]+q-r,y);c.quadraticCurveTo(p[0]+q,y+r*.42,p[0]+q+r,y);c.lineTo(p[0]+q+bend*.35,y-s*1.05);c.fill()}}}
   // Sonne/Mond und Wolken
   const a=t*.05,cz=6.3;if(S.cl<.8){const x=ox+w*.27,y=oy-u*6.6,r=u*1.15;c.globalAlpha=1-S.cl;c.fillStyle=rg(c,x,y,r*4,[0,n>.5?'rgba(200,215,255,.35)':'rgba(255,220,120,.6)'],[1,'rgba(255,220,120,0)']);c.fillRect(x-r*4,y-r*4,r*8,r*8);c.fillStyle=rg(c,x-r*.3,y-r*.3,r*1.5,[0,n>.5?'#ffffff':'#fff3b8'],[1,n>.5?'#b9c4e6':'#ffb52e']);c.beginPath();circ(c,x,y,r);c.fill();c.globalAlpha=1}
   const nc=Math.round(S.cl*4),C=[[-2,-1,1.25],[2.4,1,1.05],[.4,3,.9],[-.6,-3.4,1]];
   if(S.r>.05){const sn=S.sn>.5,k=Math.ceil(70*cl(.25+S.r/7));c.strokeStyle=c.fillStyle=sn?'#fff':n>.5?'#9cc6ff':'#3f86d8';for(let i=0;i<k;i++){const q=dr[i];q.z-=dt*(sn?.22:1.5);if(q.z<0){q.z=1;q.x=Math.random()*2-1;q.y=Math.random()*2-1}const x=q.x*4.6,y=q.y*4.6,z=1+q.z*(cz-1.2),sl=X.ux*cl(S.w/70)*(1-q.z)*u*3.4,p=P(x,y,z);c.globalAlpha=.85;c.beginPath();if(sn){circ(c,p[0]+sl+Math.sin(t*1.5+i)*3,p[1],u*.13);c.fill()}else{const l=X.ux*cl(S.w/70);c.lineWidth=1.5;c.moveTo(p[0]+sl,p[1]);c.lineTo(p[0]+sl-l*u*.4,p[1]-u*.75);c.stroke()}}c.globalAlpha=1}
   C.slice(0,nc).map(([x,y,s],i)=>({x:x+Math.sin(a*3+i)*.8,y,s,d:dep(x,y),i})).sort((p,q)=>p.d-q.d).forEach(q=>{const p=P(q.x,q.y,cz+q.i*.25),r=u*1.35*q.s,K=mixc(mixc(WHITE,[112,122,140],cl(S.r/8)*(1-S.sn*.8)),[46,56,96],n*.72);for(const [o,k] of[[.26,.80],[0,1]]){c.fillStyle=css(mixc(K,[60,80,130],1-k));c.beginPath();[[-1.25,.15,.72],[-.35,-.32,.98],[.6,-.12,.86],[1.35,.2,.6],[.1,.25,.8]].forEach(([x,y,z])=>circ(c,p[0]+x*r,p[1]+(y+o)*r,z*r));c.fill()}});
   this.ink=n>.5?'#fff':'#17202f'}}}});
/* 7 Isobaren */
DS.map=({
 mk(){let ph=0;return{draw(c,w,h,dt,t){ph+=dt*(.02+S.w*.0012);const n=S.n,bg=mixc([244,241,233],[17,20,28],n),ink=mixc([34,44,60],[214,222,236],n),q=7,nx=Math.ceil(w/q)+1,ny=Math.ceil(h/q)+1,lo=cl((1022-S.p)/40),fx=w*.6,fy=mix(M.top,h-M.bot,.5),F=new Float32Array(nx*ny);
  c.fillStyle=css(bg);c.fillRect(0,0,w,h);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=i*q,y=j*q,d=Math.hypot((x-fx)/w*1.25,(y-fy)/h*1.1);F[j*nx+i]=(1-Math.exp(-d*d*5.5))*(1+lo*1.1)+(vn(x*.0085-ph*X.ux*2,y*.0085-ph*X.uy*2)-.5)*(.75)+(vn(x*.02+ph,y*.02+40)-.5)*.16}
  if(S.r>.05){const g=9,sn=S.sn>.5;c.fillStyle=css(sn?mixc([120,160,214],[190,214,250],n):mixc([28,98,214],[82,156,255],n));c.beginPath();for(let y=g/2,j=0;y<h;y+=g*.86,j++)for(let x=(j%2)*g/2;x<w+g;x+=g){const v=F[Math.min(ny-1,Math.round(y/q))*nx+Math.min(nx-1,Math.round(x/q))],a=cl((.62+S.r*.05-v)*1.8+(vn(x*.03-t*.4*X.ux,y*.03-t*.4)-.5)*.9),r=a*g*.46*cl(.35+S.r/8);if(r>.5)circ(c,x,y,r)}c.globalAlpha=.9;c.fill();c.globalAlpha=1}
  const L=(v,lw,al)=>{c.strokeStyle=css(ink,al);c.lineWidth=lw;c.beginPath();for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=F[j*nx+i],b=F[j*nx+i+1],d=F[(j+1)*nx+i+1],e=F[(j+1)*nx+i],p=[];if(a<v!==b<v)p.push((i+(v-a)/(b-a))*q,j*q);if(b<v!==d<v)p.push((i+1)*q,(j+(v-b)/(d-b))*q);if(e<v!==d<v)p.push((i+(v-e)/(d-e))*q,(j+1)*q);if(a<v!==e<v)p.push(i*q,(j+(v-a)/(e-a))*q);if(p.length>=4){c.moveTo(p[0],p[1]);c.lineTo(p[2],p[3]);if(p.length===8){c.moveTo(p[4],p[5]);c.lineTo(p[6],p[7])}}}c.stroke()};
  for(let k=0,v=-.3;v<2.1;v+=.105,k++)L(v,k%4?.8:1.7,k%4?.5:.9);
  const T=css(mixc(ramp(TC,S.t),[0,0,0],.12*(1-n)));if(M.hp){const q=cl(Math.min(w,h)/330,.55,1);c.save();c.translate(fx,fy);c.scale(q,q);c.translate(-fx,-fy);c.fillStyle=css(bg);c.beginPath();circ(c,fx,fy,25);c.fill();c.fillStyle=T;c.beginPath();circ(c,fx,fy,20);c.fill();c.fillStyle='#fff';c.font='700 21px Roboto,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(S.p>=1013?TX.hi:TX.lo,fx,fy+1.5);c.restore()}
  // Windpfeile
  c.strokeStyle=T;c.lineWidth=2.4;c.lineCap=c.lineJoin='round';const Lg=14+S.w*.36;if(M.d)[[.18,.58],[.86,.30],[.84,.66],[.36,.68]].forEach(([a,b],i)=>{const u=(t*(.25+S.w*.006)+i*.27)%1,x=w*a+X.ux*(u-.5)*44,y=h*b+X.uy*(u-.5)*44;c.globalAlpha=Math.sin(u*Math.PI);c.beginPath();const ex=x+X.ux*Lg/2,ey=y+X.uy*Lg/2;c.moveTo(x-X.ux*Lg/2,y-X.uy*Lg/2);c.lineTo(ex,ey);const g=Math.atan2(X.uy,X.ux);for(const z of[2.6,-2.6]){c.moveTo(ex,ey);c.lineTo(ex+Math.cos(g+z)*8,ey+Math.sin(g+z)*8)}c.stroke()});c.globalAlpha=1;
  {const q=Math.max(150,M.top*2.3);c.fillStyle=rg(c,0,0,q,[0,css(bg,.97)],[.5,css(bg,.88)],[1,css(bg,0)]);c.fillRect(0,0,q,q)}const f=h-M.bot-2;c.fillStyle=css(bg);c.fillRect(0,f,w,h);c.fillStyle=css(ink);c.fillRect(16,f,w-32,1.5);this.ink=css(ink)}}}});
/* 8 Sonnenbahn */
DS.sunpath=({
 mk(){const f=new Drops(70);return{draw(c,w,h,dt,t){const n=S.n,hz=Math.min(next12()?h*.56:h,h-M.bot-6),e=el0*(1-n),hr=12.48+(sf*2-1)*6.65,A=mixc(mixc(mixc([38,30,84],[24,72,152],e),[52,62,82],S.cl*.8),[7,9,26],n),B=mixc(mixc(mixc([255,128,86],[122,186,240],e),[136,148,166],S.cl*.8),[30,34,84],n);
  c.fillStyle=lg(c,0,0,0,hz,[0,css(A)],[1,css(B)]);c.fillRect(0,0,w,hz+1);c.fillStyle=lg(c,0,hz,0,h,[0,css(mixc(B,[10,14,34],.68))],[.5,css(mixc(A,[8,10,26],.62))],[1,css(mixc(A,[6,8,20],.8))]);c.fillRect(0,hz,w,h-hz);
  const Y=q=>hz-(Math.cos((q/24-.52)*TAU)+.17)*Math.min(h*.225,(hz-M.top)*.74),x=q=>q/24*w,g=lg(c,0,0,w,0,[0,'rgba(255,255,255,.12)'],[hr/24,'rgba(255,255,255,.95)'],[Math.min(1,hr/24+.01),'rgba(255,255,255,.28)'],[1,'rgba(255,255,255,.12)']);
  if(n>.1){c.fillStyle='#fff';for(let i=0;i<40;i++){c.globalAlpha=n*(1-S.cl)*(.3+.6*Math.sin(t+i*2.1)**2);c.beginPath();circ(c,hash(i+3)*w,hash(i+90)*hz*.95,.6+hash(i)*.8);c.fill()}c.globalAlpha=1}
  c.strokeStyle=g;c.lineWidth=2.5;c.beginPath();c.save();c.rect(0,0,w,hz);c.clip();c.beginPath();for(let q=0;q<=24;q+=.25)c.lineTo(x(q),Y(q));c.stroke();c.restore();
  const sx=n>.5?w*.79:x(hr),sy=n>.5?h*.26:Y(hr),up=1-n,r=Math.min(w,h)*.045,gl=Math.min(w,h)*(.55-S.cl*.2);c.globalCompositeOperation='lighter';c.fillStyle=rg(c,sx,sy,gl,[0,n>.5?'rgba(150,170,255,.4)':'rgba(255,196,110,.85)'],[.35,n>.5?'rgba(110,130,255,.12)':'rgba(255,150,80,.25)'],[1,'rgba(255,150,80,0)']);c.globalAlpha=1-S.cl*.6;c.fillRect(0,0,w,h);c.globalAlpha=1-S.cl*.45;c.globalCompositeOperation='source-over';c.fillStyle=n>.5?'#e8ecff':'#fff8e2';c.beginPath();circ(c,sx,sy,r*(1+Math.sin(t*1.6)*.05));c.fill();c.globalAlpha=1;
  // weiche Wolkenbänder
  for(let i=0;i<Math.round(S.cl*6);i++){const L=w*(.35+hash(i)*.35),q=((hash(i+4)*(w+L*2)+t*(3+S.w*.55)*X.sx*(.6+hash(i+8)*.6))%(w+L*2)+w+L*2)%(w+L*2)-L,y=h*(.08+hash(i+12)*.36),b=h*(.03+hash(i+5)*.022);c.fillStyle=lg(c,q-L/2,0,q+L/2,0,[0,'rgba(255,255,255,0)'],[.5,css(mixc([255,255,255],[120,135,190],n*.7),.34)],[1,'rgba(255,255,255,0)']);c.beginPath();c.roundRect(q-L/2,y,L,b,b/2);c.fill()}
  f.draw(c,w,hz,dt,{a:.7});c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.2;c.beginPath();for(let q=0;q<=w+3;q+=3)c.lineTo(q,hz+Math.sin(q*.045-t*2.4*X.sx)*cl(S.w/60)*4);c.stroke();
  const fz=Math.max(10,Math.min(13,w*.04)),y0=hz+fz+13,y1=h-M.bot-3,bw=(w-32)/12,N=next12();if(!N||y1-y0<20)return;const v=N.t,ok=v.filter(q=>q!==null),a=Math.min(...ok),b=Math.max(...ok);
  c.font=`400 ${fz}px Roboto,sans-serif`;c.textAlign='left';c.fillStyle='rgba(255,255,255,.85)';c.fillText(N.past?TX.last12:TX.next12,16,hz+fz+5);
  for(let i=0;i<12;i++){const R=N.r?N.r[i]||0:0,q=16+bw*(i+.5),bh=cl(R/9)*(y1-y0)*.85;c.fillStyle='rgba(255,255,255,.09)';c.beginPath();c.roundRect(q-bw*.32,y0,bw*.64,y1-y0,bw*.3);c.fill();if(bh>1){c.fillStyle='rgba(96,176,255,.95)';c.beginPath();c.roundRect(q-bw*.32,y1-Math.max(bh,bw*.5),bw*.64,Math.max(bh,bw*.5),bw*.3);c.fill()}if(v[i]===null)continue;const ty=mix(y1-bw*.4,y0+bw*.4,(v[i]-a)/(b-a+.01));c.fillStyle=css(mixc(ramp(TC,v[i]),WHITE,.25));c.beginPath();circ(c,q,ty,Math.min(bw*.2,4.5));c.fill()}}}}});
const mood=()=>S.w>=45?'wind':S.r>.05&&S.sn<.5?'sad':S.t<=1?'cold':S.t>=28?'hot':S.n>.6?'sleep':'happy';
/* 9 Tropfenbande */
DS.gang=({
 mk(){let B=[],T0=0,w0=0,h0=0;const K=RR([0,'#2f7df6'],[.5,'#28b4f0'],[1,'#5b6cff']);return{draw(c,w,h,dt,t){const n=S.n,m=mood(),sn=S.sn>.5||S.t<=0,fl=h-M.bot,bg=mixc(mixc(ramp(RR([-6,'#cfe0f7'],[10,'#d3e6ee'],[22,'#ffe9a8'],[34,'#ffb37d']),S.t),[160,176,196],S.cl*.6),[24,26,58],n);
  c.fillStyle=css(bg);c.fillRect(0,0,w,h);c.fillStyle=css(mixc(bg,WHITE,.16*(1-n*.7)));c.beginPath();circ(c,w*.72,h*.36,Math.min(w,h)*.34);c.fill();
  if(w0!==w||h0!==h){B=[];w0=w;h0=h}const sz=Math.sqrt(w*Math.max(40,fl-M.top*.5))*.74,want=Math.round(4+cl(S.s/28)*15);T0-=dt;if(B.length<want&&T0<0){T0=.13;const i=B.length;B.push({x:w*(.15+Math.random()*.7),y:-50,vx:0,vy:80,r:sz*(.066+hash(i+2)*.055),i,a:0})}if(B.length>want)B.splice(want);
  const sub=3,d=dt/sub;for(let s=0;s<sub;s++){for(const b of B){b.vy+=900*d;b.vx+=X.ux*Math.max(0,S.w-18)*(9+5*Math.sin(t*1.7+b.i))*d;if(m==='happy'&&b.g&&Math.random()<d*.35)b.vy=-230-Math.random()*130;if(m==='wind'&&b.g&&Math.random()<d*1.2)b.vy=-220-Math.random()*220;b.vx*=.996;b.x+=b.vx*d;b.y+=b.vy*d;b.a+=b.vx/b.r*d;b.a*=.985;b.g=0;if(b.y>fl-b.r){b.y=fl-b.r;b.vy*=-.32;b.vx*=.94;b.g=1}if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx)*.5}if(b.x>w-b.r){b.x=w-b.r;b.vx=-Math.abs(b.vx)*.5}}
   for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j],dx=b.x-a.x,dy=b.y-a.y,q=Math.hypot(dx,dy)||1,o=a.r+b.r-q;if(o>0){const nx=dx/q,ny=dy/q;a.x-=nx*o/2;a.y-=ny*o/2;b.x+=nx*o/2;b.y+=ny*o/2;const v=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(v<0){a.vx+=nx*v*.6;a.vy+=ny*v*.6;b.vx-=nx*v*.6;b.vy-=ny*v*.6}if(ny>.4)a.g=1;if(ny<-.4)b.g=1}}}
  if(S.r>.05&&!sn){c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2;c.lineCap='round';c.beginPath();for(let i=0;i<8+S.r*5;i++){const y=((hash(i)+t*(1.1+hash(i+4)*.4))%1)*fl,x=hash(i+20)*w*1.2+X.ux*cl(S.w/70)*y*.5-w*.1;c.moveTo(x,y);c.lineTo(x-X.ux*cl(S.w/70)*8,y-15)}c.stroke()}
  c.fillStyle=css(mixc(bg,[0,0,0],.13));c.fillRect(0,fl,w,h);
  B.forEach(b=>{const k=mixc(sn?mixc([255,255,255],[214,230,250],hash(b.i)):ramp(K,hash(b.i)),[20,24,70],n*.35),q=cl(b.vy/700,-.12,.22),r=b.r;c.save();c.translate(b.x,b.y);c.rotate(b.a*.35);c.scale(1-q*.5,1+q*.5);const tip=X.ux*cl(S.w/70)*r*.5;c.fillStyle=rg(c,-r*.3,-r*.4,r*1.9,[0,css(mixc(k,WHITE,.42))],[.55,css(k)],[1,css(mixc(k,[20,30,110],.35))]);c.beginPath();if(sn)circ(c,0,0,r);else{c.moveTo(tip,-r*1.62);c.bezierCurveTo(r*.25+tip*.6,-r*1.05,r,-r*.62,r,0);c.arc(0,0,r,0,Math.PI);c.bezierCurveTo(-r,-r*.62,-r*.25+tip*.6,-r*1.05,tip,-r*1.62)}c.fill();if(!sn){c.fillStyle='rgba(255,255,255,.75)';disc(c,-r*.5,-r*.42,r*.13,r*.24,.6)}
   face(c,0,r*.06,r*1,b.y<fl-r*4&&!b.g?'wind':m==='sad'?'happy':m,t+b.i*.7,{f:b.i,ink:sn||n<.6?'#1d2a4d':'#10183a'});if(sn&&b.i%2===0)woolly(c,0,-r*.72,r*.95,['#ff5a5f','#ffb020','#2bb673'][b.i%3]);c.restore();if(m==='sleep'&&b.i===0)zzz(c,b.x+r,b.y-r*1.3,r*1.2,t)});this.ink=n>.5?'#fff':'#1d2a4d'}}}});
const on={};
return{draw(k,C,c,w,h,dt,t){sync(C,dt,t);const D=DS[k],s=on[k]||(on[k]=D.mk?D.mk():D);c.save();s.draw(c,w,h,dt,t);c.restore();return s.ink||'#ffffff'}};
}
function makeScenes(TX) {
const S = { t: 12, h: 60, r: 0, s: 0, w: 6, g: 8, d: 250, n: 0, p: 1013 }, X = {}, M = { hp: false, cl: null, top: 60, bot: 60, box: null, h: true, d: true, ring: null, sun: { e: 40, f: 0.5, q: 0.7 }, mo: 6 }, H = { t: null, r: null, w: null, d: null, p: null, e: null }, F = { t: null, f: null, r: null, w: null, d: null, e: null };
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

/* ================================================================== *
 *  Launische Wolke und Pixelspiel
 * ================================================================== */
const INK='#23303f';
const dusk=(q,k=.6)=>mixc(q,[10,16,34],S.n*k);                    // Farbe bei Nacht abdunkeln
const paint=(s,k)=>css(dusk(hex(s),k));
const raining=()=>S.r>.03&&!X.snow, snowing=()=>S.r>.03&&X.snow;
/* Laune aus dem Wetter: das Auffälligste gewinnt */
const mood=()=>S.w>=45?'wind':raining()?'sad':S.t<=1?'cold':S.t>=28?'hot':S.n>.6?'sleep':'happy';
/* Platz für die Figur zwischen Temperatur oben und Werten unten */
const area=(w,h)=>{const a=Math.min(M.top||h*.25,h*.4),b=h-Math.min(M.bot||h*.2,h*.36);return{a,b,x:w/2,u:Math.min(b-a,w*.62)}};

const backdrop=(c,w,h,t,hz)=>{
 const sky=dusk(mixc(ramp(R([-10,'#8fb0e4'],[8,'#78b7dc'],[20,'#4fa9e8'],[34,'#62b8ee']),S.t),[116,128,144],X.cloud*.75),.88),g=glow(M.sun.e)*.8*(1-X.cloud*.7);
 c.fillStyle=lg(c,0,0,0,hz,[0,css(mixc(sky,[10,30,70],.22))],[.75,css(mixc(mixc(sky,WHITE,.18*(1-S.n)),[244,136,72],g))],[1,css(mixc(sky,[244,160,96],g*.7))]);c.fillRect(0,0,w,h);
 const k=Math.min(w,h);
 if(S.n>.02){c.fillStyle='#fff';for(let i=0;i<46;i++){c.globalAlpha=S.n*(1-X.cloud*.9)*(.4+.4*Math.sin(t*1.3+i*2));c.beginPath();circ(c,hash(i+40)*w,hash(i+80)*hz*.9,.6+hash(i+7)*.9);c.fill()}
  c.globalAlpha=S.n*(1-X.cloud*.7);moon(c,w*.82,Math.max(h*.24,(M.top||0)+k*.05),k*.055)}
 c.globalAlpha=(1-X.cloud*.8)*(1-S.n);const sx=w*(.5+.4*M.sun.f),sy=mix(hz,h*.15,sunY()),sr=k*.06;c.fillStyle=sunCol();c.beginPath();circ(c,sx,sy,sr);c.fill();
 c.strokeStyle=sunCol();c.lineWidth=k*.012;c.lineCap='round';c.beginPath();for(let i=0;i<10;i++){const a=i/10*TAU+t*.25,r=sr*(1.45+.12*Math.sin(t*3+i));c.moveTo(sx+Math.cos(a)*r,sy+Math.sin(a)*r);c.lineTo(sx+Math.cos(a)*r*1.28,sy+Math.sin(a)*r*1.28)}c.stroke();c.globalAlpha=1;
};
const hills=(c,w,h,y,col,f=0,amp=6)=>{c.fillStyle=css(col);c.beginPath();c.moveTo(0,h);for(let x=0;x<=w+6;x+=6)c.lineTo(x,y+Math.sin(x*.014+f)*amp);c.lineTo(w,h);c.fill()};
const meadow=()=>dusk(mixc(ramp(LAND,M.mo),WHITE,snowing()||S.t<-4?.8:0),.62);
/* Verlauf unten und oben, damit die Werte lesbar bleiben */
const veil=(c,w,h)=>{const z=Math.min((M.bot||h*.2)+22,h*.5);c.fillStyle=lg(c,0,h-z,0,h,[0,'rgba(8,14,24,0)'],[.45,'rgba(8,14,24,.5)'],[1,'rgba(8,14,24,.72)']);c.fillRect(0,h-z,w,z);c.fillStyle=lg(c,0,0,0,h*.3,[0,'rgba(8,14,24,.42)'],[1,'rgba(8,14,24,0)']);c.fillRect(0,0,w,h*.3)};

const disc=(c,x,y,r,ry=r,a=0)=>{c.beginPath();c.ellipse(x,y,r,ry,a,0,TAU);c.fill()};
const shades=(c,x,y,s)=>{c.fillStyle='#151b24';c.beginPath();c.roundRect(x-s*.78,y-s*.26,s*.7,s*.5,s*.2);c.roundRect(x+s*.08,y-s*.26,s*.7,s*.5,s*.2);c.rect(x-s*.12,y-s*.18,s*.24,s*.1);c.fill();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=s*.06;c.lineCap='round';c.beginPath();c.moveTo(x-s*.6,y+s*.08);c.lineTo(x-s*.42,y-s*.12);c.moveTo(x+s*.26,y+s*.08);c.lineTo(x+s*.44,y-s*.12);c.stroke()};
/* Gesicht: s ist etwa der halbe Augenabstand mal zwei */
const face=(c,x,y,s,m,t,o={})=>{
 const e=s*.42,blink=(t+(o.f||0))%4.3<.13;c.save();c.translate(m==='cold'?x+Math.sin(t*38)*s*.035:x,y);c.lineCap=c.lineJoin='round';c.strokeStyle=c.fillStyle=o.ink||INK;c.lineWidth=s*.1;
 if(o.cheek!==0){c.fillStyle=m==='cold'?'rgba(90,150,240,.45)':'rgba(255,110,120,.42)';disc(c,-s*.74,s*.3,s*.19,s*.13);disc(c,s*.74,s*.3,s*.19,s*.13);c.fillStyle=o.ink||INK}
 if(m==='hot')shades(c,0,0,s*1.05);
 else if(m==='sleep'||blink){c.beginPath();for(const q of[-e,e]){c.moveTo(q-s*.16,0);c.quadraticCurveTo(q,s*.16,q+s*.16,0)}c.stroke()}
 else if(m==='wind'){c.beginPath();for(const q of[-1,1]){c.moveTo(q*(e+s*.16),-s*.14);c.lineTo(q*(e-s*.12),0);c.lineTo(q*(e+s*.16),s*.14)}c.stroke()}
 else{const lx=cl(X.ux,-1,1)*s*.05;for(const q of[-e,e]){c.fillStyle=o.ink||INK;disc(c,q,0,s*.15,s*.19);c.fillStyle='#fff';disc(c,q+s*.05+lx,-s*.07,s*.06)}
  if(m==='sad'){c.beginPath();for(const q of[-1,1]){c.moveTo(q*(e+s*.2),-s*.24);c.lineTo(q*(e-s*.14),-s*.38)}c.stroke()}}
 c.fillStyle=o.ink||INK;c.beginPath();const my=s*.36;
 if(m==='happy'){c.arc(0,my-s*.08,s*.24,.15,Math.PI-.15);c.closePath();c.fill();c.fillStyle='#ff7d86';c.beginPath();c.ellipse(0,my+s*.1,s*.12,s*.06,0,0,TAU);c.fill()}
 else if(m==='hot'){c.arc(0,my,s*.2,.1,Math.PI-.1);c.stroke();c.fillStyle='#ff7d86';c.beginPath();c.roundRect(s*.02,my+s*.14,s*.17,s*(.2+.04*Math.sin(t*9)),s*.08);c.fill()}
 else if(m==='sad'){c.arc(0,my+s*.24,s*.18,Math.PI+.35,TAU-.35);c.stroke()}
 else if(m==='wind'){for(let i=0;i<=8;i++)c.lineTo((i/8-.5)*s*.6,my+s*.05+Math.sin(i*1.6+t*14)*s*.06);c.stroke()}
 else if(m==='cold'){for(let i=0;i<=6;i++)c.lineTo((i/6-.5)*s*.46,my+(i%2?s*.11:0));c.stroke()}
 else disc(c,0,my+s*.02,s*.07,s*(.08+.03*Math.sin(t*1.6)));
 c.restore()};
const zzz=(c,x,y,s,t)=>{c.fillStyle='#fff';c.textAlign='center';for(let i=0;i<3;i++){const u=(t*.28+i/3)%1;c.globalAlpha=Math.sin(u*Math.PI)*.9;c.font=`700 ${Math.round(s*(.3+u*.45))}px Roboto,sans-serif`;c.fillText('z',x+u*s*1.1+Math.sin(u*7)*s*.12,y-u*s*1.5)}c.globalAlpha=1};
const woolly=(c,x,y,s,col='#e2504f')=>{c.fillStyle=paint(col,.4);c.beginPath();c.arc(x,y,s*.62,Math.PI,0);c.fill();c.fillStyle=paint('#ffffff',.4);c.beginPath();c.roundRect(x-s*.7,y-s*.1,s*1.4,s*.26,s*.13);c.fill();disc(c,x,y-s*.68,s*.17)};
const gust=(c,w,h,t,y0,y1)=>{const k=cl((S.w-14)/40);if(k<=0)return;c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2;c.lineCap='round';const d=X.ux<0?-1:1;for(let i=0;i<7;i++){const u=(hash(i+3)+t*(.15+S.w*.007))%1,L=30+S.w*.7,x=d>0?u*(w+L*2)-L:w-u*(w+L*2)+L,y=mix(y0,y1,hash(i+11));c.globalAlpha=k*Math.sin(u*Math.PI)*.8;c.beginPath();c.moveTo(x-d*L,y);c.bezierCurveTo(x-d*L*.5,y-6,x-d*L*.3,y+6,x,y);if(i%2)c.arc(x,y-6,6,Math.PI/2,-Math.PI*(d>0?.9:.1),d>0);c.stroke()}c.globalAlpha=1};
const splash=new Rings();

/* Launische Wolke */
const cloudy=()=>{const f=new Fall(120);return{draw(c,w,h,dt,t){
 const A=area(w,h),m=mood(),hz=A.b-4;backdrop(c,w,h,t,hz);hills(c,w,h,hz-10,mixc(meadow(),dusk([120,150,190]),.35),2,9);hills(c,w,h,hz+4,meadow(),0,6);
 const s=A.u*.27,x=A.x+Math.sin(t*.5)*w*.03+X.ux*cl(S.w/70)*w*.1,y=A.a+(A.b-A.a)*.4+Math.sin(t*1.4)*s*.07,base=y+s*.7;
 if(S.r>.03){f.draw(c,x-s*1.7,base-4,s*3.4,A.b-base+6,dt,t,{col:'rgba(170,215,255,.95)',lw:2.2,hit:(a,b)=>{if(Math.random()<.4&&!X.snow)splash.add(a,b,9)}});splash.draw(c,dt,.3)}
 else if(m==='happy'&&S.n<.3){c.lineWidth=s*.09;['#ff6b6b','#ffb14e','#ffe066','#6fd08c','#5aa9f0'].forEach((k,i)=>{c.globalAlpha=.55;c.strokeStyle=k;c.beginPath();c.arc(x,base+s*.55,s*(2.15-i*.09),Math.PI,0);c.stroke()});c.globalAlpha=1}
 const g=cl(X.wet*1.1+(S.w>45?.35:0)),col=dusk(mixc(WHITE,[96,108,128],g),.42),br=1+Math.sin(t*1.8)*.018;
 c.save();c.translate(x,y);c.transform(br,0,-X.ux*cl(S.w/80)*.35,1/br,0,0);
 const P=[[-1.25,.3,.52],[-.68,-.12,.72],[.08,-.42,.86],[.8,-.06,.68],[1.3,.32,.5],[0,.28,.72],[-.6,.36,.5],[.66,.38,.48]];
 c.fillStyle=css(mixc(col,[20,40,80],.2));c.beginPath();P.forEach(([a,b,r])=>circ(c,a*s,b*s+s*.09,r*s));c.fill();c.fillStyle=css(col);c.beginPath();P.forEach(([a,b,r])=>circ(c,a*s,b*s,r*s));c.fill();
 face(c,0,0,s*.72,m,t);if(m==='cold')woolly(c,0,-s*.98,s*.72,'#4f8fe2');c.restore();
 if(m==='sad'){c.fillStyle='#7cc4f8';for(const q of[-1,1]){const u=(t*.8+(q>0?.5:0))%1;disc(c,x+q*s*.32,y+s*(.15+u*.55),s*.06*(1-u*.4),s*.09)}}
 if(m==='sleep')zzz(c,x+s*1.1,y-s*.7,s*.7,t);
 if(S.w>=62&&S.r>5&&t%5<.18){c.fillStyle='#ffe45c';c.beginPath();[[.1,.7],[-.32,1.45],[0,1.4],[-.24,2.1],[.5,1.2],[.16,1.24],[.42,.7]].forEach(([a,b])=>c.lineTo(x+a*s,y+b*s));c.fill();c.fillStyle='rgba(255,255,255,.14)';c.fillRect(0,0,w,h)}
 gust(c,w,h,t,A.a,A.b);veil(c,w,h)}}};

/* Pixelspiel: der Hase läuft so schnell wie der Wind */
const HARE=['...##.##....','...##.##....','...#o#o#....','...#####....','..#######...','..#k##k##...','..###p###...','...#####..w.','..#######ww.','..#######...','..##...##...'];
const HARE2=HARE.slice(0,10).concat(['...##.##....']);
const pixel=()=>{let lo,l,W=0,H=0,P=4;const dr=Array.from({length:90},()=>({x:Math.random(),y:Math.random(),z:Math.random()}));let run=0,jump=0,jt=0;return{
 size(w,h){P=Math.max(3,Math.round(Math.min(w,h)/78));W=Math.ceil(w/P);H=Math.ceil(h/P);lo=cv(W,H);l=lo.getContext('2d')},
 draw(c,w,h,dt,t){
  const A=area(w,h),gy=Math.round(A.b/P)-3,D=X.ux<0?-1:1,px=(x,y,a,b,k)=>{l.fillStyle=k;l.fillRect(Math.round(x),Math.round(y),a,b)};
  const sky=dusk(mixc([92,176,240],[124,136,152],X.cloud*.75),.85),g=glow(M.sun.e)*.8*(1-X.cloud*.7);for(let i=0;i<8;i++){const y=Math.floor(gy*i/8);px(0,y,W,Math.ceil(gy/8)+1,css(mixc(mixc(sky,WHITE,i*.035*(1-S.n)),[246,140,80],g*i/8)))}
  if(S.n>.3)for(let i=0;i<30;i++)if(Math.sin(t*2+i*3)>-.4){l.globalAlpha=S.n*(1-X.cloud*.8);px(hash(i)*W,hash(i+50)*gy*.8,1,1,'#fff')}l.globalAlpha=1;
  const sx=S.n>.5?W*.84:W*(.5+.38*M.sun.f),sy=S.n>.5?H*.27:mix(gy,H*.15,sunY()),R0=5;l.globalAlpha=1-X.cloud*.75;for(let y=-R0;y<=R0;y++)for(let x=-R0;x<=R0;x++)if(x*x+y*y<=R0*R0+2&&!(S.n>.5&&(x+3)**2+(y+1)**2<R0*R0-2))px(sx+x,sy+y,1,1,S.n>.5?'#f3f1e2':'#ffe14d');l.globalAlpha=1;
  const cn=Math.round(X.cloud*4);for(let i=0;i<cn;i++){const x=((hash(i)*(W+30)+drift*.12*(1+i*.3))%(W+30)+W+30)%(W+30)-24,y=H*.1+hash(i+5)*gy*.35,k=css(dusk(mixc(WHITE,[134,144,160],X.wet),.6));px(x+4,y,10,3,k);px(x,y+3,19,4,k);px(x+8,y-2,5,2,k)}
  run+=dt*(5+S.w*.55)*(m0()?0:1);const land=meadow();
  for(let x=0;x<W;x++){const z=x+Math.floor(run*.25)*D,a=Math.round((Math.sin(z*.07)+Math.sin(z*.031+2))*4);px(x,gy-9-a,1,H,css(mixc(land,dusk([90,130,190]),.45)))}
  const sp=46;for(let i=-1;i<W/sp+2;i++){const n=Math.floor(run/sp)*D+i*1,x=i*sp-((run%sp)*D);const lf=leaves(),k=css(dusk(ramp(LEAF,M.mo),.6)),tr=paint('#6b4a34',.6);px(x+6,gy-9,2,9,tr);px(x+3,gy-8,3,1,tr);if(lf>.05){px(x+2,gy-15,10,5,k);px(x+4,gy-18,6,3,k)}else{px(x+8,gy-11,3,1,tr);px(x+10,gy-13,1,2,tr)}if(snowing())px(x+4,gy-18,6,1,'#fff');void n}
  px(0,gy,W,H,css(mixc(land,[0,0,0],.12)));px(0,gy,W,2,css(land));for(let i=0;i<W/8+2;i++){const x=i*8-((run%8)*D);px(x,gy+4,4,2,css(mixc(land,[0,0,0],.28)));px(x+4,gy+8,4,2,css(mixc(land,[0,0,0],.28)))}
  const pud=Math.round(cl(X.amt)*18);if(pud>1){const x=((W*.8-run*D)%(W+40)+W+40)%(W+40)-20;px(x,gy,pud+6,2,paint(X.snow?'#e8f4ff':'#3f9be0',.5))}
  const ob=((W*1.1-run*D)%(W+34)+W+34)%(W+34)-17,hx=Math.round(W/2-6);px(ob,gy-6,6,6,paint('#e8913a',.5));px(ob+1,gy-5,4,4,paint('#ffd23f',.5));px(ob+2,gy-4,2,2,paint('#b5641d',.5));
  const dist=(ob-hx)*D;if(jt<=0&&dist>-4&&dist<13+S.w*.12&&!m0())jt=.75;if(jt>0){jt-=dt;jump=Math.sin(cl(1-jt/.75)*Math.PI)*15}else jump=m0()?0:Math.abs(Math.sin(run*.35))*1.6;
  const spr=(Math.floor(run*.4)%2&&jt<=0)?HARE2:HARE,by=gy-11-Math.round(jump),col=paint(S.t<=1?'#e9eef5':'#c98f5e',.4),K={'#':col,o:paint('#ffb3c1',.4),k:m0()?col:'#1a2230',p:'#ff7d86',w:'#fff'};
  spr.forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch!=='.')px(hx+(D>0?11-x-(0):x),by+y,1,1,K[ch])}));
  if(m0()){px(hx+3,by+5,2,1,'#1a2230');px(hx+7,by+5,2,1,'#1a2230');const u=Math.floor(t*2)%4;px(hx+14+u,by-2-u*2,3,1,'#fff');px(hx+15+u,by-1-u*2,1,1,'#fff');px(hx+14+u,by-u*2,3,1,'#fff')}
  if(S.t>=28)px(hx+2,by+5,8,2,'#10151d');if(S.t<=1){px(hx+2,by+7,8,2,paint('#e2504f',.4));px(hx+(D>0?1:9),by+9,2,3,paint('#e2504f',.4))}
  if(raining()){px(hx-1,by-5,14,2,paint('#ff6b6b',.4));px(hx+1,by-7,10,2,paint('#ff6b6b',.4));px(hx+4,by-8,4,1,paint('#ffd23f',.4));px(hx+6,by-3,1,8,'#5b4636')}
  if(S.r>.03)dr.slice(0,Math.ceil(90*cl(.1+X.wet))).forEach(o=>{o.y+=dt*(X.snow?.22:1.5)*(.7+o.z*.6);o.x+=X.wx*dt*.004;if(o.y>1){o.y=0;o.x=Math.random()}const x=((o.x%1)+1)%1*W;if(X.snow)px(x,o.y*gy,1,1,'#fff');else px(x,o.y*gy,1,3,'#a8d8ff')});
  c.imageSmoothingEnabled=false;c.drawImage(lo,0,0,W*P,H*P);c.imageSmoothingEnabled=true;veil(c,w,h)}}};
const m0=()=>mood()==='sleep';

const SC = { ring: ring(), forecast: tag(true), window: fenster(), day: tag(),
  cloud: cloudy(), pixel: pixel() };
const NEW = makeModern(TX, M, H, F);
let clock = 0;
return {
  S, M, H, F,
  size: (v, w, h) => { if (SC[v] && SC[v].size) SC[v].size(w, h); },
  step(v, c, w, h, T, dt, snap) {
    clock += dt;
    const f = snap ? 1 : 1 - Math.exp(-dt * 2.6);
    Object.keys(S).forEach((k) => {
      if (k === 'd') S.d = (S.d + (((T.d - S.d + 540) % 360) - 180) * f + 360) % 360;
      else S[k] += (T[k] - S[k]) * f;
    });
    derive(clock);
    drift += X.ux * (6 + X.now * 1.6) * dt;
    if (SC[v]) { SC[v].draw(c, w, h, dt, clock); return '#ffffff'; }
    return NEW.draw(v, { S, X }, c, w, h, dt, clock);
  },
};
}

/* ================================================================== *
 *  Karte
 * ================================================================== */
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V4M6 10l6-6 6 6"/></svg>';

/* Bewölkung je Zustand der Wetter-Entität. Ohne Entität schätzt die Karte sie aus der Luftfeuchtigkeit. */
const CLOUDS = { 'clear-night': 0.08, sunny: 0.08, windy: 0.25, partlycloudy: 0.45, 'windy-variant': 0.6, cloudy: 0.9, fog: 0.9, rainy: 0.9, snowy: 0.9, 'snowy-rainy': 0.95, hail: 1, lightning: 1, 'lightning-rainy': 1, pouring: 1 };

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
    this._T = { t: 12, h: 60, r: 0, s: 0, w: 6, g: 8, d: 250, n: 0, p: 1013 };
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
        { name: 'views', selector: { select: { multiple: true, mode: 'list', options: VIEWS.map((v) => ({ value: v, label: L[v] })) } } },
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
    if (config.view && !VIEWS.includes(config.view) && !GONE.includes(config.view)) throw new Error(`view: ${VIEWS.join(' | ')}`);
    this._config = { view: 'ring', tap_switch: true, show_forecast: true, return_after: 60, wind_unit: 'km/h', rain_total_mode: 'day', ...config };
    if (GONE.includes(this._config.view)) this._config.view = 'ring';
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
    const felt = feelsLike(V.t, V.h, V.w);
    const text = {
      t0: V.t === null ? '–' : deg(V.t),
      fe: felt === null ? '' : `${L.feels} ${deg(felt)}`,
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
    if (V.p !== null && V.p !== undefined) T.p = V.p;
    this._sc.M.hp = V.p !== null && V.p !== undefined;
    T.r = V.anim === undefined ? V.r || 0 : V.anim;
    T.s = V.s || 0;
    T.w = V.w || 0;
    T.g = Math.max(T.w, V.g || 0);
    T.d = V.d === null ? 270 : V.d;
    T.n = nightOf(sky.sun.e);
    const wx = [c.weather, this._fc && this._fc.id].map((id) => id && this._hass.states[id]).find(Boolean);
    this._sc.M.cl = c.demo || !wx || CLOUDS[wx.state] === undefined ? null : CLOUDS[wx.state];
    this._sc.M.sun = sky.sun;
    this._sc.M.mo = sky.mo;
    this._sc.M.f = fahr;
    this._sc.M.t = V.t !== null;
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
    this._sc = makeScenes({ card: [L.card[0], L.card[2], L.card[4], L.card[6]], ago24: L.ago24, ago12: L.ago12, now: L.now, next12: L.next12, last12: L.last12, hi: L.hi, lo: L.lo });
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
    const top = (num, extra = '') => `<div class="top">${val('t', `<b data-v="${num}"></b>${extra}`, 'dt')}${press}</div>`;
    const feel = '<small data-v="fe"></small>';
    FUN.forEach((v) => { html[v] = `${top('t', MODERN.includes(v) ? feel : '')}${strip('s', L.today)}`; });
    html.flow = `<div class="top"><small data-v="fe"></small>${press}</div><div class="low">${val('t', '<b data-v="t0"></b>', 'dt')}${strip('s', L.today)}</div>`;
    html.digit = `<div class="top"><small data-v="fe"></small>${press}</div>${val('t', '<span data-v="t"></span>', 'big')}${strip('s', L.today)}`;
    const tile = (n, role, inner, cls = '') => val(role, inner, `b${n} ${cls}`);
    html.tiles = `<div class="bn">${tile(1, 't', `<b data-v="t"></b>${feel}`)}${tile(2, 's', `<b data-v="s"></b><small>${L.today}</small><u><i data-v="r"></i> <i data-v="ru"></i></u>`)}${tile(3, 'h', `<b data-v="h"></b><small>${L.hum}</small>`)}${tile(4, 'w', '<b data-v="w"></b><small data-v="wu"></small><small data-v="bf"></small>')}${tile(5, 'p', `<b data-v="p"></b><span class="tr3">${ARROW}</span>`, 'pr')}</div>`;
    const cyc = this._cycle();
    const fix = this._config.height ? `${Number(this._config.height)}px` : '';
    this.shadowRoot.innerHTML = `<style>${CSS}${HIST_CSS}</style><ha-card><div class="stage${this._config.show_forecast ? ' tall' : ''}"${fix ? ` style="height:${fix}"` : ''}>
      <canvas aria-hidden="true"></canvas>
      ${this._config.tap_switch ? `<button type="button" class="tap" aria-label="${L.next}"></button>` : ''}
      ${VIEWS.map((v) => `<div class="view ${FUN.includes(v) ? 'fun ' : ''}${v}">${html[v]}</div>`).join('')}
      <div class="msg" hidden></div><div class="dots" aria-hidden="true">${cyc.map(() => '<i></i>').join('')}</div>
    </div></ha-card>`;
    const q = (s) => this.shadowRoot.querySelector(s);
    this._el = { stage: q('.stage'), cv: q('canvas'), msg: q('.msg'), dots: q('.dots') };
    this._ctx = this._el.cv.getContext('2d');
    this._w = 0;
    this._ink = '';
    this.shadowRoot.querySelectorAll('.v').forEach((b) => b.addEventListener('click', () => {
      const r = b.dataset.role; const c = this._config;
      if (this._panel.open(r, this._view === 'forecast')) return;
      const id = r === 'r' || r === 's' ? c.rain || c.weather : null;   // nur Regen ja/nein oder Vorhersage: kein Verlauf
      if (id) this._moreInfo(id);
    }));
    if (q('.tap')) {
      let x0 = null; let y0 = 0; let swiped = false;
      q('.tap').addEventListener('pointerdown', (e) => { x0 = e.clientX; y0 = e.clientY; swiped = false; });
      q('.tap').addEventListener('pointerup', (e) => {
        const dx = x0 === null ? 0 : e.clientX - x0; x0 = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > 1.5 * Math.abs(e.clientY - y0)) { swiped = true; this._next(dx < 0 ? 1 : -1); }
      });
      q('.tap').addEventListener('click', () => { if (!swiped) this._next(); swiped = false; });
    }
    if (q('.fcs')) q('.fcs').addEventListener('click', () => this._go('forecast'));
    this._show();
  }

  _moreInfo(entityId) { this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId }, bubbles: true, composed: true })); }

  _show() {
    this._el.stage.dataset.view = this._view;
    this._el.dots.querySelectorAll('i').forEach((d, i) => d.classList.toggle('on', this._cycle()[i] === this._view));
    this._w = 0;
  }

  /** Ansichten in der Reihenfolge beim Antippen. Die Hauptansicht ist immer dabei. */
  _cycle() {
    const w = this._config.views;
    return Array.isArray(w) && w.some((v) => VIEWS.includes(v)) ? VIEWS.filter((v) => w.includes(v) || v === this._config.view) : VIEWS;
  }

  _next(step = 1) { const L = this._cycle(); const i = L.indexOf(this._view); this._go(L[(Math.max(0, i) + step + L.length) % L.length]); }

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
    if (this._view === 'tiles') {
      const box = {};
      this.shadowRoot.querySelectorAll('.bn .v').forEach((e) => { const n = e.parentNode; box[e.classList[1]] = [n.offsetLeft + e.offsetLeft, n.offsetTop + e.offsetTop, e.offsetWidth, e.offsetHeight]; });
      this._sc.M.box = box;
      const s = this.shadowRoot.querySelector('.bn .b3 small'); this._sc.M.hy = s.offsetTop + s.offsetHeight + 3;
    } else if (FUN.includes(this._view)) {
      const v = this.shadowRoot.querySelector(`.view.${this._view}`); const a = v.querySelector('.top'); const b = v.querySelector('.strip');
      this._sc.M.top = a.offsetTop + a.offsetHeight + 4;
      this._sc.M.bot = this._h - b.offsetTop - (this._view === 'flow' ? b.offsetParent.offsetTop : 0) + 6;
    }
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
    const ink = this._sc.step(this._view, this._ctx, this._w, this._h, this._T, dt, snap);
    if (ink !== this._ink) {
      this._ink = ink; const st = this._el.stage;
      const [r, g, b] = (ink[0] === '#' ? [1, 3, 5].map((i) => parseInt(ink.length < 5 ? ink[(i + 1) / 2].repeat(2) : ink.slice(i, i + 2), 16)) : ink.match(/\d+/g).map(Number));
      st.style.setProperty('--ink', ink); st.classList.toggle('dark-ink', r + g + b < 384);
    }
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
${FUN.map((v) => `.stage[data-view=${v}] .view.${v}`).join(',')}{display:block}
.fun .top{position:absolute;left:16px;right:16px;top:10px;display:flex;align-items:baseline;justify-content:space-between}.fun .dt b{font-size:clamp(24px,min(13cqh,9.5cqw),52px)}.fun .strip{position:absolute;left:16px;right:16px;bottom:max(10px,3cqh)}.tap{touch-action:pan-y}
${MODERN.map((v) => `.view.${v}`).join(',')}{color:var(--ink,#fff)}.dark-ink .fun{text-shadow:none}
.fun .top .dt small{font-size:clamp(11px,min(4.2cqh,4.4cqw),15px)}.fun .top>small{font-size:clamp(11px,min(4.2cqh,4.4cqw),15px)}
.sky .dt b,.isle .dt b,.sunpath .dt b{font-weight:300;letter-spacing:-.03em}.map .dt b{font-family:Georgia,"Noto Serif",serif;font-weight:500;letter-spacing:-.03em}
.sky .strip{left:9px;right:9px;bottom:9px;padding:9px 11px;border-radius:14px;background:rgba(11,20,43,.42);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.flow .low{position:absolute;left:0;right:0;bottom:0}.flow .low .dt{display:block;margin:0 0 8px 12px}.flow .low .dt b{font-size:clamp(48px,min(40cqh,42cqw),190px);font-weight:200;letter-spacing:-.07em;line-height:.9}.flow .low .strip{position:static;margin:0 16px max(10px,3cqh)}
.digit .big{position:absolute;left:8%;right:8%;top:24%;height:42%;color:transparent;text-shadow:none;overflow:hidden}
.bn{position:absolute;inset:8px;display:grid;gap:7px;grid-template-columns:1fr 1fr;grid-template-rows:1.4fr 1.1fr .8fr}.bn .v{position:relative;padding:min(3.2cqh,10px) 12px;min-height:0;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-start;align-items:flex-start;line-height:1.12;text-align:left}.bn .v[hidden]{display:none}
.bn b{font-size:clamp(14px,min(7.4cqh,7.4cqw),30px);letter-spacing:-.02em}.bn small{font-size:clamp(10px,min(3.8cqh,3.7cqw),14px)}.bn .b1{color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.35)}.bn .b1 b{font-size:clamp(20px,min(11.5cqh,12cqw),46px);line-height:1}
.bn u{position:absolute;right:8px;bottom:8px;text-decoration:none;color:#fff;font-weight:700;font-size:clamp(11px,min(4.2cqh,4.4cqw),15px);background:rgba(13,35,80,.72);border-radius:8px;padding:2px 7px;text-shadow:none;white-space:nowrap}.bn i{font-style:normal}
.bn .b5{grid-column:span 2;flex-direction:row;align-items:flex-start;gap:8px;padding-bottom:22px}.bn .b5 .tr3{width:1em;margin-top:.35em}.bn:has(.b5[hidden]){grid-template-rows:1.4fr 1.1fr}
@container (min-aspect-ratio:3/2){.bn{grid-template-columns:1.35fr 1fr 1fr;grid-template-rows:1fr 1fr}.bn .b1{grid-row:span 2}.bn .b5{grid-column:auto}.bn:has(.b5[hidden]) .b4{grid-column:span 2}}
@container (max-width:215px){.bn .v{padding-left:8px;padding-right:3px}.bn small{font-size:9.5px}.bn .b2 u{right:4px;padding:2px 5px}}
@container (max-height:225px){.bn .b5{padding-bottom:4px}.bn .b4 [data-v=bf]{display:none}}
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
    description: 'Outdoor climate and forecast as an animated scene: 15 views from climate ring to weather map.' });
}
console.info(`%c Weather Card by Lutarym %c v${VERSION} `, 'background:#62bdf5;color:#0B1017;font-weight:700', 'background:#131A24;color:#E8EDF4');
})();
