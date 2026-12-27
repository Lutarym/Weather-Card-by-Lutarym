/**
 * outdoor-klima-by-lutarym.js
 * Version 1.2.0
 * Lovelace Custom Card für Home Assistant: Außenklima als animierte Szene.
 *
 * Ansichten: ring (Klimaring, Standard), window (Blick durchs Fenster),
 * day (Tageslandschaft der letzten 24 Stunden).
 * Sprachen: Englisch, Deutsch, Französisch, Japanisch
 * Einrichtung und alle Optionen: siehe README.md
 * Lizenz: GPL-3.0
 */
(() => {
const VERSION = '1.2.0';
const TAG = 'outdoor-klima-by-lutarym';
const VIEWS = ['ring', 'window', 'day'];
const HOUR = 3600e3;
const HISTORY_MS = 10 * 60e3;

/* ================================================================== *
 *  Texte
 * ================================================================== */
const I18N = {
  de: {
    today: 'l/m² heute', in24: 'l/m² in 24 h', rate: 'mm/h', hum: 'Feuchte', gust: 'Böen', approx: 'ca. ',
    ago24: 'vor 24 h', ago12: 'vor 12 h', now: 'jetzt', noHist: 'Kein Verlauf verfügbar', loading: 'Verlauf wird geladen',
    setup: 'Bitte im Editor Entitäten auswählen', next: 'Nächste Ansicht', rain: 'Regen', dry: 'trocken',
    ring: 'Klimaring', window: 'Blick durchs Fenster', day: 'Tageslandschaft',
    card: ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'],
    f_view: 'Hauptansicht', f_tap_switch: 'Antippen wechselt die Ansicht', f_return_after: 'Zurück zur Hauptansicht nach (Sekunden, 0 = nie)',
    f_temperature: 'Außentemperatur', f_humidity: 'Luftfeuchtigkeit', f_pressure: 'Luftdruck', up: 'steigend', flat: 'gleichbleibend', down: 'fallend', f_weather: 'Wetter-Entität (Ersatz für fehlende Sensoren)',
    f_rain: 'Regensensor (Regen ja/nein)', f_rain_rate: 'Niederschlag pro Stunde', f_rain_total: 'Regenmenge', f_rain_total_mode: 'Die Regenmenge ist',
    f_wind_speed: 'Windgeschwindigkeit', f_wind_gust: 'Böen', f_wind_direction: 'Windrichtung', f_wind_unit: 'Einheit für Wind',
    f_height: 'Feste Höhe in Pixel (leer = automatisch)', f_demo: 'Demo mit Beispielwetter', f_language: 'Sprache der Karte', auto: 'Automatisch',
    s_base: 'Grundwerte', s_rain: 'Regenmesser (optional)', s_wind: 'Wind und Windmesser', s_look: 'Darstellung',
    m_day: 'die Menge seit Mitternacht', m_counter: 'ein fortlaufender Zähler',
    h_weather: 'Liefert Temperatur, Feuchte, Luftdruck und Wind, wenn der Sensor fehlt, und den vorhergesagten Regen.',
    h_rain_rate: 'Leer lassen, wenn es nur eine Regenmenge gibt: Dann zählt der Zuwachs der letzten Stunde.',
  },
  en: {
    today: 'l/m² today', in24: 'l/m² in 24 h', rate: 'mm/h', hum: 'humidity', gust: 'gusts', approx: '~',
    ago24: '24 h ago', ago12: '12 h ago', now: 'now', noHist: 'No history available', loading: 'Loading history',
    setup: 'Please choose entities in the editor', next: 'Next view', rain: 'Rain', dry: 'dry',
    ring: 'Climate ring', window: 'Through the window', day: 'Day landscape',
    card: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'],
    f_view: 'Main view', f_tap_switch: 'Tap switches the view', f_return_after: 'Back to the main view after (seconds, 0 = never)',
    f_temperature: 'Outdoor temperature', f_humidity: 'Humidity', f_pressure: 'Air pressure', up: 'rising', flat: 'steady', down: 'falling', f_weather: 'Weather entity (stands in for missing sensors)',
    f_rain: 'Rain sensor (rain yes/no)', f_rain_rate: 'Precipitation per hour', f_rain_total: 'Rain amount', f_rain_total_mode: 'The rain amount is',
    f_wind_speed: 'Wind speed', f_wind_gust: 'Gusts', f_wind_direction: 'Wind direction', f_wind_unit: 'Unit for wind',
    f_height: 'Fixed height in pixels (empty = automatic)', f_demo: 'Demo with sample weather', f_language: 'Card language', auto: 'Automatic',
    s_base: 'Basic values', s_rain: 'Rain gauge (optional)', s_wind: 'Wind and wind gauge', s_look: 'Display',
    m_day: 'the amount since midnight', m_counter: 'a running counter',
    h_weather: 'Provides temperature, humidity, air pressure and wind when the sensor is missing, and the forecast rain.',
    h_rain_rate: 'Leave empty if there is only a rain amount: the increase of the last hour is used then.',
  },
  fr: {
    today: 'l/m² ce jour', in24: 'l/m² en 24 h', rate: 'mm/h', hum: 'humidité', gust: 'rafales', approx: 'env. ',
    ago24: 'il y a 24 h', ago12: 'il y a 12 h', now: 'maintenant', noHist: 'Aucun historique disponible', loading: 'Chargement de l’historique',
    setup: 'Choisissez les entités dans l’éditeur', next: 'Vue suivante', rain: 'Pluie', dry: 'sec',
    ring: 'Anneau climatique', window: 'À travers la vitre', day: 'Paysage du jour',
    card: ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'],
    f_view: 'Vue principale', f_tap_switch: 'Toucher change de vue', f_return_after: 'Retour à la vue principale après (secondes, 0 = jamais)',
    f_temperature: 'Température extérieure', f_humidity: 'Humidité', f_pressure: 'Pression atmosphérique', up: 'en hausse', flat: 'stable', down: 'en baisse', f_weather: 'Entité météo (remplace les capteurs manquants)',
    f_rain: 'Détecteur de pluie (oui/non)', f_rain_rate: 'Précipitations par heure', f_rain_total: 'Quantité de pluie', f_rain_total_mode: 'La quantité de pluie est',
    f_wind_speed: 'Vitesse du vent', f_wind_gust: 'Rafales', f_wind_direction: 'Direction du vent', f_wind_unit: 'Unité du vent',
    f_height: 'Hauteur fixe en pixels (vide = automatique)', f_demo: 'Démo avec météo d’exemple', f_language: 'Langue de la carte', auto: 'Automatique',
    s_base: 'Valeurs de base', s_rain: 'Pluviomètre (facultatif)', s_wind: 'Vent et anémomètre', s_look: 'Affichage',
    m_day: 'la quantité depuis minuit', m_counter: 'un compteur continu',
    h_weather: 'Fournit la température, l’humidité, la pression et le vent si le capteur manque, ainsi que la pluie prévue.',
    h_rain_rate: 'Laisser vide s’il n’y a qu’une quantité de pluie : l’augmentation de la dernière heure est alors utilisée.',
  },
  ja: {
    today: 'L/m² 今日', in24: 'L/m² 24時間', rate: 'mm/h', hum: '湿度', gust: '突風', approx: '約',
    ago24: '24時間前', ago12: '12時間前', now: '現在', noHist: '履歴がありません', loading: '履歴を読み込み中',
    setup: 'エディターでエンティティを選んでください', next: '次の表示', rain: '雨', dry: '雨なし',
    ring: '気候リング', window: '窓ごしの眺め', day: '一日の風景',
    card: ['北', '北東', '東', '南東', '南', '南西', '西', '北西'],
    f_view: 'メイン表示', f_tap_switch: 'タップで表示を切り替え', f_return_after: 'メイン表示に戻るまでの秒数(0 = 戻らない)',
    f_temperature: '外気温', f_humidity: '湿度', f_pressure: '気圧', up: '上昇', flat: '横ばい', down: '下降', f_weather: '天気エンティティ(センサーがない場合の代わり)',
    f_rain: '雨センサー(雨の有無)', f_rain_rate: '1時間あたりの降水量', f_rain_total: '雨量', f_rain_total_mode: '雨量の種類',
    f_wind_speed: '風速', f_wind_gust: '突風', f_wind_direction: '風向', f_wind_unit: '風速の単位',
    f_height: '固定の高さ(ピクセル、空欄 = 自動)', f_demo: 'サンプル天気のデモ', f_language: 'カードの言語', auto: '自動',
    s_base: '基本の値', s_rain: '雨量計(任意)', s_wind: '風と風速計', s_look: '表示',
    m_day: '午前0時からの雨量', m_counter: '累積カウンター',
    h_weather: 'センサーがない場合の気温、湿度、気圧、風と、予報の降水量に使います。',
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

const DEMO = [
  { t: 13.4, h: 78, r: 2.4, s: 6.2, w: 22, g: 41, d: 240, p: 1006, pt: -2.4 }, { t: 22.6, h: 45, r: 0, s: 0, w: 8, g: 15, d: 200, p: 1024, pt: 0.3 },
  { t: 19.3, h: 95, r: 28, s: 36, w: 35, g: 68, d: 225, p: 998, pt: -3.6 }, { t: 11.2, h: 70, r: 0.6, s: 3.1, w: 62, g: 98, d: 290, p: 989, pt: -6.2 },
  { t: 4.2, h: 99, r: 0, s: 0.2, w: 3, g: 5, d: 90, p: 1019, pt: 0.2 }, { t: -3.1, h: 88, r: 1.5, s: 5, w: 15, g: 28, d: 30, p: 1009, pt: 1.8 },
  { t: 36.2, h: 28, r: 0, s: 0, w: 10, g: 19, d: 160, p: 1016, pt: -0.4 },
];

/* ================================================================== *
 *  Szenen. Jede Karte bekommt ihren eigenen Satz mit eigenem Zustand.
 *  S: geglättete Werte, X: daraus abgeleitet, H: Verlauf, M: was bekannt ist.
 * ================================================================== */
function makeScenes(TX) {
const S = { t: 12, h: 60, r: 0, s: 0, w: 6, g: 8, d: 250 }, X = {}, M = { h: true, d: true }, H = { t: null, r: null, w: null, d: null, p: null };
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
  const sky=mixc(ramp(R([-10,'#8fb4e0'],[8,'#7fa9c9'],[20,'#6fb0e0'],[34,'#f2b56a']),S.t),[88,98,112],X.cloud*.8),land=ramp(R([-6,'#c3d2e0'],[1,'#6f7258'],[8,'#7a6a34'],[16,'#2f6b3a'],[36,'#a07a34']),S.t);
  l.fillStyle=lg(l,0,0,0,30,[0,css(mixc(sky,[20,40,80],.25))],[1,css(sky)]);l.fillRect(0,0,72,44);
  l.fillStyle=`rgba(255,226,150,${1-X.cloud})`;l.beginPath();circ(l,54,9,5);l.fill();
  l.fillStyle=css(mixc(land,sky,.45));l.beginPath();l.moveTo(0,44);for(let x=0;x<=72;x+=3)l.lineTo(x,27+Math.sin(x*.12)*3);l.lineTo(72,44);l.fill();
  l.fillStyle=css(mixc(land,[0,0,0],.18));for(let i=0;i<6;i++){const b=X.wx*.07*(1+.3*Math.sin(t*3+i));l.beginPath();l.ellipse(6+i*13+b,27+hash(i)*4,5.5,8+hash(i+3)*4,b*.05,0,TAU);l.fill()}
  l.fillStyle=css(mixc(land,[0,0,0],.38));l.fillRect(0,37,72,7);
  l2.imageSmoothingQuality='high';l2.drawImage(lo,0,0,34,21);c.imageSmoothingQuality='high';c.drawImage(lo2,0,0,w,h);
  if(++k%4===0){fc.globalCompositeOperation='source-over';fc.fillStyle='rgba(223,230,236,.03)';fc.fillRect(0,0,w,h)}
  const want=X.snow?0:X.wet*34;if(S.r>.03&&!X.snow&&sl.length<want&&Math.random()<dt*22)sl.push({x:Math.random()*w,y:-5,r:2+Math.random()*3.2,v:20,p:0});
  fc.globalCompositeOperation='destination-out';fc.lineCap='round';fc.fillStyle='#000';
  for(let i=sl.length;i--;){const d=sl[i];d.p-=dt;if(d.p<0){d.p=.15+Math.random()*.6;d.v=Math.random()<.3?4:40+Math.random()*190*(.5+X.wet)}
   const x0=d.x,y0=d.y;d.y+=d.v*dt;d.x+=X.wx*.35*dt*d.v/60;fc.lineWidth=d.r*.9;fc.beginPath();fc.moveTo(x0/2,y0/2);fc.lineTo(d.x/2,d.y/2);fc.stroke();if(d.y>h+8)sl.splice(i,1)}
  c.globalAlpha=cl(.05+X.mist*.72);c.drawImage(fog,0,0,w,h);c.globalAlpha=1;
  const bead=(x,y,r,s=1.15)=>{c.fillStyle='rgba(20,34,50,.36)';c.beginPath();c.ellipse(x,y,r,r*s,0,0,TAU);c.fill();c.fillStyle='rgba(235,244,252,.5)';c.beginPath();c.ellipse(x,y+r*.35,r*.72,r*s*.55,0,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.95)';c.beginPath();circ(c,x-r*.3,y-r*.4,Math.max(.5,r*.2));c.fill()};
  if(!X.snow){const n=be.length*cl(X.wet*1.3+(X.mist>.5?(X.mist-.5)*.8:0));for(let i=0;i<n;i++)bead(be[i].x*w,be[i].y*h,be[i].r);sl.forEach(d=>bead(d.x,d.y,d.r,1.5))}
  if(X.snow&&S.r>.03)f2.draw(c,0,0,w,h,dt,t);
  const ic=cl(-S.t/8);if(ic>0){c.strokeStyle=`rgba(255,255,255,${.35+ic*.5})`;c.lineWidth=1.1;c.beginPath();fr.forEach(o=>{const L=o.l*h*(.4+ic),[x,y,a]=[[o.p*w,0,Math.PI/2],[w,o.p*h,Math.PI],[o.p*w,h,-Math.PI/2],[0,o.p*h,0]][o.s],A=a+o.a;c.moveTo(x,y);c.lineTo(x+Math.cos(A)*L,y+Math.sin(A)*L);o.b.forEach((b,j)=>{const q=(j+1)/7,px=x+Math.cos(A)*L*q,py=y+Math.sin(A)*L*q;for(const s of[-1,1]){c.moveTo(px,py);c.lineTo(px+Math.cos(A+s*.9)*L*.3*(1-q)*(.5+b),py+Math.sin(A+s*.9)*L*.3*(1-q)*(.5+b))}})});c.stroke()}
  c.fillStyle=lg(c,0,h*.68,0,h,[0,'rgba(10,18,28,0)'],[1,'rgba(10,18,28,.62)']);c.fillRect(0,h*.68,w,h);
  const ly=h-3-X.amt*42;if(S.s>.1){c.fillStyle='rgba(120,180,225,.42)';c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=6)c.lineTo(x,ly+Math.sin(x*.05-t*2)*(.6+S.w*.03));c.lineTo(w,h);c.fill()}
 }}};
const f2=new Fall(140);

const tag=()=>{const st=Array.from({length:260},()=>({x:Math.random(),y:Math.random(),z:Math.random()}));
 return{draw(c,w,h,dt,t){
  const N=24,x0=16,x1=w-16,X_=i=>x0+(x1-x0)*i/N;
  const hr=H.t?H.t.slice():Array(25).fill(S.t);hr[N]=S.t;const ra=H.r||Array(N).fill(0);
  const lo=Math.min(...hr),hi=Math.max(...hr),Y=q=>mix(h*.68,h*.5,(q-lo)/Math.max(6,hi-lo)),yAt=x=>{const f=cl((x-x0)/(x1-x0))*N,i=Math.min(N-1,f|0);const u=f-i,e=u*u*(3-2*u);return Y(mix(hr[i],hr[i+1],e))};
  c.fillStyle=lg(c,0,0,w,0,[0,'#1c2b4a'],[.35,'#28508a'],[.7,'#2e6aa8'],[1,css(mixc(hex('#2e6aa8'),[70,82,98],X.cloud))]);c.fillRect(0,0,w,h);
  const mx=Math.max(4,...ra),top=h*.265,cw=(x1-x0)/N;
  ra.forEach((q,i)=>{if(q<.03)return;const H=q/mx*(h*.25)+3,x=X_(i);c.fillStyle='rgba(120,195,250,.5)';c.beginPath();c.roundRect(x+1.5,top,cw-3,H,[0,0,3,3]);c.fill()});
  c.strokeStyle='rgba(190,225,255,.8)';c.lineWidth=1.3;c.beginPath();st.forEach((o,n)=>{const i=Math.min(N-1,o.x*N|0),q=ra[i];if(q<.03||o.z>.15+Math.sqrt(q/mx))return;const x=X_(o.x*N),b=yAt(x);o.y+=dt*(.9+o.z);if(o.y>1)o.y=0;const y=mix(top+4,b,o.y);if(X.snow){circ(c,x,y,1.3)}else{c.moveTo(x,y);c.lineTo(x-X.ux*2,y-8)}});c.stroke();
  if(H.p){const a=Math.min(...H.p),z=Math.max(...H.p),m=(a+z)/2,g=Math.max(6,z-a),py=q=>h*.4-(q-m)/g*h*.13;c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=1.6;c.setLineDash([2,5]);c.lineCap='round';c.beginPath();H.p.forEach((q,i)=>i?c.lineTo(X_(i),py(q)):c.moveTo(X_(0),py(q)));c.stroke();c.setLineDash([])}
  const mh=8+X.mist*44;c.fillStyle=`rgba(230,240,248,${.12+X.mist*.4})`;c.beginPath();c.moveTo(0,yAt(0));for(let x=0;x<=w;x+=6)c.lineTo(x,yAt(x)-mh-Math.sin(x*.03+t*.6)*(2+X.mist*5));c.lineTo(w,h);c.lineTo(0,h);c.fill();
  c.fillStyle=lg(c,x0,0,x1,0,...hr.map((q,i)=>[i/N,css(ramp(TEMP,q))]));c.beginPath();c.moveTo(0,h);for(let x=0;x<=w+4;x+=4)c.lineTo(x,yAt(x));c.lineTo(w,h);c.fill();
  c.fillStyle=lg(c,0,h*.55,0,h,[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.42)']);c.fillRect(0,h*.55,w,h*.45);
  c.font='700 14px Roboto,sans-serif';c.textAlign='center';c.fillStyle='#fff';
  if(hi-lo>.5)for(const e of[lo,hi]){const i=hr.indexOf(e),x=cl(X_(i),x0+20,x1-22);c.fillText(Math.round(e*(M.f?1.8:1)+(M.f?32:0)).toString().replace('-','−')+'°',x,yAt(X_(i))+18)}
  c.beginPath();circ(c,x1,yAt(x1),4.5+Math.sin(t*3));c.fill();
  c.strokeStyle='#fff';c.lineWidth=1.8;c.lineCap='round';
  if(H.w)H.w.forEach((q,i)=>{if(q===null)return;const L=4+Math.sqrt(q)*1.3,x=mix(x0+14,x1-14,i/8),y=h-44,dd=H.d&&H.d[i];c.globalAlpha=i===8?1:.75;c.beginPath();
   if(dd===null||dd===undefined){c.moveTo(x,y+L);c.lineTo(x,y-L)}   // Richtung unbekannt: nur die Stärke
   else{const a=(dd+90)*Math.PI/180+Math.sin(t*3+i)*.03*cl(q/20),k=Math.cos(a)*L,s=Math.sin(a)*L;c.moveTo(x-k,y-s);c.lineTo(x+k,y+s);c.lineTo(x+k-Math.cos(a-.6)*6,y+s-Math.sin(a-.6)*6);c.moveTo(x+k,y+s);c.lineTo(x+k-Math.cos(a+.6)*6,y+s-Math.sin(a+.6)*6)}
   c.stroke()});c.globalAlpha=1;
  c.font='400 13px Roboto,sans-serif';c.textAlign='left';c.fillText(TX.ago24,x0,h-12);c.textAlign='center';c.fillText(TX.ago12,w/2,h-12);c.textAlign='right';c.fillText(TX.now,x1,h-12);
 }}};

const ring=()=>{const f=new Fall(110),ri=new Rings();return{draw(c,w,h,dt,t){
  c.fillStyle='#14181d';c.fillRect(0,0,w,h);const x=w/2,y=h/2,r=Math.min(h*.33,w*.23);
  c.save();c.beginPath();circ(c,x,y,r);c.clip();
  const sky=mixc(ramp(R([-10,'#7fa3dc'],[8,'#6fa2bd'],[20,'#4ea3e0'],[34,'#f09a48']),S.t),[84,94,108],X.cloud*.75);c.fillStyle=lg(c,0,y-r,0,y+r,[0,css(mixc(sky,[10,30,70],.3))],[1,css(mixc(sky,WHITE,.25))]);c.fillRect(x-r,y-r,2*r,2*r);
  c.globalAlpha=1-X.cloud*.9;c.fillStyle=sunCol();c.beginPath();circ(c,x+r*.45,y-r*.5,r*.17);c.fill();c.globalAlpha=1;
  c.save();c.translate(x-r,0);clouds(c,2*r,y-r*.72,t,Math.round(X.cloud*5),r*.15,css(mixc(WHITE,[130,140,152],X.wet),.95));c.restore();
  const land=mixc(ramp(R([0,'#7f8060'],[8,'#7c8a48'],[17,'#3f8a4a'],[36,'#b08a3c']),S.t),WHITE,X.snow&&S.r>.03?.8:0);
  [[.3,.35],[.52,0]].forEach(([o,m],i)=>{c.fillStyle=css(mixc(land,sky,m));c.beginPath();c.moveTo(x-r,y+r);for(let k=-r;k<=r;k+=5)c.lineTo(x+k,y+r*o+Math.sin(k/r*3+i*2)*r*.1);c.lineTo(x+r,y+r);c.fill()});
  if(X.mist>.02){c.fillStyle=lg(c,0,y-r*.2,0,y+r,[0,'rgba(236,241,245,0)'],[.5,`rgba(236,241,245,${X.mist*.65})`],[1,`rgba(236,241,245,${X.mist*.2})`]);c.fillRect(x-r,y-r*.2,2*r,1.2*r)}
  const ly=y+r-cl(X.amt)*r*.95;if(S.s>.1){c.fillStyle=X.snow?'rgba(244,248,252,.92)':'rgba(52,132,205,.8)';c.beginPath();c.moveTo(x-r,y+r);for(let k=-r;k<=r;k+=4)c.lineTo(x+k,ly+Math.sin(k*.07-t*2.4*(X.ux||1))*(1+S.w*.05));c.lineTo(x+r,y+r);c.fill()}
  ri.draw(c,dt,.3);f.draw(c,x-r,y-r,2*r,2*r,dt,t,{floor:()=>S.s>.1?ly:y+r,hit:(a,b)=>{if(!X.snow&&S.s>.1&&Math.random()<.5)ri.add(a,b,8)}});
  c.restore();
  for(let i=0;i<60;i++){const a=i/60*TAU-Math.PI/2,on=M.h&&i<S.h*.6;c.strokeStyle=on?'#62bdf5':'rgba(255,255,255,.16)';c.lineWidth=on?3.2:2;c.lineCap='round';c.beginPath();c.moveTo(x+Math.cos(a)*(r+7),y+Math.sin(a)*(r+7));c.lineTo(x+Math.cos(a)*(r+14),y+Math.sin(a)*(r+14));c.stroke()}
  c.font='500 13px Roboto,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#b9c2cc';TX.card.forEach((s,i)=>{if(r<66||M.d&&Math.abs(((S.d-i*90+540)%360)-180)<17)return;const a=i*Math.PI/2-Math.PI/2;c.fillText(s,x+Math.cos(a)*(r+25),y+Math.sin(a)*(r+25))});
  const a=(S.d-90)*Math.PI/180,wo=Math.sin(t*7)*.012*cl(S.w/40);c.save();c.translate(x,y);c.rotate(a+wo);if(M.d){c.fillStyle='#ffd45c';c.beginPath();c.moveTo(r+5,0);c.lineTo(r+27,-11);c.lineTo(r+22,0);c.lineTo(r+27,11);c.fill()}
  c.strokeStyle='#ffd45c';c.lineWidth=2;for(let i=0;i<7;i++){const u=(hash(i)+t*(.12+S.w*.012))%1,R0=mix(r*1.0,-r,u),o=(i-3)*r*.2;if(o*o+R0*R0>r*r*.95)continue;c.globalAlpha=Math.sin(u*Math.PI)*.75*cl(S.w/12);c.beginPath();c.moveTo(R0,o);c.lineTo(R0+8+S.w*.35,o);c.stroke()}c.restore();c.globalAlpha=1;
 }}};

const SC = { ring: ring(), window: fenster(), day: tag() };
let clock = 0;
return {
  S, M, H,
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

class OutdoorKlima extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._ser = {};
    this._hist = 'none';
    this._visible = true;
    this._T = { t: 12, h: 60, r: 0, s: 0, w: 6, g: 8, d: 250 };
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
          { name: 'weather', selector: ent('weather') },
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
      computeHelper: (s) => L[`h_${s.name}`],
    };
  }

  static getStubConfig(hass) {
    const w = Object.keys((hass && hass.states) || {}).find((e) => e.startsWith('weather.'));
    return w ? { view: 'ring', weather: w } : { view: 'ring', demo: true };
  }

  setConfig(config) {
    if (!config || typeof config !== 'object') throw new Error('Invalid configuration');
    if (config.view && !VIEWS.includes(config.view)) throw new Error(`view: ${VIEWS.join(' | ')}`);
    this._config = { view: 'ring', tap_switch: true, return_after: 60, wind_unit: 'km/h', rain_total_mode: 'day', ...config };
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
    if (langNew || conn || this._ids().some((id) => old.states[id] !== hass.states[id])) this._update();
    this._startFeeds();
  }

  /** Home Assistant nennt hier die Umgebung: 'grid' = Abschnitte, die Höhe kommt vom Raster. */
  set layout(v) { this._layout = v; this.classList.toggle('grid', v === 'grid'); }

  get layout() { return this._layout; }

  getCardSize() { return Math.ceil((this._config && this._config.height ? this._config.height : 300) / 50); }

  getGridOptions() {
    const h = this._config && this._config.height;
    return { columns: 6, rows: h ? Math.max(3, Math.round((h + 8) / 64)) : 5, min_columns: 4, max_columns: 12, min_rows: 3 };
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
      this._histTimer = setInterval(() => this._loadHistory(), HISTORY_MS);
      this._loadHistory();
    }
    const c = this._config;
    if (c.weather && !c.rain_rate && !c.rain_total && !this._fc && this._hass.connection) {
      const tok = {};
      this._fc = tok;
      this._hass.connection.subscribeMessage((ev) => { if (this._fc === tok) { this._forecast = ev.forecast || []; this._update(); } },
        { type: 'weather/subscribe_forecast', forecast_type: 'hourly', entity_id: c.weather })
        .then((un) => { if (this._fc === tok) tok.un = un; else un(); })
        .catch(() => { this._forecast = null; });   // Dienst ohne stündliche Vorhersage
    }
  }

  _stopFeeds() {
    clearInterval(this._histTimer);
    clearInterval(this._demoTimer);
    this._histTimer = 0;
    this._demoTimer = 0;
    this._req = null;
    if (this._fc && this._fc.un) { try { Promise.resolve(this._fc.un()).catch(() => {}); } catch (e) { /* Verbindung schon weg */ } }
    this._fc = null;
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
    if (!c.rain_rate) {
      if (c.rain_total) V.r = hist ? riseOf(total, now - HOUR, now) : null;
      else if (this._forecast && this._forecast.length) {
        const f = this._forecast.filter((x) => +new Date(x.datetime) <= now).pop() || this._forecast[0];
        const wst = this._hass.states[c.weather];
        V.r = toMm(num(f.precipitation), wst && wst.attributes.precipitation_unit);
        V.ca.r = true;
      }
    }
    V.anim = V.r || 0;
    if (wet === 'on') V.anim = Math.max(V.anim, 1);
    if (wet === 'off' && !c.rain_rate) V.anim = 0;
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
    const V = this._collect();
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
    const text = {
      t: V.t === null ? '–' : `${f(fahr ? V.t * 1.8 + 32 : V.t, 1)}°`,
      h: V.h === null ? '–' : `${f(V.h, 0)} %`,
      p: `${V.p === null ? '–' : Math.round(V.p)} hPa`,
      r: noRate && V.wet ? (V.wet === 'on' ? L.rain : L.dry) : ca('r') + f(V.r, 1),
      ru: noRate && V.wet ? '' : L.rate,
      s: ca('s') + f(V.s, 1),
      s24: ca('s') + f(V.s24, 1),
      w: wu(V.w),
      wu: c.wind_unit + (V.d === null ? '' : ` ${L.card[Math.round(V.d / 45) % 8]}`),
      g: V.g === null ? '' : `${L.gust} ${wu(V.g)}`,
    };
    this.shadowRoot.querySelectorAll('[data-v]').forEach((e) => { const x = text[e.dataset.v]; if (e.textContent !== x) e.textContent = x; });
    this.shadowRoot.querySelectorAll('.arr').forEach((e) => { e.hidden = V.d === null; e.style.transform = `rotate(${(V.d || 0) + 180}deg)`; });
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
    this._sc.M.f = fahr;
    this._sc.M.h = V.h !== null;
    this._sc.M.d = V.d !== null;
    Object.assign(this._sc.H, V.H);
    const none = !c.demo && !this._ids().length;
    const msg = none ? L.setup : this._view === 'day' && !V.H.t ? (this._hist === 'loading' ? L.loading : L.noHist) : '';
    this._el.msg.textContent = msg;
    this._el.msg.hidden = !msg;
    if (this._calm.matches) this._still();
  }

  _build() {
    if (!this._config) return;
    const L = I18N[langOf(this._hass, this._config.language)];
    this._sc = makeScenes({ card: [L.card[0], L.card[2], L.card[4], L.card[6]], ago24: L.ago24, ago12: L.ago12, now: L.now });
    const val = (role, inner, cls = '') => `<button type="button" class="v ${cls}" data-role="${role}">${inner}</button>`;
    const strip = (sum, unit) => `<div class="strip">${val('r', '<b data-v="r"></b><small data-v="ru"></small>')}${val('s', `<b data-v="${sum}"></b><small>${unit}</small>`)}${val('h', `<b data-v="h"></b><small>${L.hum}</small>`)}${val('w', `<b><span class="arr">${ARROW}</span><span data-v="w"></span></b><small data-v="wu"></small>`)}</div>`;
    const press = val('p', `<span data-v="p"></span><span class="tr3">${ARROW}</span>`, 'pr');
    const html = {
      ring: `${val('t', '<span data-v="t"></span>', 'mid')}${press}
        ${val('r', '<b data-v="r"></b><small data-v="ru"></small>', 'tl')}${val('s', `<b data-v="s"></b><small>${L.today}</small>`, 'tr')}
        ${val('h', `<b data-v="h"></b><small>${L.hum}</small>`, 'bl')}${val('w', '<b data-v="w"></b><small data-v="wu"></small><small data-v="g"></small>', 'br')}`,
      window: `${val('t', '<span data-v="t"></span>', 'pane')}${press}${strip('s', L.today)}`,
      day: `<div class="top"><div>${val('t', '<b data-v="t"></b>', 'dt')}${press}</div>${strip('s24', L.in24)}</div>`,
    };
    const fix = this._config.height ? `${Number(this._config.height)}px` : '';
    this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card><div class="stage"${fix ? ` style="height:${fix}"` : ''}>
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
      const s = this._src(b.dataset.role) || (b.dataset.role === 'r' ? (this._config.rain_total || this._config.rain || this._config.weather) && { id: this._config.rain_total || this._config.rain || this._config.weather } : b.dataset.role === 's' && this._config.rain_rate ? { id: this._config.rain_rate } : null);
      if (s && !this._config.demo) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: s.id }, bubbles: true, composed: true }));
    }));
    if (q('.tap')) q('.tap').addEventListener('click', () => this._next());
    this._show();
  }

  _show() {
    this._el.stage.dataset.view = this._view;
    this._el.dots.querySelectorAll('i').forEach((d, i) => d.classList.toggle('on', VIEWS[i] === this._view));
    this._w = 0;
  }

  _next() {
    this._view = VIEWS[(VIEWS.indexOf(this._view) + 1) % VIEWS.length];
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
    }
    return true;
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
:host(.grid) .stage{height:100%;min-height:120px}
canvas,.tap{position:absolute;inset:0;width:100%;height:100%;display:block}
button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;text-align:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
button:focus-visible{outline:2px solid #fff;outline-offset:-3px;border-radius:8px}
.view{position:absolute;inset:0;display:none;pointer-events:none;text-shadow:0 1px 3px rgba(0,0,0,.55)}
.view button{pointer-events:auto}
.stage[data-view=ring] .ring,.stage[data-view=window] .window,.stage[data-view=day] .day{display:block}
.v b{display:block;font-weight:700;white-space:nowrap}.v small{display:block;font-size:clamp(10px,min(4.3cqh,3.6cqw),14px);white-space:nowrap}
.ring .v{position:absolute}.ring .v b{font-size:clamp(16px,min(8cqh,6cqw),32px)}
.ring .mid{left:50%;top:50%;transform:translate(-50%,-50%);font-weight:700;font-size:min(14cqh,9.5cqw);white-space:nowrap}
.ring .tl{left:16px;top:12px}.ring .tr{right:16px;top:12px;text-align:right}
.ring .bl{left:16px;bottom:12px;color:#8fd0f8}.ring .br{right:16px;bottom:12px;text-align:right;color:#ffd45c}
.window .pane{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);font-weight:300;font-size:min(30cqh,21cqw);line-height:1;letter-spacing:-.02em;white-space:nowrap}
.strip{display:flex;justify-content:space-between;gap:8px;flex:1}.strip b{font-size:clamp(15px,min(6.4cqh,4.6cqw),24px)}
.window .strip{position:absolute;left:18px;right:18px;bottom:max(12px,5cqh)}
.day .top{position:absolute;left:16px;right:16px;top:10px;display:flex;align-items:flex-start;gap:min(20px,3.5cqw)}
.day .dt b{font-size:clamp(22px,min(11.5cqh,7.6cqw),44px)}
.arr{display:inline-block;margin-right:4px;vertical-align:-.1em;transition:transform .5s}.arr[hidden]{display:none}
.arr svg{display:block;width:.8em;height:.8em;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.pr{white-space:nowrap;font-size:clamp(11px,min(4.8cqh,3.8cqw),19px)}.pr[hidden]{display:none!important}
.tr3{display:inline-block;margin-left:4px;vertical-align:-.08em}.tr3[hidden]{display:none}.tr3 svg{display:block;width:.85em;height:.85em;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.ring .pr{left:50%;top:calc(50% + min(8cqh,5.4cqw));transform:translateX(-50%);background:rgba(10,14,20,.38);padding:1px 8px;border-radius:12px}
.window .pr{position:absolute;left:50%;top:calc(40% + min(15cqh,10.5cqw));transform:translateX(-50%);font-size:clamp(12px,min(6cqh,4.6cqw),24px)}
.day .top>div:first-child .v{display:block}.day .pr{margin-top:2px;font-size:clamp(10px,min(4.3cqh,3.6cqw),14px)}
.msg{position:absolute;left:50%;top:62%;transform:translateX(-50%);background:rgba(10,14,20,.78);padding:6px 12px;border-radius:8px;font-size:14px;pointer-events:none;white-space:nowrap}
.msg[hidden]{display:none}
.dots{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);display:flex;gap:7px;padding:6px 9px;border-radius:12px;background:rgba(10,14,20,.7);opacity:0;transition:opacity .3s;pointer-events:none}
.dots.see{opacity:1}.dots i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.4)}.dots i.on{background:#fff}
@container (max-height:210px){.ring .v small[data-v=g]{display:none}}
@media (prefers-reduced-motion:reduce){.arr,.dots{transition:none}}
`;

if (!customElements.get(TAG)) customElements.define(TAG, OutdoorKlima);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === TAG)) {
  window.customCards.push({ type: TAG, name: 'Outdoor Klima by Lutarym', preview: true,
    description: 'Outdoor temperature, humidity, rain and wind as an animated scene: climate ring, through the window or day landscape.' });
}
console.info(`%c Outdoor Klima by Lutarym %c v${VERSION} `, 'background:#62bdf5;color:#0B1017;font-weight:700', 'background:#131A24;color:#E8EDF4');
})();
