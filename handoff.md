# 小朋友英文大冒險 — Handoff 文件

> 給未來 Claude session 的快速上手指南。每次大改動後請更新此檔案。
> 最後更新：2026-12-03

---

## 專案基本資訊

| 項目 | 內容 |
|------|------|
| 唯一檔案 | `C:\Users\Chi\Desktop\AI專案\小朋友英文大冒險\index.html` |
| 本機伺服器 | `http://localhost:3000`（.claude/launch.json 已設定） |
| 語言 | 單檔 HTML + CSS + JavaScript（無框架、無 npm） |
| 總行數 | ~5400+ 行 |
| 開發者 | Chi（程式新手，繁體中文溝通） |
| GitHub repo | `https://github.com/elain-chi/englishwords-adventure` |
| 公開網址 | `https://elain-chi.github.io/englishwords-adventure/` |
| 部署方式 | GitHub Pages，main branch 自動部署，push 後幾分鐘生效 |

---

## 資料夾搬遷紀錄（2026-09-12）

- 專案資料夾從 `C:\Users\Chi\Desktop\claude-main` 搬到 `C:\Users\Chi\Desktop\AI專案\小朋友英文大冒險`，跟其他個人專案放在同一層、名字也對得上內容。
- 原本散在 `C:\Users\Chi\Desktop\小朋友的英文冒險` 的角色/場景參考圖與 `冷笑話.txt`，一併搬進本專案的 `素材參考/` 子資料夾。這些檔案**沒有被 index.html 引用**（遊戲畫面全部用 emoji），純粹是開發時的參考素材。
- Obsidian vault 裡「池的個人/應用程式設計/小朋友英文大冒險」的捷徑，原本誤指到舊的素材資料夾，已改指向這個新資料夾。
- git remote、commit 歷史、GitHub Pages 部署都不受影響（這些只跟 `.git` 裡的遠端設定有關，跟本機路徑無關）。
- **哪些檔案進 git（2026-12-03 定）**：`words_1200_raw.txt`（做 L3～L6 的單字來源）、`.claude/launch.json`（本機伺服器設定，裡面寫死本機路徑，換電腦路徑不同要改）有上傳。`素材參考/`、`.claude/settings.local.json` 列在 `.gitignore` 不上傳（repo 公開、圖片多是網路圖；換電腦要用就自己用隨身碟或雲端硬碟搬）。
- 順手清掉一個殘留的 git worktree（`.claude/worktrees/affectionate-shamir-e01505`，舊背景作業留下的重複副本，內容早已併入 main，無資料遺失）。

---

## 最近完成的改動（2026-12-03）

### Level 5（146 字）＋ Level 6（118 字）——6 級全部完成
- **L5（抽象字與進階字）**7 個主題：時間與頻率(18)、想法與生活(23)、各種人物(10)、生活中的東西(22)、形狀與單位(12)、進階動詞(31)、進階形容詞(30)。ID 前綴 `L5_TM/ID/PP/TH/MS/VB/AJ`。
- **L6（功能字）**9 個主題：人稱代名詞(12)、指東西的字(12)、疑問詞(8)、數量的字(18)、連接的字(12)、方向與位置的字(20)、加強語氣的字(15)、打招呼與方位(13)、基本動詞與助動詞(8)。ID 前綴 `L6_PR/TG/QW/QT/CJ/PP/AD/GR/MV`。
- 兩關都是每字 2 句、每句 ≤10 字。**沒有收的字**：冠詞 a、the（做成單字卡很難教）、kill、hunt、fat、blind（不適合小朋友）。
- **全遊戲 6 級共 884 字**（175＋143＋156＋146＋146＋118）。1200 字清單還剩約 180 個字因為 PDF 轉檔損壞讀不到，加上一些重複或不適合的字，所以沒有用到 1200 字。
- **填空題挖空規則改了（關鍵規則）**：新增 `blankWordInSentence(sentence, english)`，挑戰格與複習迷宮共用。4 個字母以上維持原本規則（開頭相同就挖）；2～3 個字母只挖「單字＋常見字尾」（避免 in 把 into 挖掉）；1 個字母（I）只挖完全相同、大小寫也一樣的字。實測 L1～L4 共 1240 句的挖空結果跟舊規則完全一樣。
- L5、L6 卡片已解鎖時顯示 👑 大師單字、💎 冠軍單字。
- 已用瀏覽器實測：L4 全學完 → L5 解鎖；L5 學一半 → L6 鎖住；L5 全學完 → L6 解鎖；L1～L6 各開一局都抽到本關的字（L1 8 字、L2～L6 12 字）；別關的字 L5 1.92%、L6 2.16%；實際點 L6 → 出發，單字卡與例句正常；填空題「I」顯示為「___ like ice cream.」；新分頁 console 零錯誤。

