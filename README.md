# Client Gallery — 選相交相 micro-tool 產品線

> 狀態：seed（2026-12-18）。產品線＝輕量 client gallery：選相、交相、下載。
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

## 技術底

- savebank 套路：手機優先、離線、React＋IndexedDB（`..\reference_app\apps\savebank\`）
- Fee awareness：$19 起步避開 Gumroad 固定費嘅 effective ~20% 問題；
  或掛 Payhip free（5%）／Pocketsflow（2%）做低成本場

## 下一步

1. 定義 MVP scope：upload → client 選相 → 交相下載（其他全部 cut）
2. One-page landing ＋ demo gallery
3. 上架：Gumroad／Payhip；AppSumo 另行評估
