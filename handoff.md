# 小朋友英文大冒險 — Handoff 文件

> 三層結構：開工只讀「最新交接」；骨幹段落只增修不追加；歷史在 `handoff-archive.md`。
> 最後更新：2026-12-03

---

## 🔄 最新交接（2026-12-03 深夜收工）

**上次做完什麼**
- 再補 37 個英檢兒童字，之後刪掉重複的 baby，現在共 **1086 字**（L1 211）。
- 存檔保護：學完一組字就記錄、請瀏覽器保留資料、「📲 放到手機桌面」（manifest＋圖示）、一鍵備份到 LINE（存檔檔案）＋首頁每 7 天提醒、從備份檔還原。Android 已實測：安裝成功、三位玩家進度都在、傳到 LINE 聊天室成功。
- 健檢：修了第 1（handoff 數字同步）、3（刪死碼 137 行＋舊的全域解鎖紀錄）、4（刪重複 baby，繼續舊局時會濾掉已刪的字）項。
- 給了 Chi 一段交接文字，讓九九乘法挑戰賽專案也做安裝到桌面＋LINE 備份。

**討論脈絡（裁定與理由）**
- its、last、coke、UK、USA、PE 不收（Chi：難做成單字卡）。
- 存檔碼要手動複製、容易忘 → Chi 否決當主要方案；雲端同步目前不需要（不換手機）、維護成本高 → 不做。
- 備份傳「檔案」不傳文字：存檔碼會變很長，LINE 文字可能超過上限。LINE 的「Keep」收不了檔案，要傳到聊天室。
- 「學過」改成每組測驗做完就算（Chi 要的「玩到一半離開不白玩」）。

**等拍板與等驗收**
- 健檢第 2 項：「已學 X／總數」只算 L1，Chi 要選 **A 全部 1086 字**（建議）或 **B 只算已解鎖關卡**。
- 健檢第 5 項：`工作流程筆記.md` 過時，刪或改寫。
- 驗收清單：Android 從備份檔還原一次；iPhone 的安裝＋搬存檔還沒人測。
- ⚠️ 這次收工的 3 筆健檢 commit 有 push（見下一步），手機桌面 App 要等約 10 分鐘才會換新版。

**下一步第一件**
- 問 Chi 第 2 項選 A 還是 B，做完照 `rules/04` 驗證；畫面上三處（首頁、學習紀錄、遊戲中心）改用同一個算法。

---

## 專案基本資訊

| 項目 | 內容 |
|------|------|
| 唯一檔案 | `C:\Users\Chi\Desktop\AI專案\小朋友英文大冒險\index.html` |
| 本機伺服器 | `http://localhost:3000`（.claude/launch.json 已設定） |
| 語言 | 單檔 HTML + CSS + JavaScript（無框架、無 npm） |
| 總行數 | ~8900 行（2026-12-03） |
| 開發者 | Chi（程式新手，繁體中文溝通） |
| GitHub repo | `https://github.com/elain-chi/englishwords-adventure` |
| 公開網址 | `https://elain-chi.github.io/englishwords-adventure/` |
| 部署方式 | GitHub Pages，main branch 自動部署，push 後幾分鐘生效 |

---

## 目前進度（每次存檔補一行里程碑）

- 2026-05 L1 單字庫 175 字、地圖格子玩法、斧頭系統、寵物養成、遊戲中心完成
- 2026-09-12 保險自動存檔；L2 單字庫 143 字；建立依關卡分流的單字池
- 2026-12-03 整理未追蹤檔案（`.gitignore`）
- 2026-12-03 L3 單字庫 156 字；修好 L2／L3 卡片與解鎖條件；測驗錯誤選項改本關為主（別關約 2%）
- 2026-12-03 L4 單字庫 146 字；選關畫面 6 張卡片；新增 `tools/build-level.js`
- 2026-12-03 L5 146 字、L6 118 字，6 級完成；填空題挖空規則改善；修 7 句挖不到空格的舊例句
- 2026-12-03 比對英檢兒童字彙與國小字表，補 166 字（共 1050 字），英檢涵蓋率 78% → 93%
- 2026-12-03 再補 37 個英檢兒童字（L1 9、L2 10、L3 9、L4 9，共 1087 字）；its、last、coke、UK、USA、PE 依 Chi 指示不收
- 2026-12-03 存檔保護：學完一組字就記錄、請瀏覽器保留資料、「放到手機桌面」教學＋圖示（manifest.json）、一鍵備份到 LINE（存檔檔案）＋首頁定期提醒、從備份檔還原
- 2026-12-03 Android 實測：安裝到桌面、備份到 LINE 聊天室都成功；說明改成「不要選 LINE 的 Keep」
- 2026-12-03 健檢修正：handoff 數字同步、刪死碼 137 行、刪重複 baby（共 1086 字）；繼續舊局時會濾掉已刪除的單字
- 2026-12-04 健檢第 2 項：「已學 X／總數」三處改用共用算法 `getLearnedProgress()`，總數＝全部 1086 字

