---
version: alpha
name: おもちゃばこ
description: >-
  子供向けサイトのためのデザインシステム。おもちゃ箱をひっくり返した楽しさを、
  意図のある「散りばめ」で表現する。まるい・ぷっくり・はっきりした色だが目に痛くない。
  読者は子供本人と保護者。本文は保護者が安心して読める読みやすさを保つ。

colors:
  # 基本面と文字
  cream: "#FFFAF1"        # ページ背景
  paper: "#FFFFFF"        # カード面・ステッカーのフチ
  ink: "#3E3A34"          # 本文・線画の線
  ink-sub: "#7A7267"      # 補助文字（注記・メタ情報）
  # おもちゃの積み木パレット
  aka: "#FF6B6B"          # 主アクセント
  aka-deep: "#E5484D"     # 主要ボタン地（白文字用）・aka要素の影
  ao: "#4D96FF"
  ao-deep: "#2F7FE0"      # ao要素の影・白文字用の地・フォーカスリング
  kiiro: "#FFC93D"        # 面のアクセント専用。白文字を載せない
  midori: "#6BCB77"
  midori-deep: "#3FA34D"  # midori要素の影・白文字用の地
  murasaki: "#9B5DE5"     # 使用は最小限（小さなアクセントのみ）
  # 派生色（新しい色ではない。各色を paper に18%で混ぜた淡い面。セクション背景・イラストエリアと、部品仕様で指定された箇所に使う。§2.1）
  aka-soft: "#FFE4E4"
  ao-soft: "#DFECFF"
  kiiro-soft: "#FFF5DC"
  midori-soft: "#E4F6E7"
  murasaki-soft: "#EDE2FA"
  # 影・線用の透過色
  ink-12: "rgba(62, 58, 52, 0.12)"   # ぷっくり影（deep色を持たない要素）
  ink-20: "rgba(62, 58, 52, 0.20)"   # 入力欄・表の枠線

typography:
  font-family-ja: "'Zen Maru Gothic', sans-serif"
  font-family-latin: "'Fredoka', 'Zen Maru Gothic', sans-serif"
  # 欧文・数字を Fredoka、和文を Zen Maru Gothic で描くための合成スタック
  font-stack: "'Fredoka', 'Zen Maru Gothic', sans-serif"
  display:
    fontFamily: "'Fredoka', 'Zen Maru Gothic', sans-serif"
    fontSize: 52px
    fontSizeMobile: 34px
    fontWeight: 900
    lineHeight: 1.3
    letterSpacing: 0.06em
  h1:
    fontFamily: "'Fredoka', 'Zen Maru Gothic', sans-serif"
    fontSize: 40px
    fontSizeMobile: 30px
    fontWeight: 900
    lineHeight: 1.35
    letterSpacing: 0.05em
  h2:
    fontFamily: "'Fredoka', 'Zen Maru Gothic', sans-serif"
    fontSize: 32px
    fontSizeMobile: 26px
    fontWeight: 900
    lineHeight: 1.4
    letterSpacing: 0.05em
  h3:
    fontFamily: "'Fredoka', 'Zen Maru Gothic', sans-serif"
    fontSize: 22px
    fontSizeMobile: 20px
    fontWeight: 900
    lineHeight: 1.5
    letterSpacing: 0.04em
  body:
    fontFamily: "'Fredoka', 'Zen Maru Gothic', sans-serif"
    fontSize: 17px
    fontSizeMobile: 16px
    fontWeight: 500
    lineHeight: 1.8
    letterSpacing: 0.02em
  body-small:
    fontFamily: "'Fredoka', 'Zen Maru Gothic', sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.8
    letterSpacing: 0.02em
  caption:
    fontFamily: "'Fredoka', 'Zen Maru Gothic', sans-serif"
    fontSize: 13px
    fontWeight: 700
    lineHeight: 1.6
    letterSpacing: 0.03em
  button:
    fontFamily: "'Fredoka', 'Zen Maru Gothic', sans-serif"
    fontSize: 18px
    fontWeight: 900
    lineHeight: 1
    letterSpacing: 0.06em
  label:
    fontFamily: "'Fredoka', 'Zen Maru Gothic', sans-serif"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: 0.03em
  number:
    fontFamily: "'Fredoka', sans-serif"
    fontWeight: 600
    fontVariantNumeric: tabular-nums
  min-font-size: 12px     # 子供向けコンテンツでこれ未満は禁止
  fonts-cdn: "https://fonts.googleapis.com/css2?family=Fredoka:wght@400..700&family=Zen+Maru+Gothic:wght@400;500;700;900&display=swap"

rounded:
  xs: 8px          # 小バッジ・色ドット周りの最小値（これ未満の角は作らない）
  sm: 12px         # タグ・小さなチップ
  input: 16px      # 入力欄
  image: 20px      # 画像・イラストエリア
  card: 24px       # カード・表の外枠・吹き出し・アコーディオン
  lg: 32px         # 大きなパネル・フォーム全体の枠
  pill: 999px      # ボタン・ピル型ステッカー・バッジ

shadows:
  # 署名「ぷっくり影」：ぼかしなしのオフセットソリッド影。blur は常に 0
  puffy: "0 4px 0 var(--shadow-color)"          # 既定。--shadow-color は要素のdeep色、なければ ink-12
  puffy-hover: "0 6px 0 var(--shadow-color)"    # ホバー：translateY(-2px) と組み合わせて浮く
  puffy-active: "0 1px 0 var(--shadow-color)"   # アクティブ：translateY(3px) と組み合わせて沈む
  puffy-ink: "0 4px 0 rgba(62, 58, 52, 0.12)"
  puffy-aka: "0 4px 0 #E5484D"
  puffy-ao: "0 4px 0 #2F7FE0"
  puffy-midori: "0 4px 0 #3FA34D"
  sticker: "0 3px 0 rgba(62, 58, 52, 0.12)"     # ステッカー（白フチの外側に付ける）

borders:
  line: 3px              # 線画・カード枠の基本線幅（細線は使わない）
  line-bold: 4px         # ステッカーの白フチ・強調枠
  input: 3px             # 入力欄の枠
  focus: "3px solid #2F7FE0"   # フォーカスリング（outline-offset 3px）

spacing:
  "0": 0px
  "1": 4px
  "2": 8px
  "3": 12px
  "4": 16px
  "5": 24px
  "6": 32px
  "7": 48px
  "8": 64px
  "9": 96px
  section-y: 96px          # セクション上下余白（PC）
  section-y-mobile: 64px   # セクション上下余白（スマホ）
  gutter: 24px             # カード間・グリッド間
  gutter-mobile: 16px
  card-padding: 24px
  content-max: 1080px      # コンテンツ最大幅
  text-max: 680px          # 本文段落の最大幅（約40字）
  page-padding: 20px       # スマホ時の左右余白

