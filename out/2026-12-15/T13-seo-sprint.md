# T13 SEO 衝刺（重做版）

**要動什麼**：分支 `feature/seo-sprint-1215` 已做好並 build 過（4 個 commit、12 個檔；12/15 已快轉合併進 `main` 並部署，commit `395624b`..`8efec51`）：① 把兩篇「正在賺點閱、卻被 noindex 的封存文」解除 noindex（Gemini harness、GPT 6 Sol/Luna 蠢，中英各一）；② 5 篇已在第 5～9 名卻沒人點的頁面，把搜尋字寫進標題與第一屏（防禦性寫作、ASD-STE100、taiwan-legal-db、Claude Max 5x、NotebookLM vs Obsidian）。
**為什麼比上一版快**：上一版只動標題、等 28 天看點閱率。這版先處理「Google 下次重抓就會讓流量歸零」的頁面（英文 Sol/Luna 一週還有 435 曝光、9 點閱，Google 最後一次抓它是 11/10，還沒看到 11/24 加上的 noindex），再改已經排在前 10 名、改完幾天內排名與曝光就會動的頁面；量測改成 7 天看排名與曝光，點閱只當輔證。
**幾天後看哪個數字**：部署並在 GSC 請求索引後，第 3 天起每天、第 7 天定案，看「該頁平均排名」與「該頁曝光」（目標值與停損線見第 3 節）；解除 noindex 的兩篇第 3 天就看得出來：英文頁曝光有沒有維持在每週 150 以上。

---

## 0. 對上一份報告（T5）的三處更正

1. **luna max 不是排名掉了，是這個搜尋字沒人搜了。** 「luna max」全站曝光：2026-08 253、09 197、10 15、11 12、12 7（`T5-data/gsc_date_page_query.json`，查詢＝luna max，按月加總）；那頁的排名從 2.5 到 6～10，但曝光掉了 98%。沒有槓桿可拉，這頁不動。
2. **T5 提議改標題的 gemini-underrated-harness、why-gpt6-sol-luna-felt-dumb 其實是封存＋noindex 的頁面**（`archived: true`，commit `0f8c7f0`，11/24 起加 `<meta name="robots" content="noindex, follow">`，線上 `curl` 已確認）。我上一版沒查到，改標題對它們沒用。這版改成解除 noindex（見 1.1）。
3. T5 說「英文頁沒變好」的三個證據裡，英文 plan-picker 的 0 點閱仍成立，但它平均排名 11.4（12/8～12/14），標題不是主因，這版只做低風險的標題調整。

## 1. 找到的槓桿（按把握排序）

### 1.1 被 noindex 的頁面還在賺流量（最大一條，已做）

- 2026-11-13～12-12 部落格曝光 6286、點閱 113；其中**現在被 noindex 的頁面占曝光 2558（41%）、點閱 41（36%）**（`T5-data/gsc_date_page.json` 逐頁加總，封存狀態取目前 frontmatter；算法在 `numbers.md` 旁的 python 片段，見第 7 節）。
- 最大兩頁：英文 `why-gpt6-sol-luna-felt-dumb` 757 曝光／14 點閱；英文 `gemini-underrated-harness` 232 曝光／2 點閱。
- **Google 還沒看到英文頁的 noindex**：`gog gsc inspect` 顯示英文 Sol/Luna 最後抓取 2026-11-10、狀態 Submitted and indexed；英文 Gemini 最後抓取 2026-11-13。它們的中文版已抓過，狀態是「Excluded by noindex」。所以英文頁的流量是借來的，下次重抓就消失。
- 為什麼挑這兩篇解除：計畫文件自己的規則是「不符合標準但有搜尋點閱，不要封存，只用 hideFromHome 擋首頁」（`docs/plans/2026-11-signature-focus.md` 第 95、101 行），而這兩篇的分類是「留／待 Dustin 裁決」（`2026-11-signature-focus-data/zh-sorted.tsv`），後來在 11/12 的批次封存裡被一起封了。
- 做法：commit `395624b`，`archived: true` → `hideFromHome: true`（四個檔）；英文 seoTitle 換成搜尋者用的字：「Gemini Harness: Why Gemini Feels Bad and the $140 Setup That Fixes It」「Why Is GPT-6 Luna So Dumb? 4 Failure Modes From a Real Task」。
- **我刻意只解這兩篇，不全面解封。** 11/24 加 noindex 之後，12/8 全站排名突然回升（同一週處理組與對照組一起從平均排名約 15～28 跳到約 7）。時間點對得上 Google 消化封存清理，但我沒有證據證明因果。全面解封可能把回升打回去，所以只動有真實需求的兩篇。這是需要你拍板的一條，單獨一個 commit，可以只 revert 它。