---

## 關鍵規則（會影響內容或計算，改之前先看）

- **關卡解鎖**：上一關的單字**全部**學過才解鎖下一關，唯一判斷在 `_updateUnlockedLevels(profile)`（關卡清單 `LATER_LEVELS` 2～6）。已經解鎖的不會被收回；之後補字進某一關，還沒解鎖下一關的玩家要連新字也學完。
- **什麼時候算「學過」（2026-12-03 改）**：每組字的學習測驗做完（`quizComplete()` → `_recordLearnedGroup()`）就記進 `profile.learnedWordIds`，不用等打完魔王；所以中途離開也算數，解鎖下一關也可能在一局中途就達成。「完成局數」和學習紀錄的每局明細仍然只在打贏魔王時記。複習模式不記。
- **存檔與備份（2026-12-03）**：存檔在瀏覽器 localStorage（`englishAdventure_progress`／`_session`）。iPhone 從桌面圖示打開跟 Safari 是**兩份分開的存檔**，要用備份檔搬。備份檔＝「全員存檔碼」存成 `english-adventure-save-日期.txt`，還原走原本的 `importSaveCode()`（會取代全部玩家）。備份提醒天數預設 7 天（`BACKUP_REMIND_DAYS_DEFAULT`），**畫面入口：遊戲中心 → 💾 備份存檔 →「首頁提醒我備份」**；最後備份時間、提醒天數、「明天再說」存在 localStorage 另外的 key，不進存檔碼。
- **「已學 X／總數」（2026-12-04，Chi 選 A）**：全遊戲只用 `getLearnedProgress(profile)` 算（首頁玩家按鈕、過關畫面、家長學習紀錄三處共用）。總數＝全部 6 關的字（現在 1086）；已學只算單字庫裡有的字（自訂單字、已刪除的舊字不算），所以不會超過總數。過關畫面全部學完時顯示「🎊 全部單字都學完了！」（原本寫死「Level 2 解鎖！」）。
- **每局字數**：L1 每組 2 字、一局 8 字；L2 以上每組 3 字、一局 12 字。抽字時先抽「還沒學過」的字。
- **例句長度上限**：L1、L2 ≤5 字；L3 ≤6 字；L4 ≤7 字；L5、L6 ≤10 字（`tools/build-level.js` 會自動擋）。
- **填空題挖空**：一律用 `blankWordInSentence()`。4 個字母以上：開頭相同就挖；2～3 個字母：只挖「單字＋常見字尾」；1 個字母（I）：只挖完全相同的。結尾判斷用「後面不是字母」，Mr.、Mrs. 才挖得到。
- **不收的字**：冠詞 a、an、the；its、last、coke、UK、USA、PE（難做成單字卡，Chi 2026-12-03 決定不收）；kill、die、dead、smoke、stupid、cheat、fat、blind 這類不適合小朋友的字。
- **哪些檔案進 git**：`index.html`、`manifest.json`、`icon-192.png`、`icon-512.png`、`apple-touch-icon.png`、`tools/make-icons.js`（重畫圖示用）、`handoff*.md`、`tools/build-level.js`、`words_1200_raw.txt`、`.claude/launch.json`、`單字比對報告.md` 上傳；`素材參考/`（含下載的字表 PDF）、`.claude/settings.local.json` 不上傳（repo 是公開的）。
- **測驗錯誤選項規則（關鍵規則，2026-12-03 定）**：全遊戲 5 種題型（學習測驗、複習格、魔王戰、閃電回合、複習迷宮）統一呼叫 `pickWrongOptions(word, count)`。錯誤選項主要從「正確答案那一關」抽，每個錯誤選項有 `QUIZ_OTHER_LEVEL_RATE`（目前 0.02＝2%）機率改抽別關的字。Chi 要求別關的字**要在 3% 以下**，實測 2 萬題約 2.1%。同拼字的字不會同時出現。自訂單字算玩家目前這一關。（2026-12-03 之前是從所有關卡平均亂抽）
- 例句規則：**每句例句都要出現單字本身**（不能只有變化形，例如 teeth、babies），否則填空題挖不到空格。2026-12-03 已修好 L1、L2 的 7 句；補字後 L1～L6 共 2172 句全部挖得到（新補的 74 句另外用 `blankWordInSentence()` 逐句實測）
- 單字來源 `words_1200_raw.txt` 是 PDF 轉出來的，約 180 個字轉壞了（只剩編號或空白），挑字時要人工核對。要查完整字表改看 `素材參考/教育部1200字PDF/`（不在 git，換電腦要自己搬）或 `單字比對報告.md`