sizes:
  tap-min: 48px            # タップ領域の最小値（子供の指を想定）
  button-height: 56px
  button-height-small: 44px
  input-height: 56px
  icon-heading: 40px       # 見出し左のおもちゃアイコン
  icon-label: 24px         # フォームラベルのアイコン
  weekday-dot: 12px
  motif-min: 32px          # 装飾モチーフの最小サイズ
  motif-max: 140px         # 装飾モチーフの最大サイズ（PC）
  motif-max-mobile: 80px

motion:
  float-duration: 3.5s           # 3〜4秒の範囲で個体ごとにずらす（3s / 3.5s / 4s）
  float-distance: 8px            # 上下の揺れ幅
  float-easing: ease-in-out
  press-duration: 120ms
  hover-duration: 160ms
  accordion-duration: 240ms
  star-rotate: 144deg            # FAQの星が開くときに回る角度
  reduced-motion: stop-all       # prefers-reduced-motion: reduce で全アニメーション停止

decoration:
  motif-max-per-viewport: 5
  motif-tilt-max: 6deg           # モチーフの傾きは ±6度以内
  sticker-tilt-max: 3deg         # ステッカーの傾きは ±3度以内
  accent-max-per-section: 3
  hero-color-per-section: 1

breakpoints:
  sm: 640px
  md: 960px
  lg: 1200px

components:
  button-primary:
    backgroundColor: "{colors.aka-deep}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: 56px
    padding: "0 32px"
    shadow: "0 4px 0 rgba(62, 58, 52, 0.12)"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: 56px
    padding: "0 32px"
    border: "3px solid {colors.ink}"
    shadow: "0 4px 0 {colors.ink}"
  button-ao:
    backgroundColor: "{colors.ao-deep}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    shadow: "0 4px 0 rgba(62, 58, 52, 0.12)"
  button-midori:
    backgroundColor: "{colors.midori-deep}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    shadow: "0 4px 0 rgba(62, 58, 52, 0.12)"
  button-kiiro:
    backgroundColor: "{colors.kiiro}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    shadow: "0 4px 0 rgba(62, 58, 52, 0.12)"
  heading:
    textColor: "{colors.ink}"
    iconSize: 40px
    underline: "crayon dotted or wavy, 6px stroke, section hero color"
  toy-card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.card}"
    padding: 24px
    border: "3px solid {colors.ink}"
    shadow: "0 4px 0 {colors.ink}"
    illustrationRounded: "{rounded.image}"
  age-badge:
    backgroundColor: "{colors.ao-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  price-sticker:
    backgroundColor: "{colors.kiiro}"
    textColor: "{colors.ink}"
    border: "4px solid {colors.paper}"
    shadow: "0 3px 0 rgba(62, 58, 52, 0.12)"
    shape: star
    rotate: "-3deg to 3deg"
  schedule-table:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.card}"
    border: "3px solid {colors.ink}"
    rowBorder: "2px dashed rgba(62, 58, 52, 0.20)"
    dotSize: 12px
  voice-card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.card}"
    padding: 24px
    border: "3px solid {colors.ink}"
    shadow: "0 4px 0 rgba(62, 58, 52, 0.12)"
    tail: "rounded SVG tail, bottom-left"
  faq-item:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.card}"
    padding: "20px 24px"
    border: "3px solid {colors.ink}"
    shadow: "0 4px 0 rgba(62, 58, 52, 0.12)"
    indicator: "star, rotates 144deg on open"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    height: 56px
    padding: "0 20px"
    fontSize: 17px
    border: "3px solid rgba(62, 58, 52, 0.20)"
    borderFocus: "3px solid {colors.ao-deep}"
  section-divider:
    shape: "SVG wave"
    height: "48px (mobile 32px)"
    color: "next section's hero color (its -soft surface or cream)"
  footer:
    backgroundColor: "{colors.midori-soft}"   # 例示であり既定ではない。実際は §7.10 の規則（最後のセクションの主役色と違う *-soft）で選ぶ
    textColor: "{colors.ink}"
    motifs: "3 to 5 scattered toys"
---

# おもちゃばこ デザインシステム（DESIGN.md）

> **このファイルを読んだAIへの指示（最優先）**
>
> 1. このファイルのYAMLフロントマターにあるトークン（色・書体・角丸・影・余白・サイズ・動き）を**そのままの値で**使うこと。近い色・近い角丸・それっぽい影で代用しない。ここにない色を足さない。
> 2. 本文の規則（なぜ・いつ使う・いつ使わない）に従ってトークンを選ぶこと。
> 3. **UIの作業を終える前に、必ず末尾の「NG集（禁止事項）」を1項目ずつ照合すること。** 1つでも該当したら直してから完了とする。
> 4. 迷ったら「おもちゃ箱の楽しさ」と「保護者が安心して読める本文」の両方を満たす側を選ぶこと。

---

## 1. 世界観：「おもちゃばこ」

おもちゃ箱をひっくり返したときの、わっと広がる楽しさ。それがこのシステムの出発点です。

- **散らかすのではなく、散りばめる。** おもちゃは意図のある位置に、リズムをつけて置きます。数・大きさ・傾き・間隔に規則があり、「たまたま落ちていた」ではなく「そこに置いた」と見えることが大切です。
- **読者は子供本人＋保護者。** 見出し・色・装飾で子供のわくわくを出し、本文は保護者が読んで安心できる落ち着いた読みやすさを守ります。装飾は本文の上に絶対に重ねません。
- **キーワード：** まるい／ぷっくり／はっきりした色だが目に痛くない／ステッカー／積み木／クレヨンの線。

この世界観での「失敗」は、散らかって読めないことと、**大人っぽく洗練されすぎること**の2つです。細い線・直角・余白だけのミニマルは、ここでは崩れとして扱います。

---

## 2. 色（おもちゃの積み木パレット）

### 2.1 一覧

| トークン | 値 | 役割 |
|---|---|---|
| cream | `#FFFAF1` | ページ背景 |
| paper | `#FFFFFF` | カード面・ステッカーの白フチ |
| ink | `#3E3A34` | 本文・線画の線・secondaryボタンの枠 |
| ink-sub | `#7A7267` | 補助文字（注記・日付・メタ情報） |
| aka | `#FF6B6B` | 主アクセント |
| aka-deep | `#E5484D` | 主要ボタンの地（白文字）・aka要素の影 |
| ao | `#4D96FF` | アクセント |
| ao-deep | `#2F7FE0` | ao要素の影・白文字の地・フォーカスリング |
| kiiro | `#FFC93D` | **面のアクセント専用**（白文字を載せない） |
| midori | `#6BCB77` | アクセント |
| midori-deep | `#3FA34D` | midori要素の影・白文字の地 |
| murasaki | `#9B5DE5` | **使用は最小限** |

