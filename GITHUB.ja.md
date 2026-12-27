# GitHub での公開

[English](GITHUB.md) · [Deutsch](GITHUB.de.md) · [Français](GITHUB.fr.md) · **日本語**

ZIP ファイルから、HACS でインストールできるリリース付きリポジトリを公開するまでの手順です。

## 1. リポジトリの作成

https://github.com/new で次のように入力します。

| 項目 | 値 |
|---|---|
| Repository name | `Outdoor-Klima-by-Lutarym` |
| Description | Animated Lovelace card for outdoor temperature, humidity, air pressure, rain and wind |
| 公開範囲 | Public |
| Add a README file | チェックしない |
| Add .gitignore | チェックしない |
| Choose a license | チェックしない |

README、ライセンス、.gitignore はすでに含まれているため、3つともチェックしません。

## 2. アップロード

展開したフォルダー(`README.md` がある場所)で実行します。

```bash
git init
git branch -M main
git add .
git commit -m "v1.2.0"
git remote add origin https://github.com/Lutarym/Outdoor-Klima-by-Lutarym.git
git push -u origin main
```

Git が認証情報を求めた場合、パスワードは GitHub のパスワードではなく個人アクセストークンです(Settings、Developer settings、Personal access tokens、スコープ `repo`)。

## 3. トピック

リポジトリのページで **About** の横の歯車を開き、**Topics** に入力します。

```
home-assistant  lovelace  lovelace-card  hacs  weather  rain-gauge  wind
```

## 4. リリース

HACS はリリースでバージョンを認識します。タグだけでは不十分です。

```bash
git tag v1.2.0
git push origin v1.2.0
```

その後 GitHub の **Releases**、**Draft a new release** でタグ `v1.2.0` を選び、タイトルを `v1.2.0` とし、説明は `CHANGELOG.md` から転記します。

## 5. HACS への追加

1. HACS を開き、三点メニューからカスタムリポジトリを選択
2. リポジトリ:`https://github.com/Lutarym/Outdoor-Klima-by-Lutarym`、カテゴリ:**Dashboard**
3. カードを検索してダウンロード
4. キャッシュを使わずにブラウザーを再読み込み

## 6. 以降の更新

`dist/outdoor-klima-by-lutarym.js`(ヘッダーと `VERSION`)、すべての README、`CHANGELOG.md` のバージョンを上げてから実行します。

```bash
git add .
git commit -m "vX.Y.Z"
git push
git tag vX.Y.Z
git push origin vX.Y.Z
```

その後、手順4と同じようにタグの新しいリリースを作成します。