---

## 技術債

- [P3] 位置：`工作流程筆記.md`｜問題：內容過時（寫換電腦要手動複製 CLAUDE.md）｜建議：刪除或改寫｜記於 2026-12-03
- （2026-12-03 健檢已處理：刪重複 baby `L1_S1_013`、刪全域 `progress.unlockedLevels`、刪 6 個死碼函式／資料）

---

## 驗收清單（只留還沒驗的；AI 已用瀏覽器測過，等 Chi 用手機實際玩）

- [ ] 手機打開正式網址，舊玩家玩一局 L1，確認先學到新補的字（come、make、please…）
- [ ] 實際玩一局 L3～L6 各一次，看單字難度、例句、emoji 是否適合小朋友
- [ ] 挑戰格填空題遇到 I、in、Mr. 這類短字時，空格挖得正確
- [ ] 小手機（如 iPhone SE）選關後會自動捲到「出發」按鈕
- [x] Android 安裝到桌面成功（2026-12-03 Chi 實測）。坑：從 Google 搜尋點進去是 Chrome 小視窗（上方 ✕＋∨），拿到舊版又不能安裝 → 要先「使用 Chrome 瀏覽器開啟」，網址加 `?v=2` 避開舊暫存
- [ ] 從桌面圖示打開：全螢幕（沒有網址列）、原本的玩家都還在、字數顯示 /1086
- [x] Android 一鍵備份：傳到 LINE 聊天室（家人）成功收到 .txt（2026-12-03 Chi 實測）。坑：選 LINE 的「Keep」會跳 LINE 的「錯誤 無法正常執行！」→ 說明文字已改成「傳到聊天室、不要選 Keep」；遊戲無法得知 LINE 有沒有收成功，失敗時「上次備份」也會記成今天
- [ ] Android 從備份檔還原：LINE 檔案存到手機 →「📂 選擇備份檔」→ 還原成功
- [ ] iPhone：LINE 的備份檔存到「檔案」，再用「📂 選擇備份檔」還原成功（Safari 搬到桌面圖示就是這個流程）
- [ ] 一局只玩到一半就關掉，重新打開後首頁的「已學 X 字」有增加

---

## 未決事項

- 冠詞 a、an、the 目前刻意不收；英檢和國小字表都有，要不要用別的方式教（例如只放例句、不做單字卡）？

---

## 架構概覽

```
index.html
├── <style>          全部 CSS
├── <body>           多個 screen div（同時只顯示一個）
│   ├── screen-start     首頁
│   ├── screen-char      角色選擇
│   ├── screen-level     關卡選擇
│   ├── screen-map       地圖（格子探索）
│   ├── screen-learn     學習單字
│   ├── screen-quiz      測驗
│   ├── screen-result    測驗結果
│   ├── screen-win       勝利畫面
│   └── event-modal      事件彈窗（飯糰、西瓜、boss 戰都用這個）
└── <script>         全部邏輯
```

### 切換畫面
```javascript
showScreen('level')   // 顯示關卡選擇
showScreen('map')     // 顯示地圖
```

