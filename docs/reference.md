# Reference 風格揀選

> 2026-12-18 · client-gallery MVP · 由 `..\攝影網站\攝影師網站清單.md` 正式 20 站揀選。
> 截圖資產：`..\攝影網站\assets\sites\<slug>.png`。

## 揀選：Faint Film — https://www.faint-film.com/

開發者 tomoya 嘅個人攝影站。首頁＝編號照片年表 record0–record16（連續編號＋
Grid Slider／ScrollDown 提示）；編號序列＋slider 為全站骨架（index-as-gallery 一族）。
截圖：`..\攝影網站\assets\sites\faint-film-com.png`。

## 點解（gallery／選相 Feel 優先）

1. **Index-as-gallery 就係選相場景**：client 嘅工作＝掃 N 張圖、揀 favourites。
   Faint Film 嘅編號縮圖 grid 正正係呢個工作——編號變成 selection 嘅錨
   （「揀 03、07、12」），export 出來嘅 selection list 讀法天然。
2. **乾淨 index 元素**：細編號、靜色底、無多餘 chrome——合派工嘅
   「乾淨 index 元素」方向；編號即 editorial 骨架。
3. **手機優先**：縮圖 grid 天然窄屏友好（auto-fill 欄、大 tap target）；
   pick 流程＝one tap per card，再 tap 取消。
4. **Contact-sheet 觸感**：編號印相紙 feel 貼「攝影師交相俾客戶」場景；
   analog/tactile 但唔擬物（對清單風格術語節）。

## 借乜／cut 乜

| 借 | Cut（MVP） |
|---|---|
| 編號縮圖 grid（index-as-gallery） | Slider／drag 模式（單一模式；先落地後改進） |
| 靜色 editorial 排版、細編號、留白 | microCMS 代管縮圖（純本地 SVG demo 圖） |
| 編號＝selection 錨（contact sheet） | 黑白-only 調性（暖紙色、留 color） |

## Runners-up（考虑過）

- **Photoyoshi（#4）**：drag／inertia 最強（infinite-loop index gallery），
  但橫向帶喺手機做多選彆擰、互動重。
- **Shun Komiyama（#9）**：純編號 index 最乾淨，但冇縮圖——選相 feel 弱。
- **Garden Eight（#2）**：index gallery 招牌，但 dark＋dense，
  同安靜暖調方向相反。

## 風格術語錨

清單「風格術語」節：Japanese Minimalism × editorial 編號；Faint Film 屬
「編號序列＋slider 為全站骨架」一族（Index-as-Gallery）。MVP 借 grid 不借 slider。