### Level 4 單字庫（146 字）＋ 6 張關卡卡片
- **總級數定案：6 級**（Chi 2026-12-03 確認）。剩下的字規劃：L4 放看得到、畫得出來的字；L5、L6 放抽象字與功能字（because、however、believe、always…），例句可以比較長（≤10 字）。
- L4 共 11 個主題：家人(10)、更多職業(12)、更多動物(9)、學校與科目(12)、生活用品(16)、更多地點(11)、自然(11)、更多食物(9)、數字與序數(12)、常用動詞(26)、感受與描述(18)。每句 ≤7 字；ID 前綴 `L4_FM/JB/AN/SC/TH/PL/NT/FD/NM/VB/AJ`。
- 選關畫面一次放好 L1～L6 共 6 張卡片。卡片有三種狀態：**還沒做單字庫 → 🚧「尚未開放」（Chi 指定的字樣）**、有單字庫但還沒解鎖 → 🔒「待解鎖」、已解鎖 → 各關圖示（L4 🚀 高手單字、L5 👑 大師單字、L6 💎 冠軍單字）。之後只要在 `LEVEL_WORD_IDS` 加上 5 或 6，卡片就會自動開放，不用改卡片程式。
- 在小手機上（iPhone SE 尺寸）6 張卡片會把「出發」按鈕擠到畫面下方，所以選完關卡會自動捲到按鈕。
- 首頁玩家名牌原本最多只顯示「Lv3」，改成依實際解鎖的關卡顯示「⭐ LvN 已解鎖」。
- **新增 `tools/build-level.js`**：做單字庫的工具。會檢查前面關卡用過的字、本關重複、句子超過字數，沒有錯誤才寫進 `index.html`。用法寫在檔案開頭，做 L5、L6 時照用。
- 已用瀏覽器實測：L3 學一半 → L4 鎖住；L3 全學完 → L4 解鎖；L4 全學完 → L5 還是顯示「尚未開放」、點不下去；手機尺寸實際點 L4 → 出發 → 12 字全是 L4、例句與測驗正常；別關的字 1.88%；L1～L3 回歸正常；新分頁 console 零錯誤。

### Level 3 單字庫（156 字）＋ 關卡卡片修好
- 新增 10 個 L3 主題：家裡的房間與東西(18)、月份與節日(21)、身體與健康(9)、更多數字(12)、更多食物(16)、城市與交通(17)、位置(10)、更多形容詞(18)、進階動詞(19)、興趣與樂器(16)。每字 2 句例句、每句 ≤6 字；ID 前綴 `L3_HM/HD/BD/NM/FD/CT/PS/AJ/VB/HB`。`LEVEL_WORD_IDS` 加了第 3 筆。
- **修掉兩個舊 bug**：① L2、L3 卡片原本沒有點擊功能，解鎖了也點不下去，而且一直顯示 🔒 和「待解鎖」，等於實際遊戲裡根本進不了 L2。② L3 原本的解鎖條件是「學過的字數 ≥ L1 字數×2（350）」，但 L1＋L2 一共只有 318 字，永遠達不到。
- **新解鎖規則（關鍵規則）**：上一關的單字**全部**學過才解鎖下一關（L1 全學完開 L2，L2 全學完開 L3），統一由 `_updateUnlockedLevels(profile)` 判斷；卡片顯示由 `_refreshLevelCards(unlocked)` 負責。已經解鎖的玩家不會被收回。
- 測驗錯誤選項改成「本關為主、別關約 2%」，規則見「已知限制 / 注意事項」。
- 已用瀏覽器實測：L2 學一半 → L3 維持鎖住；L2 全學完 → L3 解鎖、卡片變 🏆「挑戰單字」；實際點 L3 卡片 → 出發 → 12 字全是 L3、每組 3 字、例句顯示、測驗正常；L1（8 字／每組 2 字）、L2（12 字／每組 3 字）回歸正常；新分頁 console 零錯誤。

## 最近完成的改動（2026-09-12）