派生色 `*-soft`（各色を paper に18%で混ぜた淡い面）は、セクション背景とイラストエリアに加え、各部品の仕様で指定された箇所（年齢バッジ、タグ、声カードのアバター円、必須バッジ「ひっす」、モチーフの一部など）に使います。部品の仕様に指定のない箇所には使いません。新しい色ではなく、上の色の薄め版です。

### 2.2 なぜこの色か
- 積み木やクレヨンの「はっきりした色」を基準にしつつ、どの色も純色から少し白に寄せ、彩度のピークを抑えています。**はっきりしているが目に痛くない**ための調整です。
- 背景を真っ白ではなく cream にしているのは、白い paper のカードが「台紙の上に置いたおもちゃ」のように浮いて見えるためです。
- 文字色を純黒ではなく ink（温かい焦げ茶）にしているのは、子供向けの柔らかさを保ちながら十分なコントラストを確保するためです。
- deep色は「白文字を載せる地」と「ぷっくり影の色」の2役です。明るい色の上に白文字を置くと読めないため、白文字は必ずdeep色の上に置きます。

### 2.3 いつ使う
- **セクションごとに主役の色を1つ決める。** 例：ヒーロー＝aka、おすすめ＝ao、あそび場＝midori、おしらせ＝kiiro（スケジュール表の主役色は §7.5 の曜日ドットの色から選びます）。主役色はそのセクションの見出し下線・見出しアイコン・背景（`*-soft`）・区切り波線に使います。
- **アクセント色は1セクションに最大3色まで。** 主役色を含めて3色です（cream・paper・ink・ink-sub は数えない）。
- 隣り合うセクションは主役色を変え、ページ全体で色が巡るリズムを作ります。
- 白文字は aka-deep / ao-deep / midori-deep の上だけ。白文字は18px以上・太字（700以上）で使います。
- aka・ao・midori・kiiro・`*-soft` の上の文字は ink にします。
- 補助的な情報（「税込」「※」など）は ink-sub。ただし子供に読ませたい文字には使いません。

### 2.4 いつ使わない
- **kiiro の上に白文字を置かない。** kiiro は面（バッジ、ステッカー、背景、積み木の面）専用です。kiiro の上の文字は必ず ink。
- **murasaki は最小限。** 星の1つ、積み木の1面、小さなアイコンなど、ページ全体で数か所に留めます。セクションの主役色にしない。ボタンの地にしない。
- 本文段落を色付きの文字にしない（本文は常に ink）。
- aka（明るい方）の上に白文字を置かない。ボタン地は必ず aka-deep。
- 黒・濃紺・濃灰などの暗い色を背景に使わない（フッターも暗くしない）。
- ここにない色（ピンク、オレンジ、水色など）を足さない。必要なら既存色の `*-soft` を使う。

---

## 3. 書体（タイポグラフィ）

### 3.1 一覧
- **和文：Zen Maru Gothic**。見出しはウェイト900、本文は500、強調・ラベルは700。
- **欧文・数字：Fredoka**（丸みのあるディスプレイ書体）。価格・年齢・時刻・積み木の英字に効きます。
- 指定は常に `font-family: 'Fredoka', 'Zen Maru Gothic', sans-serif;`。Fredoka は和文グリフを持たないため、英数字だけが Fredoka、和文は Zen Maru Gothic で描かれます。
- 読み込み：`https://fonts.googleapis.com/css2?family=Fredoka:wght@400..700&family=Zen+Maru+Gothic:wght@400;500;700;900&display=swap`

| 役割 | PC | スマホ | ウェイト | 行間 | 文字間 |
|---|---|---|---|---|---|
| display（ヒーロー） | 52px | 34px | 900 | 1.3 | 0.06em |
| h1 | 40px | 30px | 900 | 1.35 | 0.05em |
| h2（セクション見出し） | 32px | 26px | 900 | 1.4 | 0.05em |
| h3（カード見出し） | 22px | 20px | 900 | 1.5 | 0.04em |
| body（本文） | 17px | 16px | 500 | 1.8 | 0.02em |
| body-small | 14px | 14px | 500 | 1.8 | 0.02em |
| caption（バッジ等） | 13px | 13px | 700 | 1.6 | 0.03em |
| button | 18px | 18px | 900 | 1 | 0.06em |
| label（フォーム） | 16px | 16px | 700 | 1.5 | 0.03em |

### 3.2 なぜ
- 丸ゴシックの太字は「まるい・ぷっくり」をそのまま文字にしたもので、見出しだけで世界観が伝わります。
- 本文16〜17px・行間1.8は、保護者が長めの説明を読んでも疲れない設定です。子供が読む短い文にも大きさが効きます。
- 見出しの文字間を少し開けるのは、極太の丸ゴシックが詰まって「団子」に見えるのを防ぎ、積み木を並べたような一文字ずつの楽しさを出すためです。

### 3.3 いつ使う
- 見出しは必ず900。h2 にはアイコン＋クレヨン下線（§7.2）を付けます。
- 数字（価格・年齢・時刻・人数）は Fredoka 600 + `font-variant-numeric: tabular-nums`。
- 本文段落は最大幅 680px（約40字）で折り返します。

### 3.4 いつ使わない
- **12px未満の文字は使わない**（子供向けコンテンツでは注記も含めて禁止）。caption の13px、body-small の14px が下限の目安です。
- 本文に900を使わない（強調は700まで）。
- 明朝体・細いゴシック・手書き風の別フォントを混ぜない。
- 本文を中央揃えにしない（3行以上の段落は左揃え）。中央揃えは見出しと短いキャッチだけ。
- 全文大文字の欧文や、文字間を極端に開けた英字ロゴ風の装飾をしない（大人っぽくなる）。

---

## 4. 形と影

### 4.1 角丸

| トークン | 値 | 用途 |
|---|---|---|
| card | 24px | カード・表の外枠・吹き出し・アコーディオン |
| pill | 999px | ボタン（完全なピル）・ピル型ステッカー・バッジ |
| image | 20px | 画像・イラストエリア |
| input | 16px | 入力欄 |
| lg | 32px | フォーム全体の枠などの大パネル |
| sm | 12px | タグ・小チップ |
| xs | 8px | 最小値（これ未満は作らない） |