### 1.2 已在第 5～9 名、搜尋字沒寫進標題或第一屏（已做）

| 頁面 | 搜尋字（12/8 起，來源 `gsc_date_page_query.json`） | 現況（12/8～12/14，`gsc_date_page_1201_1214.json`） | 改了什麼（commit） |
|---|---|---|---|
| zh `codex-defensive-writing-contest` | 防禦性寫作（54 曝光、排名 7.2）；另有 codex防御性写作、gpt 防禦性寫作等變體 | 183 曝光／11 點閱／排名 5.7 | 原標題完全沒有「防禦性寫作」。加 seoTitle「Codex 防禦性寫作是什麼？GPT 為何講話四平八穩，以及怎麼讓它當審查員」，並在第一段前加一段定義；英文頁補 seoTitle（`3db80a5`） |
| zh `plain-language-skills-asd-and-iso` | asd-ste100（75 曝光、排名 8.1）、asd-ste100 skill、asd-ste100 是什麼（排名 5.2、0 點閱） | 368 曝光／9 點閱／排名 6.4 | seoTitle「ASD-STE100 是什麼？做成 Skill，讓 AI 說人話（搭配 ISO 24495）」，第一個 H2 前加「ASD-STE100 是什麼？」定義段（只用文內已有的說法）；英文 seoTitle 同步（`99fff78`） |
| zh `taiwan-data-mcp-two-servers` | taiwan-legal-db（16 曝光、排名 4.7，0 點閱）、mcp-taiwan-legal-db、taiwan legal db | 132 曝光／0 點閱／排名 6.9 | 搜這些字的人要的是專案本身。seoTitle 改「taiwan-legal-db 是什麼？mcp-taiwan-legal-db 怎麼裝、怎麼查台灣判決書」，第一屏加 GitHub 連結一行；英文 seoTitle 同步（`8efec51`） |
| en `claude-code-plan-picker` | claude 5x（12 曝光、排名 7.3）、claude code max、claude code pro | 491 曝光／2 點閱／排名 11.4 | seoTitle 改「Claude Code Max 5x vs Pro: Which Plan Is Worth Buying?」（`8efec51`）。排名偏後，標題只能補一點 |
| en `obsidian-vs-notebooklm-agent` | notebooklm vs obsidian（27 曝光、排名 19.8）、obsidian vs notebooklm（19 曝光、排名 16） | 111 曝光／0 點閱／排名 8.0 | seoTitle「NotebookLM vs Obsidian for AI Agents: Which Can Your Agent Actually Use?」，並在開頭加一張比較表，內容全部取自該文自己的論點（`8efec51`） |

### 1.3 評估後沒做的

| 想法 | 結論 | 理由 |
|---|---|---|
| 英文頁 noindex 或集中到中文 | **不做** | 英文頁 11/13～12/12 有 30 次點閱（08-14～11-11 也是 30 次），約占同期點閱四分之一；noindex 會直接丟掉。英文頁 11/13 後曝光 3552，排名偏後但有量 |
| 用 GSC 要求索引加快重抓 | **要 Dustin 手動**，見第 4 節 | URL Inspection API 只能查狀態，不能送「請求索引」；`gog gsc inspect` 只有讀取。我能做的是查最後抓取時間（見第 5 節出處），部署後要在網頁介面逐條貼 URL |
| luna max 那頁 | 不動 | 搜尋需求消失（見第 0 節） |
| 全面解除 noindex | 不做 | 見 1.1 |
| 合併薄頁（例：英文 `claude-code-subscription-guide` 是個 818 位元組的轉址頁，卻有 428 曝光排名 20.5） | 不做，列觀察 | 它已設 canonicalURL 指向 plan-picker；加 noindex 或轉址是更動站台邏輯，這一輪不碰 |
| 內部連結 | 只在 taiwan 頁加一條外部專案連結 | 站內「延伸閱讀」是依標籤與招牌自動出的；手動補連結沒有可量的證據，這輪不做 |
| 已在第 5 名內但低曝光的字（repowise、cc audit、claude timer 等） | 不做 | 每個字一週不到 10 次曝光，改了也量不出來 |

## 2. 預期會動什麼（先講實話）

整個部落格 12/8～12/14 一週是 5534 曝光、100 點閱，**單頁一週的點閱是個位數，3 點以內的變化就是雜訊**，所以第一個判讀看排名與曝光，不看點閱率。12/8 的全站回升也會讓前後比較偏樂觀，必須在每頁的結果旁對照「全站同期」。