### 全域狀態
```javascript
gameState.player       // 角色名、等級、character key
gameState.session      // 本局：wordGroups、hammerCount、animalFed、wrongWords…
gameState.progress     // 存檔：players[].learnedWordIds、sessionHistory…
```

---

## 關鍵函式位置（行號僅供參考，可能隨編輯漂移）

| 函式 | 約行號 | 說明 |
|------|--------|------|
| `showScreen(id)` | ~1452 | 切換畫面，level 畫面有重置選取邏輯 |
| `startGame()` | ~4043 | 組本局 8/12 個單字（L1=2個/組，L2+=3個/組） |
| `startLearningPhase(groupIdx)` | ~1770 | 開始學習某組單字 |
| `renderWordCard()` | ~1835 | 顯示單字卡（含 400ms auto-speak） |
| `nextWordCard()` | ~2065 | 下一張單字卡，會呼叫 `_cancelTTS()` |
| `showPreQuizTransition()` | ~2100 | 測驗前提示，動態顯示「兩個/三個」 |
| `quizComplete()` | ~2195 | 測驗結束，複習模式有特殊分支 |
| `startReviewSession(wordIds, level, profileId)` | ~2250 | 從遊戲中心「複習這一局」進入 |
| `bossBattleEnd()` | ~3800 | 魔王結束，存 sessionHistory |
| `pmShowSession(playerIdx, sessionIdxStr)` | ~4700 | 遊戲中心顯示某局單字 ✅/❌ |
| `exportWordDatabase()` | ~500 | 匯出 CSV |
| `goHome()` | ~1440 | 回首頁（resetGame + initStart） |
| `LEVEL_WORD_IDS` | SCENES 定義後 | **依關卡分流的單字池**，`{1: ALL_WORD_IDS, 2: [...]}`；`startGame()` 靠這個決定抽哪些字，沒有對應等級退回 L1。加 L3+ 內容時要在這裡加一筆 |
| `_updateUnlockedLevels(profile)` | `_fixUnlockedLevels` 上方 | **唯一的關卡解鎖判斷**：上一關單字全學過才開下一關，關卡清單是 `LATER_LEVELS`（2～6） |
| `_refreshLevelCards(unlocked)` | 同上 | 依狀態切換 L2～L6 卡片：沒有單字庫 🚧「尚未開放」／未解鎖 🔒「待解鎖」／已解鎖顯示 `LEVEL_CARD_INFO` |
| `blankWordInSentence(sentence, english)` | `pickWrongOptions` 上方 | 填空題挖空規則（挑戰格、複習迷宮共用），依單字長短用不同規則 |
| `pickWrongOptions(word, count)` | `LEVEL_WORD_IDS` 下方 | 全遊戲共用的測驗錯誤選項抽法，比例在 `QUIZ_OTHER_LEVEL_RATE` |
| `_autoSaveOnHide()` | 檔尾（返回鍵攔截區塊旁） | 保險存檔，掛在 `pagehide`/`visibilitychange`，畫面被隱藏就自動存 session |

### TTS 相關
```javascript
// 全域 ~1455
let _autoSpeakTimer = null;
let _ttsGeneration  = 0;
function _cancelTTS() { ... }   // 立即中斷發音
function _speakQueue(items, onDone) { ... }  // 有 generation counter 防殘留
```

### 動物養成相關
```javascript
// 全域 ~3005
const ANIMAL_LEVEL_EMOJIS = { penguin:[...], lion:[...], ... };
const ANIMAL_LEVEL_NAMES  = ['蛋蛋期 🌱', ...];
const LEVEL_THRESHOLDS    = [0, 3, 9, 18, 28, 38, 48, 58, 68];

function getAnimalLevel()              // 回傳 0–8
function getAnimalStageEmoji(char, level)
function getAnimalEmoji()
```

---

## 遊戲流程

```
首頁 → 角色選擇 → 關卡選擇
  → 地圖（格子探索）
    ├── 學習格：學單字(2或3個) → 測驗 → 飯糰popup → 回地圖
    ├── 挑戰格：測驗 → 西瓜popup → 回地圖
    └── 魔王格：閃電回合(3題) → boss戰 → 勝利/失敗
```

---

## 單字庫格式