- **なぜ：** 角はおもちゃの安全な丸い角の表現です。直角は「硬い・事務的・大人っぽい」印象を生むので使いません。
- **いつ使う：** 角を持つ要素すべて。**表の外枠も丸めます**（§7.5）。
- **いつ使わない：** 角丸0（直角）はどこにも使わない。区切り線・表の内側の罫線のように角を持たない線は対象外ですが、その場合も端は `stroke-linecap: round` にします。

### 4.2 線
- 基本の線幅は **3px**（カード枠・線画・入力欄）、強調やステッカーの白フチは **4px**。
- **なぜ：** クレヨンで描いた太い線の手触り。1px の細線は精密で冷たく見えます。
- **いつ使わない：** 1px・hairline の罫線を装飾として使わない。

### 4.3 ぷっくり影（署名）

```css
/* 既定：ぼかし 0 のオフセットソリッド影 */
.puffy {
  --shadow-color: rgba(62, 58, 52, 0.12);   /* deep色を持たない要素は ink 12% */
  box-shadow: 0 4px 0 var(--shadow-color);
  transition: transform 160ms ease, box-shadow 160ms ease;
}
.puffy:hover  { transform: translateY(-2px); box-shadow: 0 6px 0 var(--shadow-color); } /* 浮く */
.puffy:active { transform: translateY(3px);  box-shadow: 0 1px 0 var(--shadow-color); } /* 沈む */

.puffy--aka    { --shadow-color: #E5484D; }  /* aka の面 → aka-deep */
.puffy--ao     { --shadow-color: #2F7FE0; }  /* ao の面 → ao-deep */
.puffy--midori { --shadow-color: #3FA34D; }  /* midori の面 → midori-deep */
.puffy--ink    { --shadow-color: #3E3A34; }  /* ink 枠のカード・secondaryボタン */
```

- **なぜ：** ぼかしのない影は、プラスチックのおもちゃや積み木の「厚み」に見えます。押すと沈み、離すと戻る動きはボタンを押す楽しさそのものです。
- **いつ使う：** ボタン、カード、ステッカー、FAQ項目、声カードなど「手で触れそうなもの」。影の色は**その要素のdeep色**、deep色がない要素（白いカード、kiiro・murasaki の面）は **ink 12%** または ink 枠に合わせた ink。
- **いつ使わない：**
  - **ぼかしのある影（`0 4px 12px rgba(...)` など）は使わない。** blur は常に0。
  - 本文段落、見出しの文字、入力欄（入力欄は枠線で表す）には付けない。
  - 影を下以外の方向へずらさない（常に `0 Npx 0`）。
  - hover/active の動きを、押せない要素に付けない。

---

## 5. ステッカー

白フチ＋ぷっくり影のついたピル型／星型のラベルを、少し傾けて「貼る」要素です。

```css
.sticker {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 6px 16px;
  border: 4px solid #FFFFFF;           /* 白フチ */
  border-radius: 999px;                /* ピル型 */
  background: #FFC93D;                 /* kiiro なら文字は ink */
  color: #3E3A34;
  font-weight: 900; font-size: 15px;
  box-shadow: 0 3px 0 rgba(62, 58, 52, 0.12);
  transform: rotate(-3deg);            /* -3〜3度 */
}
```

- **なぜ：** 子供が持ち物に貼るシールの感覚。少し傾いて貼られているだけで「人の手」と遊び心が出ます。
- **いつ使う：** 価格、「NEW」「にんき」などの短いラベル、日付の強調、ヒーローのひとこと。星型は価格やおすすめなど「ごほうび感」のある情報に使います（§7.3）。
- **規則：** 傾きは **-3〜3度**。1つのカードに貼るステッカーは1枚まで。アクセントとして貼る装飾ステッカーは1セクションで3枚まで。コンポーネントの仕様に含まれるステッカー（§7.3 おもちゃカードの価格ステッカー、1カード1枚）はその仕様に従い、この3枚には数えません。白フチは必ず4px。文字は2〜8文字程度。
- **いつ使わない：** 長文、本文中の語の強調、ナビゲーション。傾き3度を超えない（モチーフの±6度とは別規則）。ステッカーを本文の上に重ねない。

---

## 6. モチーフ（SVGで描くおもちゃ）

### 6.1 描き方の共通ルール
- すべて**インラインSVG**。外部画像は使わない。装飾目的のものは `aria-hidden="true"` と `focusable="false"` を付けます。
- 線は ink `#3E3A34`、`stroke-width` 3（viewBox 64基準）、`stroke-linecap="round"` `stroke-linejoin="round"`。クレヨンの太い線の表現です。
- 塗りはパレットの単色のみ（グラデーション禁止）。ハイライトは paper の小さな弧や丸で入れます。
- 顔のあるモチーフ（テディベア、電車）は、黒目は丸、口角は上向き。目を吊り上げたり、ギザギザの歯を描いたりしない。

**形の作法（§6.2 にないモチーフを新しく描くとき）**
- **丸い形が基本。** 円・楕円・角を大きく丸めた四角で組み立て、角は `stroke-linejoin="round"` で丸めます。輪郭は太い曲線で描き、鋭い先端や細い突起を作りません。
- **細部は描き込まない。** そのものだと分かる特徴を1〜2個に絞って大きく描きます（例：電車＝丸い窓と車輪、ロケット＝丸窓と羽）。人物や動物は頭を大きく（2〜3頭身程度。テディベアのように頭だけでもよい）。
- **色数は主色1色＋補助1〜2色まで。** ink の輪郭と paper のハイライトは数えません。同じ色の deep・`*-soft` は同じ色として数えます。使う色は、置くセクションのアクセント3色の範囲から選びます。
- **ハイライトは paper の弧を1つ、左上に。** 輪郭の内側に沿わせた短い弧（`stroke-width` 3、端は丸）を置きます（ボール・風船・シャボン玉の例）。複数の玉があるモチーフは大きい玉にだけ付けます。

**色の代替（パレットにない色が欲しいとき）**
- パレットに肌色とオレンジはありません。人物の顔（肌）は paper で塗ります。オレンジ相当が必要な箇所（アヒルのくちばしなど）は aka で代替します。
- そのほかもパレットにない色は足さず、最も近いトークンで代替します（§2.4）。

### 6.2 モチーフ一覧と基本形