### 保險存檔（解決「誤觸返回鍵、畫面被關掉來不及存檔」）
- 原本只有跳出返回鍵確認視窗、玩家按「是」才會呼叫 `saveSession()`，滑掉/關分頁/按 Home 鍵都不會存到。
- 新增 `_autoSaveOnHide()`，掛在 `pagehide` 與 `visibilitychange`（`document.hidden`）事件上：**不管用什麼方式離開頁面，畫面被隱藏的當下就自動存檔**，不需要玩家做任何操作、不彈視窗。首頁（`screen-start`）不觸發，避免覆寫掉有效存檔。
- 已用瀏覽器實測：模擬進地圖、改動 session 資料、觸發真正的 `visibilitychange` 事件，確認存檔正確寫入 localStorage。

### Level 2 單字庫（143 字，架構重要變更）
- **關鍵發現**：`startGame()` 原本不管哪個等級都只從 `ALL_WORD_IDS`（L1 的 175 字）抽單字，例句顯示也寫死「只有 Level 1 才顯示」——等於 L2~L6 就算選了，也只是重新排列 L1 的字，沒有真正的分級內容。
- 新增 `LEVEL_WORD_IDS` 這個依關卡分流的單字池（`{1: ALL_WORD_IDS, 2: [...143個L2單字id]}`），`startGame()` 改成依 `gameState.player.level` 讀對應的池，沒有對應等級就退回 L1（L3~L6 目前還是這樣，等做完那幾關內容再各自加一筆）。
- 移除「例句只有 Level 1 顯示」的寫死條件，改成「有例句資料就顯示」，L2 的例句現在能正常出現。
- L2 涵蓋 11 個主題：時間星期(20)、天氣季節(12)、學校用品(15)、運動休閒(10)、情緒(8)、職業(6)、更多場所(16)、服裝(11)、更多食物(10)、更多動物(15)、更多動詞(20)，單字來源為 `words_1200_raw.txt`（扣掉 L1 已用的 175 字後還有 1033 字可用，L2 只先取用 143 字）。
- 已用瀏覽器實測：L1 對照組（回歸測試，畫面/例句/測驗都正常）+ L2 全流程（單字池正確、3字一組、例句顯示、測驗選項正確從 L2 池抽，含錯誤選項），console 全程零錯誤。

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
| `buildSession()` | ~1712 | 組本局 8/12 個單字（L1=2個/組，L2+=3個/組） |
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
| L1 | 175 | 350（每字2句） | ✅ 完成 |
| L2 | 143 | 286（每字2句，每句≤5字） | ✅ 完成（2026-09-12） |
| L3 | 156 | 312（每字2句，每句≤6字） | ✅ 完成（2026-12-03） |
| L4 | 146 | 292（每字2句，每句≤7字） | ✅ 完成（2026-12-03） |
| L5 | 146 | 292（每字2句，每句≤10字） | ✅ 完成（2026-12-03） |
| L6 | 118 | 236（每字2句，每句≤10字） | ✅ 完成（2026-12-03） |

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

## 最近完成的改動（2026-06-01）

### 幸運格擴充至 6 種獎勵
1. **新增 3 種幸運獎勵**：🌟幸運色金色、🎵唱一首歌、🍙飯糰
2. **飯糰機率調低**：加權池（其他各3份，飯糰1份，共16份），飯糰機率 = 其他選項的 1/3
3. **luckyQueue**：從 `buildSession()` 以加權陣列 `luckyWeighted` 洗牌產生，`luckyQueueIdx` 依序取值
4. **金色特效**：金色背景 + ✨🌟⭐ 星星展示
5. **唱歌畫面**：紫色音符 🎵，「唱完才能繼續冒險喔！」
6. **飯糰畫面**：顯示寵物 + 飯糰圖示 + 現有顆數 + 「餵飯糰！」按鈕（含升級邏輯）

### 圈圈叉叉格（⭕ tictactoe）
7. **完整實作** `triggerTicTacToe()` — 3×3 棋盤，玩家先手（O）
8. **音效**：O 高頻正弦波（900→1200Hz），X 低頻三角波（450→280Hz）
9. **AI 勝率設計**：40% 最佳步 + 60% 隨機步，玩家約有 60% 勝率
10. **結果文字**：贏→「你贏了！送你一個微笑，開心一整天 😊」／輸→「不要氣餒，再接再厲！💪」／平→「平手！勢均力敵！🤝」

