# Weather Card by Lutarym

Version 2.0.0

[English](README.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · **日本語**

![カードのスクリーンショット](https://raw.githubusercontent.com/Lutarym/Weather-Card-by-Lutarym/main/docs/screenshot-ja.png)

![さまざまな天気での新しい表示](https://raw.githubusercontent.com/Lutarym/Weather-Card-by-Lutarym/main/docs/views-ja.png)

![1年間の外気温の履歴](https://raw.githubusercontent.com/Lutarym/Weather-Card-by-Lutarym/main/docs/history-ja.png)

![複数年の月ごとの雨量の比較](https://raw.githubusercontent.com/Lutarym/Weather-Card-by-Lutarym/main/docs/years-ja.png)

外気温、湿度、気圧、雨、風をアニメーションで表示する Home Assistant 用の Lovelace カードです。

表示は測定値に合わせて動きます。雨が強くなり、水位が上がり、木や雨粒が風で傾きます。

## 機能

- 1枚のカードに15の表示。タップまたはスワイプで切り替わり、60秒後にメイン表示へ戻ります。切り替える表示は選べます
- 気候リング(`ring`、メイン表示):丸い風景、湿度を示す青いリング、風向を示す黄色い矢印、雨量を示す水位
- 予報(`forecast`):今後24時間の気温、体感温度(破線)、雨、風。値をタップすると1時間ごとの予報を表示します
- 窓ごしの眺め(`window`):雨粒が窓を流れ、湿度約62 %から曇り、氷点下では霜の模様が現れます
- 一日の風景(`day`):過去24時間。気温は丘、1時間ごとの雨は棒、気圧は点線、風は矢印で表示します
- リアルな空(`sky`):雲、光、雨、雪をリアルタイムで計算します
- 色の流れ(`flow`):気温で色、風で速さが変わり、雨は型板ガラスのように見えます
- 風の流れ(`stream`):光の線が風の向きと強さを示し、色は気温を表します
- タイル(`tiles`):値ごとのアニメーションタイル。昼は明るく、夜は暗くなります
- 大きな数字(`digit`):雨は気温の数字ではね返り、雪は積もり、雨量に応じて水がたまります
- ミニチュアの島(`isle`):回転する小さな3Dの世界。湖の水位は雨量で上がります
- 天気図(`map`):印刷された天気図のような細い線。低気圧では間隔が狭くなります。高と低は気圧(1013 hPa が境界)に従います。線は装飾で、実測の等圧線ではありません
- 太陽の軌道(`sunpath`):太陽が時刻とともに動き、下に今後12時間の気温と雨を表示します。予報がない場合は過去12時間です
- 気まぐれ雲(`cloud`):天気に合わせて笑い、泣き、震え、サングラスをかけます
- ピクセルゲーム(`pixel`):うさぎが風の速さに合わせて走り、夜は眠ります
- しずくの仲間(`gang`):その日の雨が多いほど、しずくが増えます。氷点下では雪玉になります
- 気圧と3時間の変化傾向。1 hPa 以上変化すると矢印が上または下を向きます
- 雨量は L/m²、降水量は mm/h(雨1 mm は1平方メートルあたり1リットル)
- 風は風速、風向、突風、ビューフォート風力階級で表示します
- 雨量計と風速計は任意です。センサーがない場合は天気エンティティで代用できます
- 値をタップすると履歴が開きます:24時間、3日、7日、1か月、3か月、6か月、1年
- 年ごとの比較:最大8年分を月ごとに並べて表示します(平均または雨量の合計)。年ごとに表示を切り替えられ、表でも確認できます
- 昼、薄明、夜は Home Assistant に設定した場所の実際の太陽の位置に従います。冬の太陽は夏より低くなります
- 風景は月に合わせて変わります:冬は葉のない木、春は新緑、秋は紅葉
- ビジュアルエディター、デモモード、英語、ドイツ語、フランス語、日本語
- 外部ライブラリもインターネット接続も不要です。画面外ではアニメーションが一時停止し、システム設定「視差効果を減らす」では静止します

## 動作要件

- Home Assistant 2024.11.0 以降
- 気温、湿度、雨、風のセンサー、または天気エンティティ
- 一日の風景には、センサーがレコーダーに記録されている必要があります

## インストール

### HACS

1. HACS を開き、三点メニューからカスタムリポジトリを選択
2. リポジトリ:`https://github.com/Lutarym/Weather-Card-by-Lutarym`、カテゴリ:**Dashboard**
3. カードを検索してダウンロード
4. キャッシュを使わずにブラウザーを再読み込み

### 手動

1. フォルダー `dist` の `weather-card-by-lutarym.js` を用意
2. `<config>/www/` にコピー
3. 設定、ダッシュボード、三点メニュー、リソース、リソースを追加
4. URL `/local/weather-card-by-lutarym.js`、タイプ **JavaScript モジュール**

## 設定

ビジュアルエディターを使うのが最も簡単です。

### YAML の例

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

### 天気エンティティのみの場合

```yaml
type: custom:weather-card-by-lutarym
weather: weather.home
```

### オプション

| オプション | 既定値 | 説明 |
|---|---|---|
| `view` | `ring` | メイン表示:`ring`, `forecast`, `window`, `day`, `sky`, `flow`, `stream`, `tiles`, `digit`, `isle`, `map`, `sunpath`, `cloud`, `pixel`, `gang` |
| `views` |  | タップで切り替える表示のリスト(例:`[sky, tiles]`)。メイン表示は常に含まれます。空欄 = すべて |
| `temperature` |  | 外気温 |
| `humidity` |  | 湿度 |
| `pressure` |  | 気圧(hPa で表示)。センサーの値をそのまま表示し、海面気圧への換算は行いません |
| `weather` |  | 天気エンティティ。予報に使います。気温、湿度、気圧、風のセンサーがない場合に代わりに使います |
| `rain` |  | 雨の有無だけを知らせる雨センサー(`binary_sensor`) |
| `rain_total` |  | 雨量(mm または L/m²) |
| `rain_total_mode` | `day` | `day`:午前0時からの雨量。`counter`:累積カウンター。今日の雨量はカードが計算します |
| `rain_rate` |  | 1時間あたりの降水量 |
| `wind_speed` |  | 風速 |
| `wind_gust` |  | 突風 |
| `wind_direction` |  | 風向。度数または方位(例:`SW`) |
| `wind_unit` | `km/h` | 表示単位:`km/h`、`m/s`、`kn`、`mph` |
| `language` | `auto` | `auto`、`en`、`de`、`fr`、`ja` |
| `show_forecast` | `true` | 気候リングの下に予報を表示します。カードの高さが260ピクセル以上必要です |
| `tap_switch` | `true` | タップで表示を切り替え |
| `return_after` | `60` | メイン表示に戻るまでの秒数、0 = 戻らない |
| `height` | 自動 | 固定の高さ(ピクセル) |
| `demo` | `false` | センサーなしで切り替わるサンプル天気 |

### 雨の値の求め方

- **1時間あたり:** `rain_rate`。ない場合は直近1時間の `rain_total` の増加分。どちらもない場合は `weather` の1時間ごとの予報で、「約」を付けて表示します
- **今日:** `rain_total`。ない場合は午前0時からの `rain_rate` から計算し、「約」を付けて表示します。どちらもない場合は「–」です
- **一日の風景:** 午前0時からの雨量ではなく、過去24時間の合計を表示します
- **アニメーション:** `rain_total` だけの場合、画面の雨は直近30分に合わせるため、1時間の値より早く止みます
- **予報:** `weather` のエンティティの1時間ごとの値です。空欄の場合、1時間ごとの予報がある最初の天気エンティティを使います。1日ごとの値しかない場合はそれを表示します。体感温度が提供されない場合は、気温、湿度、風から計算します(オーストラリア気象局と同じ Steadman の式)
- **履歴:** 24時間までは recorder、それより長い期間は長期統計を使います。長期統計は `state_class` のあるセンサーだけにあり、Home Assistant が記録を始めた日からのデータです。その他のセンサーと天気エンティティは recorder に残っている分だけ表示します(初期設定は10日)
- **Netatmo:** `rain_total` には今日の降水量(Precipitation today)を選び、`rain_rate` は空欄にします。「Precipitation」は直近の測定間隔の量だけで、1時間あたりの値ではありません。直近1時間のセンサー(Precipitation last hour)は `rain_rate` に使えますが、Home Assistant では初期状態で無効です

## ライセンス

GNU General Public License v3.0。[LICENSE](LICENSE) を参照してください。