**積み木（英字入り）** — 正面の四角＋上面・側面で厚みを出し、正面に Fredoka の英字（A・B・C など）。面ごとに色を変えると積み木らしくなります。英字は ink で描きます（白にするのは正面が deep 色のときだけ）。ロゴや見出しアイコンにも使えます。**例外：スライドでは Fredoka を使わない。** スライドの積み木の英字・数字は游ゴシックで書く（SLIDES.md §2）。

```html
<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" focusable="false">
  <path d="M12 20 L20 12 H54 V44 L46 52 H12 Z" fill="#E5484D" stroke="#3E3A34" stroke-width="3" stroke-linejoin="round"/>
  <rect x="12" y="20" width="34" height="32" rx="6" fill="#FF6B6B" stroke="#3E3A34" stroke-width="3"/>
  <text x="29" y="45" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="24" fill="#3E3A34">A</text>
</svg>
```

**ボール** — 円を3色の帯で分ける（ビーチボール風）。左上に白いハイライト。

```html
<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" focusable="false">
  <circle cx="32" cy="32" r="24" fill="#4D96FF"/>
  <path d="M32 8 C20 18 20 46 32 56 C26 46 26 18 32 8 Z" fill="#FFC93D"/>
  <path d="M32 8 C44 18 44 46 32 56 C38 46 38 18 32 8 Z" fill="#FF6B6B"/>
  <circle cx="32" cy="32" r="24" fill="none" stroke="#3E3A34" stroke-width="3"/>
  <path d="M19 22 Q22 16 28 14" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
</svg>
```

**星** — 角の丸い五芒星（`stroke-linejoin="round"` で先端を丸く）。kiiro が基本、まれに murasaki。

```html
<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true" focusable="false">
  <path d="M32 7 L39 23 L56 24.5 L43 36 L47 53 L32 44 L17 53 L21 36 L8 24.5 L25 23 Z"
        fill="#FFC93D" stroke="#3E3A34" stroke-width="3" stroke-linejoin="round"/>
</svg>
```

**クレヨン** — 丸い先端の三角＋胴体＋紙巻きの帯。斜め（±6度以内の傾きに加えて形自体を斜めに描いてよい）。

```html
<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" focusable="false">
  <g transform="rotate(-40 32 32)">
    <path d="M8 26 H44 V38 H8 Q4 32 8 26 Z" fill="#6BCB77" stroke="#3E3A34" stroke-width="3" stroke-linejoin="round"/>
    <path d="M44 26 L58 31 Q60 32 58 33 L44 38 Z" fill="#3FA34D" stroke="#3E3A34" stroke-width="3" stroke-linejoin="round"/>
    <path d="M18 26 V38 M34 26 V38" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
  </g>
</svg>
```

**電車** — 丸い車体（rx大きめ）＋窓＋車輪2つ。顔を付ける場合は笑顔。

```html
<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" focusable="false">
  <rect x="8" y="16" width="48" height="30" rx="12" fill="#4D96FF" stroke="#3E3A34" stroke-width="3"/>
  <rect x="15" y="22" width="14" height="11" rx="4" fill="#FFFFFF" stroke="#3E3A34" stroke-width="3"/>
  <rect x="35" y="22" width="14" height="11" rx="4" fill="#FFFFFF" stroke="#3E3A34" stroke-width="3"/>
  <circle cx="20" cy="49" r="6" fill="#FFC93D" stroke="#3E3A34" stroke-width="3"/>
  <circle cx="44" cy="49" r="6" fill="#FFC93D" stroke="#3E3A34" stroke-width="3"/>
</svg>
```

**テディベア** — 丸い頭＋丸い耳＋丸い鼻まわり。色は kiiro か aka-soft 系の暖色。表情はやさしく。

```html
<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" focusable="false">
  <circle cx="16" cy="18" r="8" fill="#FFC93D" stroke="#3E3A34" stroke-width="3"/>
  <circle cx="48" cy="18" r="8" fill="#FFC93D" stroke="#3E3A34" stroke-width="3"/>
  <circle cx="32" cy="36" r="22" fill="#FFC93D" stroke="#3E3A34" stroke-width="3"/>
  <ellipse cx="32" cy="43" rx="9" ry="7" fill="#FFF5DC" stroke="#3E3A34" stroke-width="3"/>
  <circle cx="24" cy="32" r="2.5" fill="#3E3A34"/><circle cx="40" cy="32" r="2.5" fill="#3E3A34"/>
  <path d="M29 44 Q32 47 35 44" fill="none" stroke="#3E3A34" stroke-width="3" stroke-linecap="round"/>
</svg>
```

**風船** — 縦長の楕円＋小さな結び目＋ゆるい曲線のひも。

```html
<svg viewBox="0 0 64 64" width="48" height="56" aria-hidden="true" focusable="false">
  <ellipse cx="32" cy="24" rx="16" ry="19" fill="#FF6B6B" stroke="#3E3A34" stroke-width="3"/>
  <path d="M29 44 L32 42 L35 44 Z" fill="#E5484D" stroke="#3E3A34" stroke-width="3" stroke-linejoin="round"/>
  <path d="M32 45 Q27 52 32 56 Q36 60 32 63" fill="none" stroke="#3E3A34" stroke-width="3" stroke-linecap="round"/>
  <path d="M23 18 Q24 12 29 10" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
</svg>
```

**ロケット** — 丸い先端の胴体＋丸窓＋左右の羽＋短い炎（kiiro）。宇宙・空のセクションのアクセント。

```html
<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" focusable="false">
  <path d="M26 50 Q32 62 38 50 Z" fill="#FFC93D" stroke="#3E3A34" stroke-width="3" stroke-linejoin="round"/>
  <path d="M22 38 L12 48 L24 46 Z M42 38 L52 48 L40 46 Z" fill="#4D96FF" stroke="#3E3A34" stroke-width="3" stroke-linejoin="round"/>
  <path d="M32 4 Q46 16 42 48 H22 Q18 16 32 4 Z" fill="#FFFFFF" stroke="#3E3A34" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="32" cy="24" r="6" fill="#4D96FF" stroke="#3E3A34" stroke-width="3"/>
</svg>
```

**シャボン玉** — 大小の円。塗りは ao-soft または murasaki-soft を不透明度0.6程度で、白い弧のハイライト。虹色のグラデーションは使わない。

```html
<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" focusable="false">
  <circle cx="26" cy="30" r="18" fill="#DFECFF" fill-opacity="0.6" stroke="#4D96FF" stroke-width="3"/>
  <path d="M15 24 Q17 17 24 15" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
  <circle cx="50" cy="16" r="8" fill="#EDE2FA" fill-opacity="0.6" stroke="#9B5DE5" stroke-width="3"/>
  <circle cx="48" cy="48" r="5" fill="#DFECFF" fill-opacity="0.6" stroke="#4D96FF" stroke-width="3"/>
</svg>
```

