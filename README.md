# Client Gallery — 選相交相 micro-tool 產品線

> 狀態：**MVP**（2026-12-18，seed→MVP）。產品線＝輕量 client gallery：選相、交相、下載。
> 兄弟產品線：`..\portfolio-templates\`（模板）、`..\ai-workflow-packs\`（AI 內容包）。

## Positioning

**反訂閱**：incumbents 全部係 $7–$50/月嘅 full suite；
小攝影師只想「客戶選相＋交相」，one-time buy 喺呢類係空白。

## 市場調研（2026-12-18；pricing snapshot 2026-08）

| 平台 | 行情 | 備註 |
|---|---|---|
| Pixieset | $8–$40/月 | 免費版抽 15% commission |
| ShootProof | $8.33–$50/月 | 按相數計；paid plan 0% commission |
| Pic-Time | $7–$20/月 | gallery 設計強；art store $0／$10／$17 |

500k+ 攝影師用緊呢類平台——full suite 紅海，輕量係空缺。

## 定價建議

- One-time **$19–$49**，或 **$3–$5/月** 入門價
- Launch 帶人流：AppSumo lifetime **$59–$99**（實證 case：AI 產品做到 $12K/月、320+ 客戶）

## MVP scope（純 HTML/CSS/JS，無 build、無 framework）

Scope＝upload → client 選相 → 交相下載；其他全部 cut（無帳號、無金流、無後台）。

- **Upload**：File API 揀本機圖（或拖入 gallery）＋ 12 張 placeholder demo 圖（file:// 開到就即刻玩到）
- **選相**：tap card＝pick、再 tap＝取消；picked 狀態＝terracotta ring＋實心 heart＋底部 bar 計數
- **交相**：「Export selection list ↓」download `selection-list.txt`（編號＋檔名清單）
- **手機優先**：touch 操作、窄佈局兩欄、safe-area、reduced-motion

Reference style：**Faint Film**（編號縮圖 grid＝index-as-gallery；揀選理由見 `docs/reference.md`）。
技術底參考 savebank 嘅手機優先／離線套路（`..\reference_app\apps\savebank\`），但本 MVP 用純 HTML/CSS/JS。

## Live demo

1. 雙擊 `index.html`（`file://` 開到，唔使 server）
2. 玩落去：tap 相 → heart 變實心＋ring；底部 bar 顯示計數同「Export selection list ↓」落 .txt；
   「＋ Add photos」加本機圖（或拖入 gallery）

![Demo gallery — mobile viewport，2 張 picked](docs/demo.png)

## 放檔說明 — 換自己嘅相片

主路徑＝**photos.json 驅動**：攝影師將相片＋`photos.json` 放喺靜態主機
（GitHub Pages／Netlify／Cloudflare Pages 都得），條 link 發俾客戶，開嚟即揀。
`photos.json` 係數據源；fetch 唔到（例如 file:// 雙擊時 Chrome 擋 fetch）
或者檔案無效，就跌返 built-in demo 集（同一批 12 張 SVG）——所以 file:// 雙擊照樣玩到。
本機 Upload（File API）係 demo fallback：買家試自己相先用，唔係主路徑。

### 目錄結構

```
my-gallery/
├── index.html
├── styles.css
├── js\            ← 原封不動
├── photos.json    ← 相片清單（schema 見下）
└── photos\        ← 自己嘅相片（資料夾名隨意）
    ├── 001.jpg
    └── 002.jpg
```

### photos.json schema

頂層＝JSON array，每張相一個 object：

| 欄位 | 必填 | 說明 |
|---|---|---|
| `src` | ✓ | 圖片路徑，相對 `photos.json` 所在目錄（例：`photos/001.jpg`） |
| `alt` | — | 圖片 alt 文字（無障礙）；預設＝檔名 |
| `caption` | — | 選相清單入面嘅顯示名；預設＝`alt`，再預設＝檔名 |

Repo 內嘅 sample `photos.json` 指向 `assets\demo\demo-01..12.svg`（demo 集）。
最低限度只需要 `src`：

```json
[
  { "src": "assets/demo/demo-01.svg", "alt": "Demo photo 01", "caption": "demo-01.svg" },
  { "src": "photos/002.jpg" }
]
```

### 點生成

手寫得嚟，都可以指令生成——執行呢段 PowerShell（喺 `photos.json` 所在目錄，
假設相片喺 `photos\` 資料夾）：

```powershell
Get-ChildItem photos -File | Sort-Object Name | ForEach-Object {
  [pscustomobject]@{ src = "photos/$($_.Name)"; alt = $_.BaseName; caption = $_.Name }
} | ConvertTo-Json | Set-Content photos.json -Encoding UTF8
```

生成完開 `photos.json` 核對一次，再逐張補 `alt`／`caption` 都得。

## 檔案清單

| 路徑 | 職責 |
|---|---|
| `index.html` | One-page landing＋demo gallery |
| `styles.css` | 全部樣式（分段：tokens & reset／header & landing／gallery & grid／card & pick state／pick bar／footer & motion） |
| `js/store.js` | 狀態：photo list＋picks（no DOM） |
| `js/gallery.js` | 編號 grid render＋tap pick |
| `js/upload.js` | File API＋drag/drop |
| `js/deliver.js` | Selection list export（.txt） |
| `js/main.js` | Composition root＋pick bar |
| `assets/demo/` | 12 張 placeholder SVG |
| `docs/reference.md` | Reference 風格揀選＋理由 |
| `docs/demo.png` | Embedded browser 實測截圖（mobile viewport、2 張 picked） |
| `LICENSE.md` | 共用買家條款（one studio per purchase；原檔＝`..\gumroad-listing\LICENSE.md`） |
| `log.md` | 結構化變更記錄（AGENTS.md §5） |

## 下一步

1. **上架**：~~Gumroad／Payhip；AppSumo 另行評估——owner 決定~~ → **Gumroad 首場已定**（owner 拍板）：listing copy 就緒＝`..\gumroad-listing\`（paste-ready，等 owner 開帳號上架）；AppSumo 保留做後話
2. 交相升級：selected 圖批量下載（zip 或逐張）——MVP 先 export list
3. Slider／drag 模式（Faint Film 借項）等 user feedback
4. Picks 落 localStorage，跨 reload 持久