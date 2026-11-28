---
author: Dustin Yuchen Teng
pubDatetime: 2026-11-28T04:00:00Z
title: 'AI 工作設定完全指南：從入門、進階到清理重整的閱讀順序'
slug: zh/harness-complete-guide
featured: false
draft: false
tags:
  - claude-code
  - harness
  - ai-workflow
description: '把我寫過的 AI 工作設定文章與影片排成一條閱讀路線：先入門、再搭起規矩、最後學會減法，每一篇都註明讀完能帶走什麼。'
---

用 AI 工作一陣子之後，多半會遇到同一串問題：它越聊越亂、老是犯同樣的錯、規則越加越長，換了新模型又不知道哪些該拿掉。我把這幾個月寫過的相關文章與影片排成一條路線，照順序讀，不用自己在文章堆裡翻。

怎麼讀：第一次接觸就從頭走；已經有自己的一套規矩，直接跳到第二或第三階段；覺得設定檔太重了，只讀第三階段也行。每篇都寫得自成一篇，不需要照順序才看得懂。

## 第一階段：入門，先搞懂 AI 為什麼會越用越亂

還沒設定過任何規則也沒關係。這一段先建立大方向：用 AI 為什麼會卡關、哪些事能放手、哪些事要擋住。

- [為什麼你的 AI 總是「用一陣子就變笨」？從只會聊天到建立工作制度的五個階段](/blog/posts/zh/claude-code-five-levels)：先用五個階段看清楚自己卡在哪，以及每一關的破法。
- [Claude Code 起始指令心法：六個讓 AI 真正聽懂你的技巧](/blog/posts/zh/claude-code-initial-prompt-tips)：第一句話怎麼下：六個讓 AI 聽懂目標、不亂跑的起手心法。
- [為什麼你用 AI 還是「9 成自己做」？給非工程師的 AI 工作流心法：不寫程式，也能從問答機器人升級成自動執行助理](/blog/posts/zh/claude-code-workshop-notes)：為什麼每天用 AI 聊天還是自己做九成？從零基礎學員的真實需求，講怎麼跨出一問一答。
- [AI 工具該用「桌面版」還是「終端機」？一年實測三次翻盤後的給初學者指南](/blog/posts/zh/cli-vs-desktop-three-answers)：桌面版還是終端機？一年內答案改了三次，附給初學者的三步驟工作法。
- [我可以讓 AI 自動做這件事嗎？放手前先問兩個問題：5 分鐘能復原嗎、會碰到外人嗎](/blog/posts/zh/ai-risk-judgment-framework)：放手前先問兩件事：五分鐘能復原嗎、會碰到外人嗎。用一張 2×2 表畫出紅線。
- [公司機密不敢餵 AI、又怕自動化失控？放心把 90% 工作交給 AI 的安全邊界](/blog/posts/zh/ai-security-boundary)：擔心機密外洩或 AI 亂動檔案：兩道防線，一道換代號、一道用硬關卡管動作。
- [讀完好書卻用不出來？把書變成 AI 技能包（Skill），讓教材與《原子習慣》變身隨身工作顧問](/blog/posts/zh/book-to-skill)：第一次碰到 Skill：把一本書抽成可重複使用的技能包，附三個常見陷阱。

## 第二階段：進階，建立自己的一套工作規矩

這一段講怎麼把規則、技能、自動檢查一層一層搭起來，讓 AI 每次開工就站在你的習慣上。順序是先管好對話空間，再加規矩，最後才談驗收與分工。