### 6.3 散りばめ規則（必ず守る）
1. **1ビューポートに装飾モチーフは最大5個。** スクロールのどこで止めても、画面内に見える装飾モチーフが5個を超えないこと（見出しアイコン、カード内イラスト、ステッカーは「装飾モチーフ」に数えない）。
2. **本文の邪魔をしない大きさと位置。** サイズは 32〜140px（スマホは最大80px）。置き場所はセクションの余白・左右の端・見出しの周り。本文段落・ボタン・フォームの上に重ねない。重なりが避けられない幅では非表示にするか小さくします（`pointer-events: none` も付ける）。
3. **傾きは±6度以内。** 個体ごとに `-6deg〜6deg` の範囲でばらつかせ、全部を同じ角度にしない。
4. **リズムを持たせる。** 大1・中2・小2のように大きさに差をつけ、左右交互に置く。同じモチーフを1画面に3つ以上並べない。
5. **ゆっくり上下に揺れる。** 3〜4秒周期・揺れ幅8px程度・ease-in-out。全モチーフが同時に動かないよう `animation-delay` と周期（3s／3.5s／4s）をずらします。
6. **prefers-reduced-motion では全アニメーションを止める。**

```css
.motif {
  position: absolute; pointer-events: none;
  --tilt: -4deg;                       /* ±6deg 以内で個別に指定 */
  transform: rotate(var(--tilt));
  animation: toy-float 3.5s ease-in-out infinite;
}
.motif:nth-of-type(2n) { animation-duration: 3s;  animation-delay: -1s; }
.motif:nth-of-type(3n) { animation-duration: 4s;  animation-delay: -2s; }
@keyframes toy-float {
  0%, 100% { transform: translateY(0)    rotate(var(--tilt)); }
  50%      { transform: translateY(-8px) rotate(var(--tilt)); }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
```

- **いつ使わない：** フォームの入力エリアの周り、表の中、長文の説明ブロックの中には置かない。怖い・暗いモチーフ（おばけ、ドクロ、刃物、暗い夜空一面など）は描かない。

---

## 7. コンポーネント

共通：タップ領域は最小48px。フォーカスは `outline: 3px solid #2F7FE0; outline-offset: 3px;`（角丸に沿う）。押せる要素はすべてぷっくり影の hover/active を持ちます。

### 7.1 ボタン

| 種類 | 地 | 文字 | 枠 | 影 |
|---|---|---|---|---|
| primary | aka-deep `#E5484D` | paper（白） | なし | `0 4px 0` ink 12% |
| secondary | paper `#FFFFFF` | ink | 3px ink | `0 4px 0 #3E3A34` |
| ao | ao-deep `#2F7FE0` | paper（白） | なし | `0 4px 0` ink 12% |
| midori | midori-deep `#3FA34D` | paper（白） | なし | `0 4px 0` ink 12% |
| kiiro | kiiro `#FFC93D` | **ink**（白不可） | なし | `0 4px 0` ink 12% |

- 形は完全なピル（`border-radius: 999px`）、高さ56px（小は44px、ただしタップ領域48pxを確保）、左右パディング32px、文字18px・900・文字間0.06em。
- アイコンを付ける場合は左に24pxのおもちゃアイコン（星、積み木など）。
- hover で2px浮き影が6pxに、active で3px沈み影が1pxに。

```css
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 56px; padding: 0 32px;
  border: 0; border-radius: 999px;
  font: 900 18px/1 'Fredoka', 'Zen Maru Gothic', sans-serif; letter-spacing: .06em;
  cursor: pointer;
  --shadow-color: rgba(62, 58, 52, .12);
  box-shadow: 0 4px 0 var(--shadow-color);
  transition: transform 160ms ease, box-shadow 160ms ease;
}
.btn:hover  { transform: translateY(-2px); box-shadow: 0 6px 0 var(--shadow-color); }
.btn:active { transform: translateY(3px);  box-shadow: 0 1px 0 var(--shadow-color); }
.btn--primary   { background: #E5484D; color: #FFFFFF; }
.btn--secondary { background: #FFFFFF; color: #3E3A34; border: 3px solid #3E3A34; --shadow-color: #3E3A34; }
.btn--ao        { background: #2F7FE0; color: #FFFFFF; }
.btn--midori    { background: #3FA34D; color: #FFFFFF; }
.btn--kiiro     { background: #FFC93D; color: #3E3A34; }
```

- **なぜ：** 大きく丸いピルは子供の指でも押しやすく、押して沈む感触が「おもちゃのボタン」になります。
- **いつ使う：** 1画面の最重要行動（予約・申し込み・送信）は primary を1つ。並べる2つ目は secondary。色バリエーションはセクションの主役色に合わせたいときに使います。
- **いつ使わない：** primary を1セクションに2つ以上置かない。murasaki のボタンは作らない。kiiro・aka（明るい方）の地に白文字を載せない。文字だけのリンク風ボタンで主要行動を表さない。

### 7.2 見出し

- 構成：**左におもちゃアイコン（40px）**＋見出し文字（h2、900）＋**下にクレヨン風の点線または波線**。
- 下線はセクションの主役色、線幅6px、`stroke-linecap: round`。点線は「丸い点が並ぶ」形、波線はゆるいサイン波。長さは見出し文字幅程度。
- 1ページの中で点線と波線を交互に使うとリズムが出ます。
- アイコンは§6のモチーフを小さくしたもの。ビューポートの装飾モチーフ数には数えません。

```html
<h2 class="heading">
  <svg class="heading__icon" viewBox="0 0 64 64" width="40" height="40" aria-hidden="true" focusable="false"><!-- 積み木など --></svg>
  <span class="heading__text">おすすめのおもちゃ</span>
</h2>
```

```css
.heading { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.heading__text {
  padding-bottom: 14px;
  background: no-repeat left bottom / 100% 12px
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 12' preserveAspectRatio='none'%3E%3Cpath d='M3 6 Q 10.5 0 18 6 T 33 6 T 48 6 T 63 6 T 78 6 T 93 6 T 108 6 T 117 6' fill='none' stroke='%234D96FF' stroke-width='6' stroke-linecap='round'/%3E%3C/svg%3E");
}
/* 点線版：stroke-dasharray='0 14' の直線（丸い点が並ぶ） */
```

- **なぜ：** 左のアイコンで「何のセクションか」を子供にも絵で伝え、クレヨンの線で手描きの温かさを足します。
- **いつ使わない：** 細い1px の下線・CSS の `text-decoration: underline` で代用しない。h3 以下には下線を付けない（h3 はアイコンだけ、または無装飾）。アイコンを見出しの右や上に置かない。

