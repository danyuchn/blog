# Content Workflow（入口文檔）

本檔是內容產出的流程入口。**規格細節不在本檔**——寫作前先讀對應 spec，起手一律用 template，收尾一律跑 validator。
（本檔與 `.codex/content-workflow.md` 為刻意維護的雙份，必須逐字節相同；`npm run check:content` 會驗證。）

## 文件地圖

| 需求 | 讀哪裡 |
|---|---|
| 寫/改任何文章（frontmatter、檔名、圖片、embed、寫作原則、voice） | `.claude/specs/article-spec.md` |
| 維護碎念三檔（上限、配對、抽取） | `.claude/specs/micro-notes-spec.md` |
| 選 tag / 新增 tag | `.claude/specs/tags.md`（白名單，CI 強制） |
| 新文章起手 | 複製 `.claude/templates/article.md` |
| 原創技術分享文（自己做的工具／流程的痛點、實測、提示詞、附錄） | `.claude/specs/tech-share-post-spec.md`＋`.claude/skills/tech-share-post/SKILL.md` |
| 課後回顧文（備課做法＋課上帶學員做的方法） | `.claude/specs/class-review-post-spec.md` |
| 寫稿、併入既有文章（整篇重寫）、拼接審查（agy 寫、主對話驗） | `.claude/templates/fanout-writer-prompt.md`（Prompt A／B／C＋驗收 checklist） |
| 每週週報全流程 | `.claude/checklists/weekly-roundup.md` |
| 機器驗證 | `npm run check:content`（CI blocking；錯誤訊息會指回對應 spec） |
| 品牌調性 / 讀者輪廓 | `.impeccable.md` |
| 文檔結構／命名的機器檢查 | `.doc-structure.yaml`（`doc-structure-lint.py` 讀它；規則說明見檔內註解） |

## 社群匯入七步驟

1. **Extract & Classify**：`scripts/classify_posts.py`（Gemini 分類，30 則/批，輸出 gitignored 的 `scripts/classified_posts.json`）。
   - Meta 匯出編碼、Threads-only 匯出、與上週 micro-notes 去重：細節與失敗對策見 `.claude/checklists/weekly-roundup.md` §1。
2. **Aggregate**：聚類提案。**提案分批（全跑 vs Top N）時必說每個未選篇章的去處**（micro-notes / 留下週 / 棄寫），否則會補開重做。
3. **Write**：`ext-run --kind write`（寫作模型由 ext-run 決定、失敗自動退備援，取代 Sonnet 寫手）照模板 Prompt A 從素材一次寫成 zh 大膽、白話、非技術版（技術名詞移附錄或刪），主對話只備料、寫 brief、做基礎核實，不另跑 polish，驗過就進翻譯（順序 SSOT：`~/.claude/skills/subagent-dispatch/references/write-brief.md`）。
4. **Translate**：同一個 agy 工作接著翻 en，檔名與 zh 完全相同。
5. **Humanize**：agy 讀 `~/.claude/skills/humanizer/SKILL.md` 把 en 過一次去 AI 腔（Prompt A 第 3 步）。**例外**：原創技術分享文（`tech-share-post-spec.md`）的 en 版以 agy 翻譯＋核對數字、引言、程式碼為準，不另跑 humanizer。
6. **Build & Verify**：`npm run check:content` → `npm run build` → `npm run dev` 抽查。
7. **Deploy**：停下等使用者明說「commit & push」。

## 圖卡（IG 輪播）匯入

圖片複製到 `public/assets/posts/<slug-basename>/` → Read 工具直接 OCR 圖片 → 以圖片內容為主要素材寫成完整文章 → 嵌入原圖（路徑與命名規則見 article-spec）。

## Fan-out 寫作協議

寫稿、改稿、併入、翻譯、去 AI 腔一律交給 agy（經 `~/.claude/scripts/ext-run`），Claude 主對話只派工與驗收、不親自寫內文。prompt 一律由 `.claude/templates/fanout-writer-prompt.md` 生成，不可自行簡化。四條鐵則（事故驅動，模板內有完整版）：

- **agy 只改 scratchpad 複本**，驗收通過才由主對話拷回 repo。
- **併入既有文章＝整篇重寫**：舊文全文＋新素材交寫作模型用 Prompt B 重寫整篇，不在原文插段落、不在文末加節（規則見 article-spec「併入既有文章」）。

- **忠實度自首清單**：每個寫手必回報「新增非原文句子」逐句清單，主對話逐句裁決——比盲讀全篇快且不漏。
- **派工前 working tree 清乾淨、圖片主對話先複製**。
- **收尾 commit 主對話自己做**：逐檔 `git add <path>`，禁 `git add -A`，等使用者指令。

## 語意去重工具

`scripts/semantic_dedup.py`：`gemini-embedding-2` 對全部文章（`--micro` 含碎念條目）做語意向量，列近重複對。
- 跑法：`uv run scripts/semantic_dedup.py --micro --threshold 0.78 --json /tmp/blog_dedup.json`。`GEMINI_API_KEY` 已在 shell 環境，Bash 直接跑即可；不要去讀 `~/.credentials`（hook 會擋）。**一定要帶 `--json`**：終端只印前段，前段全是文章對文章，碎念配對要從 JSON 篩 `ai-micro-notes` 才看得到。
- 判讀：**高相似 ≠ 該合併**。同主題不同角度、或時間軸上的觀點演進，保留比合併更有資訊量；published URL 無 redirect，真要合併才動。

## YouTube 來源澄清（自家上架 vs 訂閱）

週報「本週 YouTube 新增影片」預設指 **AgentCrew Academy 自家上架**（`playlistItems` API 抓 uploads playlist）。「訂閱頻道的新片」（`subscriptions` API，`scripts/youtube_weekly_scan.py`）是另一用途，需明確要求。上游盤點流程見 `~/knowledge-base/000-routines.md`。