```javascript
const WORDS = [
  {
    id: 'L1_S1_001',
    english: 'mom',
    chinese: '媽媽',
    emoji: '👩',
    level: 1,
    sentences: [
      { en: 'I love mom.', zh: '我愛媽媽。' },
      { en: 'Mom is happy.', zh: '媽媽很開心。' }
    ]
  },
  // ...
];
```

---

## 各等級完成狀態

| 等級 | 單字數 | 句子 | 狀態 |
|------|--------|------|------|
| L1 | 211（含補充 28＋英檢 9，刪掉重複 baby） | 每字2句，每句≤5字 | ✅ 完成 |
| L2 | 183（含補充 30＋英檢 10） | 每字2句，每句≤5字 | ✅ 完成（2026-09-12） |
| L3 | 190（含補充 25＋英檢 9） | 每字2句，每句≤6字 | ✅ 完成（2026-12-03） |
| L4 | 181（含補充 26＋英檢 9） | 每字2句，每句≤7字 | ✅ 完成（2026-12-03） |
| L5 | 176（含補充 30） | 每字2句，每句≤10字 | ✅ 完成（2026-12-03） |
| L6 | 145（含補充 27） | 每字2句，每句≤10字 | ✅ 完成（2026-12-03） |
| 合計 | **1086** | 2172 句 | 2026-12-03 比對英檢兒童字彙後補了兩輪 |

L1 Word ID 場景前綴：S1 家庭、S6 動作、BD 身體、NM 數字、CL 顏色、AN 動物、FD 食物、VB 動詞、AJ 形容詞、TH 物品、PL 場所、NT 自然、TR 交通、EX 補充

---

## 動物成長系統

| 階段 | 累積飯糰 | 顯示 |
|------|----------|------|
| 蛋蛋期 | 0 | 🥚 |
| 小寶寶 | 3 | 角色幼體 |
| 成長期 | 9 | 角色成體 |
| 成熟期 | 18 | 角色特殊（兔🐇🥕，狐🦊🍗） |
| ⭐ 一星 | 28 | 成熟期 + ⭐ |
| ⭐⭐ 二星 | 38 | 成熟期 + ⭐⭐ |
| ⭐⭐⭐ 三星 | 48 | 成熟期 + ⭐⭐⭐ |
| ⭐⭐⭐⭐ 四星 | 58 | 成熟期 + ⭐⭐⭐⭐ |
| ⭐⭐⭐⭐⭐ 五星 | 68 | 成熟期 + ⭐⭐⭐⭐⭐ |

---

## 已知限制 / 注意事項

- `sessionHistory` 舊存檔（2026-05-17 前）沒有 `words[]` 欄位，`pmShowSession` 會顯示「舊存檔，無單字記錄」
- `preview_click` 有時無法點到 `event-modal` 裡的按鈕，改用 `preview_eval` 直接呼叫函式測試
- 本機伺服器需先在 Claude Code 啟動（Run 按鈕或 launch.json）
- 6 級單字庫都做完了。之後要補字到既有關卡，用 `tools/build-level.js` 的 `add` 模式；要加 L7 用 `write` 模式，也要在 `LATER_LEVELS`、`LEVEL_CARD_INFO` 和選關卡片 HTML 加上新的關卡

---

## 快速參考

- **開工／存檔／收工**：照全域規範 `~/.claude/rules/02-workflow.md`（本專案每次存檔都要 push，push 到 `main` 就會自動部署 GitHub Pages，約 40 秒～幾分鐘）。
- **memory**：舊的 memory 在舊路徑 `~/.claude/projects/C--Users-Chi-Desktop-claude-main/memory/`，內容停在 2026-06-01，已過時、新路徑不會讀到；**進度一律以本檔為準**，不要寫進 memory。
- **本機預覽**：`.claude/launch.json` 的「英文大冒險」（`http://localhost:3000`）。
- **做單字庫／補字**：`tools/build-level.js`，用法寫在檔案開頭。資料檔寫在 `tools/`，寫進 `index.html` 後就移走，不進 git。
- **測試資料**：瀏覽器測試會寫進 localStorage 的 `englishAdventure_progress`、`englishAdventure_session`，測完要先 `goHome()` 再清掉（不在首頁時，離開頁面會自動存檔）。