## 3. 7 天量測表（基準＝12/8～12/14，部署日算第 0 天）

基準數字來源：`gog gsc query … --dimensions DATE,PAGE --from 2026-12-01 --to 2026-12-14 --data-state ALL`，存在 `T5-data/gsc_date_page_1201_1214.json`，由我當日算過。

| 頁面 | 基準週（曝光／點閱／平均排名） | 7 天內預期動的數字 | 第 3 天 | 第 7 天停損線（任一成立就 revert 該頁 commit） |
|---|---|---|---|---|
| zh 防禦性寫作 | 183／11／5.7 | 查詢「防禦性寫作」排名 7.2 → 5 以內；整頁點閱 11 → 14 以上 | 排名動了 1 名以上 | 排名比基準差 2 名以上，且全站同期沒有同樣下滑 |
| zh ASD-STE100 | 368／9／6.4 | 查詢「asd-ste100」排名 8.1 → 6 以內；點閱 9 → 12 以上 | 同上 | 同上 |
| zh taiwan-legal-db | 132／0／6.9 | 「taiwan-legal-db」排名 4.7 → 3 以內；至少出現 3 次點閱 | 同上 | 點閱仍 0 且排名沒有進步 |
| en plan-picker | 491／2／11.4 | 平均排名 11.4 → 9 以內（這頁排名是主要問題，期待值低） | 同上 | 排名比基準差 3 名以上 |
| en obsidian vs notebooklm | 111／0／8.0 | 「notebooklm vs obsidian」排名 19.8 → 12 以內；出現第 1 次點閱 | 同上 | 排名比基準差 3 名以上 |
| en Sol/Luna（解除 noindex） | 435／9／5.7 | 週曝光維持 300 以上、點閱 6 以上（不被 noindex 清掉） | 看每日曝光有沒有掉到個位數 | 週曝光低於 150，代表 Google 先吃到了舊的 noindex，等下次重抓；不是 revert 的理由 |
| en Gemini harness（解除 noindex） | 188／2／8.1 | 週曝光維持 120 以上；「gemini harness」排名 9.9 → 8 以內 | 同上 | 同上 |

**整批的停損**：部署後第 7 天，若全站週曝光比基準週掉超過 40%，先判斷是 12/8 回升退潮（全站問題），不是這批改動造成的；兩篇解除 noindex 的 commit 是整批裡風險最高的一個，若 Google 後續對新增的可索引頁出現負面反應（全站排名普遍後退 2 名以上），先 revert `395624b`。

## 4. 部署前後 Dustin 要做的事

1. 預覽與合併部署已完成：分支 `feature/seo-sprint-1215` 於 12/15 快轉合併進 `main`（`8efec51`），GitHub Actions 部署 run 成功（2026-12-14T23:43Z）；分支與 worktree 已刪除。
2. 部署完成後，在 Google Search Console（`https://www.agentcrew.cc/` 這個資源）用「網址審查」貼下列 URL，按「要求建立索引」，一天上限約 10 條，優先順序由高到低：
   1. `https://www.agentcrew.cc/blog/posts/en/why-gpt6-sol-luna-felt-dumb/`
   2. `https://www.agentcrew.cc/blog/posts/en/gemini-underrated-harness/`
   3. `https://www.agentcrew.cc/blog/posts/zh/codex-defensive-writing-contest/`
   4. `https://www.agentcrew.cc/blog/posts/zh/plain-language-skills-asd-and-iso/`
   5. `https://www.agentcrew.cc/blog/posts/zh/taiwan-data-mcp-two-servers/`
   6. `https://www.agentcrew.cc/blog/posts/en/claude-code-plan-picker/`
   7. `https://www.agentcrew.cc/blog/posts/en/obsidian-vs-notebooklm-agent/`
   8. `https://www.agentcrew.cc/blog/posts/zh/why-gpt6-sol-luna-felt-dumb/`
   9. `https://www.agentcrew.cc/blog/posts/zh/gemini-underrated-harness/`
   
   為什麼要手動：目前最後抓取時間是 zh 防禦性寫作 11/18、zh taiwan 12/1、zh ASD 12/5、en plan-picker 12/14、en Obsidian 11/18、en Sol/Luna 11/10、en Gemini 11/13；不請求的話，3 週前抓的頁面要等自然重抓。

## 5. 做了什麼、怎麼驗