### 繪圖格改進
11. **標題兩層**：小字「Please draw a」＋大字「a rabbit 🐰 🔊」（移除中文）
12. **答案選項**：改為英文單字（非中文/emoji）
13. **獎勵改為水果**：蛋糕 → 🍇葡萄 / 🍓草莓 / 🍊橘子（隨機三選一），文字「得到健康水果！」
14. **備用題庫**：無單字庫時顯示 Cat / Dog / Rabbit（fallback wordlist）
15. **畫布放大**：`320×340`，modal `maxHeight:82vh`
16. **餵食唱歌畫面簡化**：移除「謝謝你的水果」標題和水果展示

### 格子池重新設定
17. **新格子數量**：挑戰9、複習9、幸運2、傳送2、運動4、占卜2、笑話2、圈圈叉叉3、繪圖3 = 共 **36 格隨機**（+4固定學習格，總計 40 格）
18. **無連續打亂演算法**：強制置放（超過剩餘一半時優先放） + 5輪後處理 swap

### 遊戲說明更新
19. **L1 說明**：改為「每10格學習2個英文單字」
20. **寵物養成說明**：正確門檻 0→3→9→18，星等每10顆升一星
21. **新增格子說明**：圈圈叉叉格、繪圖格

### 關鍵函式（新增）
| 函式 | 說明 |
|------|------|
| `triggerTicTacToe()` | 圈圈叉叉遊戲完整邏輯 |
| `triggerLucky()` | 幸運格（現有6種獎勵） |
| `_getDrawableWord()` | 取繪圖用單字，含 Cat/Dog/Rabbit 備用 |

---

## 最近完成的改動（2026-05-31）

### 斧頭系統（全新功能）
1. **槌子→斧頭鍛造** — 累積 10 個槌子時，回到地圖觸發鍛造詢問視窗（`checkForgeAxe()`）
2. **鍛造動畫** — 10 個槌子繞圓飛向中心消失 → 大斧頭出現 + 星星特效（`forgeAxe()`）
3. **HUD 顯示斧頭** — 地圖頁左側顯示 🪓×N，槌子右側
4. **斧頭存檔** — `profile.savedAxeCount`，魔王關結束後保存

### 魔王攻擊系統
5. **斧頭攻擊詢問** — 踩到魔王格且斧頭≥3，彈出是/否視窗（`_offerAxeAttack()`）
6. **斧頭攻擊動畫** — 3 把斧頭依序從魔王頭上往下砍，魔王左右搖晃+變色（`bossShakeLR`）
7. **攻擊音效** — 新設計「咚」聲：300Hz→120Hz 主音 + 800Hz 撞擊瞬間 + 帶通噪音
8. **魔王減血** — 使用斧頭後魔王減 2 滴血，只需過 4 關（正常 6 關）

### Android 返回鍵
9. **返回鍵攔截** — `history.pushState` + `popstate`，首頁不攔截，遊戲中彈出確認視窗
10. **自訂對話框** — 顯示寵物圖示 + 玩家名稱，「是→存檔離開」/ 「否→繼續玩」

### 新增 CSS 動畫
- `@keyframes forgeHammer` — 槌子飛向中心
- `@keyframes forgeAxeAppear` — 斧頭出現
- `@keyframes bossShakeLR` — 魔王左右搖晃+變色（攻擊時用）

### 關鍵新函式
| 函式 | 說明 |
|------|------|
| `checkForgeAxe()` | 地圖返回時檢查是否有 10 個槌子可鍛造 |
| `forgeAxe()` | 執行鍛造動畫 |
| `_offerAxeAttack(available)` | 詢問是否用斧頭攻擊魔王 |
| `_showAxeAttackAnimation(available)` | 斧頭攻擊動畫，結束後進入 4 關魔王戰 |
| `_playAxeHitSound()` | 咚聲音效（300Hz 範圍，喇叭可聽到） |
| `_initBossBattle(available, totalRounds)` | 統一初始化魔王戰（4 或 6 關） |
| `_showBackButtonDialog()` | Android 返回鍵自訂對話框 |
| `_backBtnConfirm(exit)` | 處理是/否選擇 |

## 最近完成的改動（2026-05-19 這次 session）