### 7.3 おもちゃカード

- 構成（上から）：**色面のイラストエリア**（`*-soft` の背景、角丸20px、中央にSVGイラスト）→ **名前**（h3）→ **対象年齢バッジ**（ピル、ao-soft 地＋ink 文字、例「3さい〜」）→ 短い説明（body-small可）→ **星型の価格ステッカー**（イラストエリアの右上に重ねて貼る）。
- カード：paper 地、3px ink 枠、角丸24px、パディング24px、`0 4px 0 #3E3A34` のぷっくり影。押せるカードは hover で浮く。
- 価格ステッカー：星型SVG（kiiro 地、白フチ4px相当の paper 線、ink 12% の `0 3px 0` 影）、中央に Fredoka 600 の数字（例「¥1,980」）、-3〜3度傾ける。星の中に収まらない場合は星アイコン付きのピル型ステッカーにする。
- グリッド：スマホ1列、640px以上2列、960px以上3列、間隔24px。
- 件数が列数で割り切れないとき（3列で4件＝3＋1 など）は、余った最終行を中央寄せにします。カードの幅は他のカードと揃え、1枚だけ広げません。2列のときの最終行も同様に中央寄せにします。
- イラストエリアの色はカードごとに変えてよいが、そのセクションで使う色は3色まで（例：aka-soft／ao-soft／kiiro-soft を順に）。

```html
<article class="toy-card">
  <div class="toy-card__art" style="background:#FFF5DC">
    <svg aria-hidden="true" focusable="false"><!-- 積み木セットのイラスト --></svg>
    <span class="price-star" aria-label="価格 1,980円"><!-- 星SVG + ¥1,980 --></span>
  </div>
  <h3 class="toy-card__name">つみきセット</h3>
  <span class="age-badge">3さい〜</span>
  <p class="toy-card__desc">…</p>
</article>
```

- **いつ使わない：** 写真風のリアルな画像を使わない（SVGイラストで統一）。価格を本文中の小さな文字だけで示さない。年齢バッジを kiiro 地＋白文字にしない。

### 7.4 特徴カード（あそび場の紹介など）

- おもちゃカードの簡略版：上に64px前後のモチーフアイコン、h3、本文。paper 地、角丸24px、ぷっくり影。3枚並べる場合は3枚の色アクセントを主役色＋2色以内にします。

### 7.5 スケジュール表

- **外枠を丸める：** 表をラッパーで包み、ラッパーに `border: 3px solid #3E3A34; border-radius: 24px; overflow: hidden;`。表自体は `border-collapse: separate; border-spacing: 0;`。
- 見出し行は主役色の `*-soft` 地、ink 文字900。行の区切りは `2px dashed rgba(62,58,52,.20)`（細線にしない）。
- **曜日ごとに色ドット**（直径12pxの円）を曜日名の左に付ける。色は日本のカレンダーの慣習に合わせて **平日＝midori、土＝ao、日・祝＝aka** の3色。この3色はそのセクションのアクセント3色の内数として数えます。そのため**主役色はドットの色（midori／ao／aka）のいずれかと重ねます**（ドットにない kiiro などを主役色にすると4色になり、§2.3 の上限を超えます）。
- 時刻・回数は Fredoka の tabular-nums。イベント名（工作教室、読み聞かせなど）には小さなピル型タグ（角丸999px、`*-soft` 地）を付けてよい。
- スマホでは横スクロールさせず、曜日ごとのカード（角丸24px）に組み替えます。

- **いつ使わない：** 直角の表、1px の格子罫線、7曜日すべて別の色、色ドットだけで意味を伝える（曜日名の文字も必ず併記）。

### 7.6 声カード（お客様の声）

- **吹き出し形：** paper 地、3px ink 枠、角丸24px、パディング24px、ぷっくり影（ink 12%）。左下に丸みのあるしっぽ（SVGで描き、先端を丸める。CSS の鋭い三角は使わない）。
- 吹き出しの下に、話し手のアイコン（テディベアや積み木などのおもちゃアイコン、48px の円形に `*-soft` 地）と名前（例「5さいの子のママ」）。
- 本文は body、ink。引用符は Fredoka の大きな「“」を主役色で左上に置いてよい。
- 3件並べる場合は -1〜1度程度の小さな傾きをつけてもよい（±3度以内）。

- **いつ使わない：** 星5つ評価の羅列でレビューサイト風にしない。実在人物の写真風の顔を描かない。

### 7.7 FAQアコーディオン

- 各項目：paper 地、3px ink 枠、角丸24px、ぷっくり影（ink 12%）、項目間16px。
- 質問行は「Q」を Fredoka 700 で主役色の丸（直径36px）に入れ、質問文は700。行全体がボタン（48px以上）。
- **開閉の印は＋／−ではなく星。** 閉じているとき kiiro の星、開くと**144度回転**してセクションの主役色に変わる（240ms）。reduced-motion では回転せず色だけ変わる。
- 回答は「A」を同様の丸で示し、body で ink。
- 実装は `<details>/<summary>` または `button[aria-expanded]` + `aria-controls`。

```css
.faq__star { transition: transform 240ms ease, fill 240ms ease; fill: #FFC93D; }
.faq[open] .faq__star { transform: rotate(144deg); fill: var(--hero, #4D96FF); }
```

- **いつ使わない：** ＋／−、矢印（シェブロン）だけの開閉表示。直角の区切り線だけで項目を分けるリスト形式。

### 7.8 フォーム

- フォーム全体を paper 地・角丸32px・3px ink 枠・ぷっくり影のパネルに入れる。
- **大きな入力欄：** 高さ56px、角丸16px、`3px solid rgba(62,58,52,.20)`、文字17px、左右パディング20px。テキストエリアは最小高さ140px（角丸16px）。フォーカス時は枠を `#2F7FE0` に。
- **ラベルにアイコン：** ラベル（16px・700）の左に24pxのおもちゃアイコン（名前＝テディベア、日にち＝星、人数＝積み木、メッセージ＝クレヨンなど）。必須表示は aka-soft 地に ink 文字のピル型バッジ「ひっす」(13px・700)。白文字にはしない。
- 上の対応表にない項目のアイコンは、次の順で選びます。(1) 内容に最も近い既存モチーフ（§6.2）を使う。(2) なければ §6.1 の作法で新しいモチーフを1つ作る。(3) 内容と関係のないアイコンや、線だけのアイコンで代用しない。
- プレースホルダーは例示のみ（ラベルの代わりにしない）。色は ink-sub。
- エラーは aka-deep の文字（14px以上）＋入力欄の枠を aka-deep に。メッセージはやさしい言い方で（「おなまえを いれてね」など）。
- **送信ボタンは primary**（aka-deep＋白文字）。幅はスマホで100%。
- 送信完了は、星や風船のモチーフ付きの paper カードで「ありがとう！」を表示する。