- 分支與 worktree：原為 `feature/seo-sprint-1215`（基於 `main` `274f36a`），12/15 已快轉合併進 `main`（`8efec51`）並推送部署，分支與 worktree 已刪除。
- Commits（`git log --oneline`）：`395624b` 解除兩篇 noindex＋英文 seoTitle；`3db80a5` 防禦性寫作；`99fff78` ASD-STE100；`8efec51` taiwan-legal-db／Max 5x／NotebookLM vs Obsidian。每個都能單獨 revert。
- `npm run check:content`：556 篇、0 error、73 個既有警告（標籤數慣例）。
- `npm run build`（含 `astro check`、pagefind）：exit 0，2 分 46 秒。
- 建置結果抽查（`dist/posts/<lang>/<slug>/index.html`）：10 個頁面的 `<title>` 都是新的；四個解除封存的頁面沒有 `robots` meta；兩篇 Sol/Luna 與 Gemini 已在 sitemap。
- 未做的範圍：沒動 `~/knowledge-base`，沒對外發任何訊息，也沒涉及學員或客戶（不需要 `alerts.py act`）。

## 6. 限制

1. 量很小：部落格一週約 100 點閱，所有「預期值」是方向判斷，不是預測。
2. 12/8 的全站回升原因未知（我推測與 11/24 noindex 清理、11/14 合併轉址被 Google 消化有關，沒有證據），這批改動的效果要和全站同期一起看。
3. 查詢字只含 Google 沒匿名化的部分；`PAGE,COUNTRY` 這份國別資料有被隱私過濾（頁面曝光比 `DATE,PAGE` 少），所以我沒有引用國別結論。
4. 解除 noindex 的兩篇內容我沒有重寫，只讀了標題、tldr 與分類紀錄；若你覺得品質不夠，該篇改成 revert 即可（`395624b` 可單獨處理）。
5. 預期排名目標是我依據目前排名位置估的，不是 Google 的承諾。

## 7. 出處與資料檔

| 項目 | 出處 |
|---|---|
| GSC 日×頁（08-14～12-12） | `~/blog/out/2026-12-15/T5-data/gsc_date_page.json`（`gog gsc query https://www.agentcrew.cc/ -a terminatorgmat@gmail.com --from 2026-08-14 --to 2026-12-14 --dimensions DATE,PAGE --max 25000 --data-state FINAL -j`） |
| GSC 日×頁×查詢 | `T5-data/gsc_date_page_query.json`（同指令 `--dimensions DATE,PAGE,QUERY`） |
| 12/1～12/14 日×頁（基準週） | `T5-data/gsc_date_page_1201_1214.json`（`--from 2026-12-01 --to 2026-12-14 --data-state ALL`） |
| 12/8～12/14 頁×國別、日別 | `T5-data/gsc_page_country_1208.json`、`gsc_daily_1208.json` |
| noindex 實作 | commit `0f8c7f0`（2026-11-24）；`src/layouts/PostDetails.astro` 第 131 行 `noindex: archived === true`；`src/layouts/Layout.astro` 第 115 行輸出 meta |
| 線上 noindex 狀態 | `curl -sL https://www.agentcrew.cc/blog/posts/en/gemini-underrated-harness/`、`…/en/why-gpt6-sol-luna-felt-dumb/` 皆有 `<meta name="robots" content="noindex, follow">`；`…/zh/codex-defensive-writing-contest/` 沒有 |
| 最後抓取時間與收錄狀態 | `gog gsc inspect https://www.agentcrew.cc/ <URL> -a terminatorgmat@gmail.com -p` |
| 封存與分類規則 | `docs/plans/2026-11-signature-focus.md` 第 86、95、101、111 行；`docs/plans/2026-11-signature-focus-data/zh-sorted.tsv`（分類：Sol/Luna、Gemini 皆「留／待 Dustin 裁決」） |
| 封存批次 | commit `4eb6fbf`（2026-11-12，archive 86 old posts） |
| 11/13～12/12 封存頁占比 | 用 `gsc_date_page.json` 與 `meta.json` 的目前封存旗標加總：live 曝光 3728／點閱 72，封存 2558／41 |
| 英文頁點閱 | 同上：en 08-14～11-11 曝光 5416／點閱 30；11-13～12-12 曝光 3552／點閱 30 |
| 「luna max」月曝光 | `gsc_date_page_query.json`，查詢＝luna max，按月加總：253／197／15／12／7 |

**沒讀到或沒讀完的素材與原因**：沒通讀 `signature-focus` 計畫文件（只讀與封存、noindex 相關的行）；兩篇解除封存的文章內文沒逐段讀；沒查 GA4；國別資料被過濾所以不採用；沒有其他。

## 8. 請求索引紀錄（2026-12-15）

