---
name: StoryLang 故事書提示詞
description: 請 LLM 寫故事書並產生 StoryLang 設定檔的提示詞
icon: prompt
tags: [Prompt, LLM]
catalog: Vibe
url: https://github.com/mirumodapon/story-lang/blob/main/docs/llm-prompt.md
---

## 簡介

[StoryLang](https://github.com/mirumodapon/story-lang) 是用故事書學語言的網站：故事用母語寫成，其中一部分詞彙被換成要學的語言，滑鼠移到單字上就能看到讀音、詞性、意思和例句。

這份提示詞貼給 Claude、ChatGPT 等 LLM，就能請它寫一本新故事並產生設定檔，或替現有的原文產生設定檔。內容依照 StoryLang 驗證設定檔與比對詞彙的規則撰寫，產生的資料夾放進 `stories/` 就能直接閱讀。

## 使用方式

1. 複製提示詞，填好最後「任務」區塊的欄位
2. 把 LLM 產生的 `story.json` 與 `story.md` 放進 `stories/<資料夾名稱>/`
3. 執行 `pnpm dev`，沒有出現 `[stories] skipped` 警告就代表設定檔通過驗證