- **いつ使わない：** 下線だけの入力欄、細い1px 枠、小さな入力欄（高さ44px未満）、ラベルなしのフォーム、secondary や色違いの送信ボタン。

### 7.9 セクション区切りの波線

- セクションの境目に **SVGウェーブ**（高さ48px、スマホ32px、横幅100%、`preserveAspectRatio="none"`）。
- **色は次のセクションの主役色の面**（次のセクション背景＝その `*-soft`、または cream）。前のセクションの上に次のセクションの色が波打って入ってくる形にします。
- 波はゆるい山を2〜3個。鋭いジグザグにしない。

```html
<svg class="wave" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <path d="M0 24 C 240 0, 480 48, 720 24 S 1200 0, 1440 24 V48 H0 Z" fill="#DFECFF"/> <!-- 次セクション=ao の場合 -->
</svg>
```

- **いつ使わない：** 直線の区切り・`<hr>` の細線。前のセクションの色で塗る（色が次に流れない）。波線を1セクションの中に何本も入れる。

### 7.10 フッター

- 背景は明るい面（midori-soft など、最後のセクションと違う `*-soft`）。上端は§7.9の波線で受ける。YAML の `components.footer.backgroundColor`（midori-soft）は例示であり既定値ではありません。最後のセクションの主役色と異なる `*-soft` を選ぶというこの規則が優先します。
- **おもちゃを散らして締める：** 3〜5個のモチーフ（積み木、ボール、星など）を下端や左右の余白に配置。散りばめ規則（最大5個・±6度・3〜4秒の揺れ）を守る。
- 中身：積み木ロゴ、ナビ（タップ領域48px）、営業時間などの簡単な情報、コピーライト（13px以上、ink-sub）。
- **いつ使わない：** 暗い背景（ink・黒・濃紺）のフッター。12px未満のコピーライト。

### 7.11 ヘッダー・ヒーロー（補足）
- ヘッダー：cream 地、積み木ロゴ（英字入りの積み木を2〜3個並べる）、ナビ、primary の予約ボタン。スマホではナビを丸いメニューボタンに格納。
- 狭い幅（375px前後）でヘッダーがはみ出す場合は、次の順で縮めます。(1) 文字ロゴを隠して積み木ロゴだけにする（ロゴのリンクに `aria-label` を付けて名前は残す）。(2) 要素間の余白を詰める。ボタンの文字サイズ（button 18px）とタップ領域（48px）はトークンのまま保ち、小さくして収めることはしません。
- ヒーロー：display の大見出し、浮かぶおもちゃSVG（5個以内）、primary＋secondary の CTA、下端に波線。空の表現をする場合のみ §8 の例外グラデーションを使える。

---

## 8. グラデーションの扱い

- **原則禁止。** 面も線もパレットの単色で塗ります。
- **例外（ここに書いた場所だけ）：** ヒーローや「空」を描く背景帯で、上から下へ `ao-soft #DFECFF → cream #FFFAF1` の2色・直線グラデーションのみ許可します。
- 例外でも、ボタン・カード・文字・モチーフ・ステッカーにはグラデーションを使いません。

---

## 9. NG集（禁止事項）— UI作業の完了前に必ず照合

以下に1つでも該当したら、完了とせず修正すること。

### 形・線
- [ ] **直角を使っていない**か（カード、画像、入力欄、表の外枠、吹き出しのしっぽを含む）。
- [ ] **細い線だけのミニマル**に寄っていないか（1px の罫線・hairline 枠・線だけのアイコン）。**この世界観では「大人っぽい洗練」は崩れ。** 余白と細線だけで見せるデザインにしない。
- [ ] ぼかしのある影（`blur` > 0）を使っていないか。影は `0 4px 0` のソリッドのみ。

### 色
- [ ] **グラデーションを使っていないか**（例外は§8の「空」の背景帯だけ）。
- [ ] **1セクションにアクセント色が4色以上**になっていないか（主役色を含めて最大3色。cream/paper/ink/ink-sub は除く）。
- [ ] セクションの主役色が1つに決まっているか。
- [ ] **kiiro の上に白文字**を置いていないか（kiiro の上は必ず ink）。
- [ ] 白文字が deep色（aka-deep／ao-deep／midori-deep）以外の上に乗っていないか。
- [ ] murasaki を主役色やボタンに使っていないか（最小限）。
- [ ] パレット外の色を足していないか。

### 文字
- [ ] **子供向けコンテンツで12px未満の文字**を使っていないか（注記・コピーライト・バッジを含む）。
- [ ] 本文が16〜17px・行間1.8になっているか。本文が ink 色か。
- [ ] 見出しが Zen Maru Gothic 900、欧文・数字が Fredoka になっているか。

### 装飾
- [ ] 1ビューポートの装飾モチーフが5個以下か。本文・ボタン・フォームに重なっていないか。
- [ ] モチーフの傾きが±6度以内、ステッカーの傾きが±3度以内か。
- [ ] 揺れアニメーションが3〜4秒周期で、**prefers-reduced-motion で全て停止**するか。

### 雰囲気
- [ ] **怖い・暗い配色**（黒や濃紺の背景、暗いフッター、赤黒の組み合わせ）になっていないか。
- [ ] **ホラー的なモチーフ**（おばけ、ドクロ、刃物、血、怒った顔、ギザギザの歯、暗い森や夜）を使っていないか。
- [ ] 散らかって見えていないか（意図のある「散りばめ」になっているか）。

### コンポーネント
- [ ] primary ボタンが aka-deep＋白文字、secondary が白地＋ink 字＋ぷっくり影になっているか。
- [ ] FAQ の開閉が＋／−になっていないか（星が回る）。
- [ ] 区切り波線の色が**次の**セクションの主役色になっているか。
- [ ] 外部画像を使わず、イラストがすべてインラインSVGか。

---

## 関連文書

- **SLIDES.md** — スライド（プレゼン資料）版の規則（キャンバス・投影前提の文字サイズ・家具・レイアウト12種・NG集）。トークンと色の規則はこのファイルが正で、SLIDES.md はそれを参照してスライド固有の規則だけを定めています。スライドを作るときは両方を読みます。