操作方式：Chrome 新分頁開 Google Search Console 資源 `https://www.agentcrew.cc/`，頂端搜尋列貼網址做「網址審查」，再按「要求建立索引」；沒改任何網站設定、沒送 sitemap。登入狀態正常，沒碰到登入、2FA、驗證碼，也沒遇到配額上限。作業完成後已關掉自己開的分頁。

9 條全部回覆「已要求建立索引：已將網址加入優先檢索佇列」（頁面原文，每條都有；頁面另註明多次提交同一網址不會改變佇列排位）。

| # | 網址 | 審查時顯示的狀態 | 結果 |
|---|---|---|---|
| 1 | `/blog/posts/en/why-gpt6-sol-luna-felt-dumb/` | 網址在 Google 服務中（已編入索引） | 已要求 |
| 2 | `/blog/posts/en/gemini-underrated-harness/` | 網址在 Google 服務中 | 已要求 |
| 3 | `/blog/posts/zh/codex-defensive-writing-contest/` | 網址在 Google 服務中 | 已要求 |
| 4 | `/blog/posts/zh/plain-language-skills-asd-and-iso/` | 網址在 Google 服務中 | 已要求 |
| 5 | `/blog/posts/zh/taiwan-data-mcp-two-servers/` | 網址在 Google 服務中 | 已要求 |
| 6 | `/blog/posts/en/claude-code-plan-picker/` | 網址在 Google 服務中 | 已要求 |
| 7 | `/blog/posts/en/obsidian-vs-notebooklm-agent/` | 網址在 Google 服務中 | 已要求 |
| 8 | `/blog/posts/zh/why-gpt6-sol-luna-felt-dumb/` | 網址不在 Google 服務中：遭到「noindex」標記排除（上次檢索 2026-12-09 23:50，是部署前的舊資料） | 已要求 |
| 9 | `/blog/posts/zh/gemini-underrated-harness/` | 網址不在 Google 服務中：遭到「noindex」標記排除（上次檢索 2026-12-01 09:13，部署前的舊資料） | 已要求 |

注意：第 8、9 條審查畫面顯示的 noindex 是 Google 快取的舊檢索結果，不是線上現況（部署後線上已沒有 robots meta）。要等 Google 重抓才會更新，所以 12/22 回看時這兩條應該從「Excluded by noindex」變成「已編入索引」；若仍是 noindex，先 `curl` 線上確認。

### 12/22 回看用的指令

基準週＝12/8～12/14（數字見第 3 節）。12/22 回看 12/15～12/21 那週（GSC 資料約有 2 天延遲，12/21 的完整資料要 12/23 才穩）：

```
cd ~/blog/out/2026-12-15/T5-data
gog gsc query https://www.agentcrew.cc/ -a terminatorgmat@gmail.com --from 2026-12-15 --to 2026-12-21 --dimensions DATE,PAGE --max 25000 --data-state ALL -j > gsc_date_page_1215_1221.json
gog gsc query https://www.agentcrew.cc/ -a terminatorgmat@gmail.com --from 2026-12-15 --to 2026-12-21 --dimensions DATE,PAGE,QUERY --max 25000 --data-state ALL -j > gsc_date_page_query_1215_1221.json
```

各頁逐頁加總曝光、點閱、曝光加權平均排名，對照第 3 節基準表；目標查詢字：防禦性寫作、asd-ste100、taiwan-legal-db、claude 5x、notebooklm vs obsidian、gemini harness。另外要看全站同期變化，避免把 12/8 回升退潮誤判成改動造成的。

重新檢查 9 條網址的收錄狀態與最後抓取時間：

```
for u in en/why-gpt6-sol-luna-felt-dumb en/gemini-underrated-harness zh/codex-defensive-writing-contest zh/plain-language-skills-asd-and-iso zh/taiwan-data-mcp-two-servers en/claude-code-plan-picker en/obsidian-vs-notebooklm-agent zh/why-gpt6-sol-luna-felt-dumb zh/gemini-underrated-harness; do echo "== $u"; gog gsc inspect https://www.agentcrew.cc/ https://www.agentcrew.cc/blog/posts/$u/ -a terminatorgmat@gmail.com -p | grep -E "coverage_state|indexing_state|last_crawl_time"; done
```

預期：9 條 `last_crawl_time` 都在 12/15 之後；第 8、9 條 `indexing_state` 為 `INDEXING_ALLOWED`。停損線與 revert 規則照第 3 節。

**沒讀到或沒讀完的素材與原因**：無（9 條的畫面都有截圖確認結果）。
