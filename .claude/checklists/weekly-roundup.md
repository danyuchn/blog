# 週報執行清單（blog 端）

範圍：**社群匯出素材到手之後 → 等待使用者 commit 指令為止**。
上游步驟（素材盤點四來源、YouTube 掃描時機、匯出申請）屬 `~/knowledge-base/000-routines.md`，不在本清單重複——knowledge-base 未掛載時提醒使用者。

每週照順序打勾。每步附「怎麼驗證」與「失敗時對策」。

## 1. 分類

- [ ] **Threads 文章與留言：跑 API 匯出，不再手動申請 Meta 匯出**：`python3 ~/.claude/skills/social-promo/scripts/threads_export.py`（起點預設為 KB 最近一條已勾的週例行 Blog ✅ 日期，`--since YYYY-MM-DD` 可覆寫；輸出 `~/.claude/state/threads-export/<今天>.md`，含文章、留言與其回覆的原文）。**讀完每則再判斷**，沒讀完不得判「不開新稿」。
- [ ] （僅 IG 貼文需要時）跑 `scripts/classify_posts.py`（讀 `/tmp/ig_export`，輸出 `scripts/classified_posts.json`）。
  - 失敗對策：無 IG `posts_1.json`（只有 Threads）會報錯 → 跳過腳本，為當週日期範圍寫一次性分類 snippet，不要為單次案例改腳本。
  - Meta 匯出編碼：文字是 latin-1 包 UTF-8，逐欄 `s.encode('latin-1').decode('utf-8')` 修正。
- [ ] **與上週 micro-notes 去重**：匯出視窗頭一兩天的貼文常已收進上週週報，逐條對照上週區段剔除（W25 實例：兩則 Fable 貼文已在 W24 文章中）。

## 2. 聚類提案

- [ ] **每則貼文三選一**：開新文、併入既有文、進 micro-notes；沒讀完匯出不得判「不開新稿」（Dustin 2026-11-07）。
- [ ] **只出有價值的文章，不追篇數**（Dustin 2026-11-12）：開新文的門檻是陌生讀者讀完能帶走一個做法、判準或觀點；只有展示、時事梗、素材薄到撐不起一篇的，改併入或進碎念。
- [ ] **每週最多新上 3 篇中文文章，不整批推；微筆記先併進既有文章不另開新頁**（理由：2026-08～10 Google 三次整批降排中文部落格，疑似大量產製訊號；Dustin 2026-11-14）。超過的留下週。
- [ ] 聚類後向使用者提案（全跑 vs Top N）。
- [ ] **必須明說每個未選篇章的去處**（micro-notes / 留下週 / 棄寫）——漏說會導致使用者事後追問、補開重做（歷史上發生過 build 跑兩次）。

## 3. 寫作（zh 先行）

- [ ] 每篇從 `.claude/templates/article.md` 起手，遵守 `.claude/specs/article-spec.md`。
- [ ] 寫手一律是 agy，不派 Sonnet：順序照 write-brief.md 的部落格那條：一次寫成大膽、白話、非技術版；新文走 `ext-run --kind write`（寫作模型由 ext-run 決定，失敗自動退備援），brief 照 `~/.claude/skills/subagent-dispatch/references/write-brief.md` 骨架（讀者目標＋自由重寫＋只守事實底線，不加語氣限制）；併入與翻譯照 `.claude/templates/fanout-writer-prompt.md`。都改 scratchpad 複本；**派工前 working tree 清乾淨、圖片由主對話先複製**。主對話不親自寫內文。（Dustin 2026-11-12 W47 核准定案）
- [ ] 回收：只驗事實不改句子；照檔尾出處表核對引號原話與數字，素材沒有的論點、誇飾、內部代號列出退回寫作模型改（模板 Prompt A 收件段）。

## 4. 翻譯與去 AI 腔

- [ ] en 版檔名與 zh 完全相同、段落一一對應。
- [ ] en 由 agy 讀 `~/.claude/skills/humanizer/SKILL.md` 去 AI 腔（Prompt A 第 3 步）；主對話抽查口語、粗話沒被潤掉。

## 5. Micro-notes 維護（規格：`.claude/specs/micro-notes-spec.md`）

- [ ] 新碎念分流：有可複用洞見 → live；純反應/玩笑 → 2026-archive；短暫感想、猜測、時事梗不收錄。
- [ ] **併入掃描每週都跑，不等超過上限**：`semantic_dedup.py --micro --threshold 0.78`，逐條看碎念（含本週剛新增的）能否併進既有文章或本週新文，能併就併、併後從碎念刪除。高分但只是「都在講 Claude」的不算。
- [ ] **併入＝整篇重寫**（Dustin 2026-11-12）：舊文全文＋新素材交 `ext-run --kind write` 用模板 Prompt B 重寫整篇，zh 驗過再全新翻 en；不是在原文插段落。
- [ ] live 檔 ≤35 條；超過就聚類抽取成文（要有清楚觀點或具體讀者問題；同主題 3+ 條只是提醒，不是門檻）或搬 archive，被吸收條目 zh/en 都刪。
- [ ] zh/en 條目數、順序完全同步。

## 6. 驗證（全綠才算完成）

- [ ] `npm run check:content` — 0 error。有 error 逐條修，不得跳過。
- [ ] `npm run check:private` — 0 hits。命中就把真名改成角色描述（zh／en 與自首註解都要改）；本週新接觸的客戶或學員若不在名單，先補進 `~/knowledge-base/reference/data/blog-private-names.txt` 再跑。
- [ ] `npm run build` — astro check + build + pagefind 全過。
- [ ] `npm run dev` 抽查：新文章出現在首頁列表、翻譯連結（Read in English / 閱讀中文版）正常、圖片正常顯示。
  - 翻譯連結沒出現的第一嫌疑：pubDatetime 是未來時間被 postFilter 過濾（article-spec 陷阱 1）。
  - 出現假 duplicate-id 警告：清 `.astro/` 目錄。

## 7. 收尾

- [ ] **週五寫完草稿（或決定本週不開新文）後啟動電子報預組稿**：背景執行 `~/.claude/automation/newsletter-predraft.sh`。電子報要讀本週新文，所以排在寫稿之後；沒跑的話隔天晨報補跑。
- [ ] 向使用者回報：本週篇數、micro-notes 增刪、build 頁數、驗證證據（check:content 與 build 輸出）。
- [ ] **停在這裡等指令**：使用者明說「commit」/「commit & push」才動 git。commit 逐檔 `git add <path>`，禁 `git add -A`。
- [ ] commit 後更新 memory（MEMORY.md 的週報里程碑一行）。