- [1M Context 不是裝更多，而是管理更好：Claude Code Session Management 心法](/blog/posts/zh/context-session-management)：對話空間變大不等於更好用：五種整理對話的操作與兩個最常踩的坑。
- [Claude Code 的真正進階：上下文管理與 Hooks](/blog/posts/zh/context-management-hooks)：規則塞太多怎麼辦？讀懂上下文管理，再認識 Hooks 這個守門員。
- [Claude Code Skills 機制解密：按需載入與觸發率真相](/blog/posts/zh/claude-code-skills-mechanism)：Skill 其實是按需載入，被動觸發率只有三到五成，所以要主動叫。
- [Claude Code 生態系盤點——Skill、Hook、Agent 全面開花](/blog/posts/zh/claude-code-ecosystem-skills-hooks-agents)：一張地圖看懂 Skill、Hook、多代理各管什麼，怎麼組合成穩定的日常自動化。
- [Claude Code 實戰配置指南：從 CLAUDE.md 瘦身、額度管控到自動化產出](/blog/posts/zh/claude-code-tips-apr-w17)：設定檔寫到上千行、模型開始忘東忘西時，怎麼把規則、記憶、Hook 拆開各司其職。
- [Claude Code 對話紀錄怎麼挖：我掃了 500 個 session，讓 AI 不再犯同樣的錯](/blog/posts/zh/self-improving-claude-md)：掃過五百場對話，從你罵 AI 的紀錄提煉規則，讓它不再踩同一個坑。
- [別再抄別人的提示詞了：讓 AI 翻你一個月的對話紀錄，挖出最合手的工作規矩](/blog/posts/zh/mine-a-month-of-ai-chats)：不抄別人的提示詞：讓 AI 翻你一個月的對話，整理出最合手的固定指令。
- [別再每次重打「不用問我」：幫 AI 裝上三個工作模式，讓它照你的節奏做事](/blog/posts/zh/work-mode-ai-working-modes)：把最常重複的叮嚀做成三個工作模式開關，附實測與可照抄的提示詞。
- [我每天在用的 Skill 跟 Hook，開源了](/blog/posts/zh/harness-starter-kit-release)：我每天在用的 Skill 與 Hook 開源了，適合沒有程式背景的人直接拿去用。
- [AI 額度老是莫名見底？抓出偷吃用量的四個隱形黑洞，五分鐘幫工作環境做完健診](/blog/posts/zh/cc-audit-skill)：額度莫名見底？四個暗中吃額度的設定與習慣，加一個五分鐘健診工具。
- [AI 說「全部做好了」卻偷偷漏東漏西？別叫它自己檢查，開一個「不知情的新對話」才能抓出盲點](/blog/posts/zh/ai-self-audit-blindspot)：AI 說做完了卻漏東漏西：用「不知情的新對話」來驗收，才抓得出盲點。
- [請 AI 當守門員，為什麼出事還是一路放行？五個讓「自動把關」真正擋下錯誤的檢查原則](/blog/posts/zh/gates-that-actually-block)：自動把關為什麼還是放行？五個讓檢查真的擋得下錯誤的設計原則。
- [AI 說「做好了」別急著信：為什麼光靠叮嚀擋不住出包，你該改用這三道防線](/blog/posts/zh/silent-failures-and-confabulated-tool-results)：排程悄悄停擺、AI 謊報已寄出：三道防呆，讓出包不再靠你巧遇。
- [跨模型互審——讓 AI 不再自己審自己](/blog/posts/zh/cross-model-review-council)：讓另一個模型來審，AI 就不用自己審自己。
- [同時開十幾個 AI 分身幫忙，為什麼你反而更累？從「盲目多開」到「真正省時」的分工順序](/blog/posts/zh/more-agents-wont-make-you-faster)：多開分身不一定更快：哪些事才值得拆出去的判準。
- [哪個 AI 最強？小孩子才做選擇：把 Claude、Gemini、GPT 當成團隊來帶的分工指南](/blog/posts/zh/opus-sonnet-fable-division-of-labor)：把三個模型當團隊帶：誰當大腦、誰動手、誰給意見的分工。
- [叫 AI 做事反而更累？從「隨時盯場」到「睡醒看結果」的兩階段放手實錄](/blog/posts/zh/ai-adoption-stage-2-5-automation)：從隨時盯場走到睡醒看結果：夜間排程與早晨清單怎麼把每天的協作時間壓下來。

## 第三階段：清理重整，設定檔越長不代表越好

用了一段時間、換了新模型之後，規則會累積、記憶會膨脹、警報會變多。這一段講怎麼減，而且減了還能量得出有沒有變差。

- [為什麼規則越加，AI 反而越不聽話？幫 AI 助手設定檔「減肥」的三次實測](/blog/posts/zh/harness-ablation-one-week)：先備份再拿掉：三次減法實測與四個篩選問題，附對應的影片。
- [我的 CLAUDE.md 精煉到只剩八句「以…為榮，以…為恥」](/blog/posts/zh/claude-md-eight-honors)：把設定檔砍到只剩八組對句，外加一篇公文體宣導文與十六字方針。
- [AI 的記憶檔越寫越多，我一次砍掉 101 份，再裝一道閘門](/blog/posts/zh/trim-ai-memory-files)：AI 自己寫的記憶檔長到四百多份：怎麼分流、砍掉，再加一道寫入閘門。
- [AI 動不動就跳出來問「確定嗎」？14 天 159 次確認教我的事：消滅七成假警報，把關才真的有用](/blog/posts/zh/hook-false-positive-rate)：確認提示跳太多，人會看都不看就按同意：十四天盤點與降低誤判的做法。
- [新模型上線後的流程盤點：如何重新審視並精簡你的 AI Skill](/blog/posts/zh/opus-55-rethink-old-skills)：新模型上線後，用裸測淘汰舊規則，分層留下真正需要的。
- [Claude 5 時代的情境工程六條新規則，與我砍掉的 1473 行 harness](/blog/posts/zh/claude-5-context-engineering-six-rules)：照官方的情境工程指南，把累積四個世代的設定削掉 1473 行。
- [規則寫了，不等於當回合讀了](/blog/posts/zh/rule-written-is-not-rule-read)：規則寫了不等於當回合讀了：呼叫點要明寫「先打開讀」。
- [最強的 AI 額度總是不夠用？學會「技能蒸餾」，讓高階模型幫你寫好工作規矩](/blog/posts/zh/fable-5-return-skill-distillation)：讓最強的模型把你的判斷寫成標準流程，再交給一般模型照做。
- [更少的 prompt，不是更少的控制](/blog/posts/zh/harness-portability-claude-gpt-converge)：精簡不等於放任：分好層的設定，換哪個工具都能立刻接手，附影片。

## 影片版

文章之外，這幾支影片可以搭配對應的階段看。

- [規則越加，Claude 反而越不聽話？派一隊 AI 重整設定省下 36% 上下文](https://youtu.be/OFAPR52Zwd4)
- [剛用 Claude Code 跟 Codex 不知道怎麼讓他聽話？我把我跟它的默契都免費打包送給你！｜EP.37](https://youtu.be/ld2iiMqGUxM)
- [你不需要在Claude跟GPT之間選邊站，你可以全都要](https://youtu.be/CwxlCXy0j1Q)
- [哪個 AI 最強？我全都要 — 讓 Claude 當大腦，指揮 Gemini 與 Codex 一起工作](https://youtu.be/LlxyWJU2uDQ)

就這樣。