1. **飯糰/西瓜彈跳視窗置中** — 改用 `showEventOverlay()` 取代黏底的 insertAdjacentHTML
2. **動物養成升級條件** — 改為非線性 LEVEL_THRESHOLDS，成熟期特殊 emoji
3. **L1 每局學 8 字** — `wordsPerGroup = level===1 ? 2 : 3`
4. **遊戲中心學習歷程** — 下拉選關卡、顯示 ✅/❌、「複習這一局」按鈕
5. **TTS 取消機制** — `_cancelTTS()` + generation counter，防止發音殘留
6. **PreQuiz 動態文字** — L1 顯示「兩個單字/兩題全對」
7. **閃電回合中文字** — 圖片下方加 `${word.chinese}`
8. **已完成關卡可重新點選** — `showScreen('level')` 時重置選取狀態
9. **餵食按鈕文字** — 學習關「🍙 餵飯糰！」，挑戰關「🍉 餵西瓜！」

## 文件與工作流程整理（2026-05-21）

1. **建立 `handoff.md`** — 放在專案根目錄，跨裝置交接用
2. **建立全域 `CLAUDE.md`** — `C:\Users\Chi\.claude\CLAUDE.md`，所有新專案都適用
3. **「存檔/收工」觸發自動更新** — 說存檔或收工時自動更新 handoff.md 和記憶檔
4. **確認記憶系統範圍** — 記憶資料夾是專案路徑專屬，搬移資料夾後需重新存檔補回
5. **確認開新專案流程** — `≡` → `File` → `Open File` → 選取資料夾
6. **建立 `工作流程筆記.md`** — 操作流程速查，涵蓋開新專案、切換專案、跨裝置搬移
7. **補充 GitHub 資訊** — repo 和 GitHub Pages 網址已補進 handoff.md

---

## 已知限制 / 注意事項

- `sessionHistory` 舊存檔（2026-05-17 前）沒有 `words[]` 欄位，`pmShowSession` 會顯示「舊存檔，無單字記錄」
- `preview_click` 有時無法點到 `event-modal` 裡的按鈕，改用 `preview_eval` 直接呼叫函式測試
- 本機伺服器需先在 Claude Code 啟動（Run 按鈕或 launch.json）
- **測驗錯誤選項規則（關鍵規則，2026-12-03 定）**：全遊戲 5 種題型（學習測驗、複習格、魔王戰、閃電回合、複習迷宮）統一呼叫 `pickWrongOptions(word, count)`。錯誤選項主要從「正確答案那一關」抽，每個錯誤選項有 `QUIZ_OTHER_LEVEL_RATE`（目前 0.02＝2%）機率改抽別關的字。Chi 要求別關的字**要在 3% 以下**，實測 2 萬題約 2.1%。同拼字的字不會同時出現。自訂單字算玩家目前這一關。（2026-12-03 之前是從所有關卡平均亂抽）
- 6 級單字庫都做完了。之後若要補字或加 L7，用 `tools/build-level.js`（只能新增一整關；補字到既有關卡要手動改 `index.html`），也要在 `LATER_LEVELS`、`LEVEL_CARD_INFO` 和選關卡片 HTML 加上新的關卡
- 🧹 有 7 句 L1／L2 的舊例句裡沒有出現該單字本身，填空題會挖不到空格（2026-12-03 健檢找到，還沒修）：L1 baby「Babies are cute.」、foot「Stomp your feet hard!」、tooth「Brush your teeth daily!」；L2 morning「I eat breakfast early.」、desk「Put the book here.」、store「I buy milk today.」、bakery「I buy fresh bread.」
- 單字來源 `words_1200_raw.txt` 是 PDF 轉出來的，約 180 個字轉壞了（只剩編號或空白），挑字時要人工核對
- 🧹 `gameState.progress.unlockedLevels`（全域那份，魔王勝利時寫入、最多到 3）只寫不讀，實際解鎖看的是各玩家的 `profile.unlockedLevels`；疑似死碼，待健檢處理

---

## ⚠️ 存檔 / 收工 強制流程（每次都要執行）

Chi 說「存檔」或「收工」時，**必須**依序完成以下步驟：

1. 更新 `handoff.md`（本次做了什麼）
2. 更新 memory 記憶檔（`project_game_state.md`）
3. **推上 GitHub**（這個專案每次存檔都必須推）：
   ```bash
   git add index.html handoff.md
   git commit -m "收工存檔：[本次改動摘要]"
   git push origin main
   ```
   > ✅ 現在直接在 `main` 分支開發，push 到 `main` 即自動部署 GitHub Pages

---

## 下次開始時的建議步驟

1. 讀此 `handoff.md` 了解現況
2. 讀 `.claude/projects/.../memory/project_game_state.md` 確認記憶一致
3. 用 `http://localhost:3000` 確認本機伺服器是否已啟動
4. 若要加 L2 單字庫，先確認 Chi 對 L1 沒有修改需求
