# 中正怪談地圖

國立中正大學校園怪談的 3D 互動地圖，「打貓學園怪談」小組為「民雄學．學民雄」課程製作。

## 檔案

| 檔案 | 用途 |
| --- | --- |
| `stories.js` | 怪談內容、位置與來源。要新增或修改故事，只改這個檔案 |
| `campus.js` | 校園建築、道路、水域（由 OpenStreetMap 轉出） |
| `app.js` | 3D 地圖與介面 |
| `horror.js` | 「走進校園」第一人稱模式與 21 段怪談動畫 |
| `dormext.js` | 宿舍 A–E 棟的外觀，以及從機車停車場、C／D 棟門廊、迴廊、棕櫚中庭、洗衣部車棚走到 E 棟的整條路（依照片重建，沒有使用照片） |
| `dorm.js` | 宿舍室內的 3D 幾何（尺寸依實拍照片的磁磚數推算） |
| `dormtex.js` | 宿舍室內材質，全部用程式畫，沒有使用照片 |
| `dormrun.js` | 室內行走、電梯、開關燈、鏡子、夜巡事件與紀錄 |
| `sfx.js` | 真實錄音的音效：木門、呼吸（見「音效來源」） |
| `bgm.js` | 背景音樂，全部用程式即時合成，旋律為原創 |
| `lm-*.webp`、`lm.json` | 預先算好的室內光照 |
| `analysis.js` | 故事解析的文字與紅線設定 |
| `index.html` | 頁面與樣式 |
| `three.min.js`、`OrbitControls.js` | three.js r147（MIT 授權） |

## 新增一則怪談

在 `stories.js` 的 `STORIES` 加一筆：`x` 往東、`y` 往南，單位是公尺，原點為東經 120.474、北緯 23.5635。
`acc` 為 1 表示精確地點，0 表示約略位置，-1 表示位置待確認（只出現在清單）。

## 說明

- 受訪者一律匿名，S 為學生訪談，F 為現場紀錄，「匿名訪談」為後續補問。
- 收錄的是傳說。除 E 棟幾則附上查證結果，其他沒有查證真假。
- 宿舍室內以 E 棟為準。A 到 D 棟套用同一格局，C 棟左右相反，細節不代表實際情況。
- 十樓鐵門、自習室和十一樓暫不開放。
- 牽涉死亡的傳說只用聲音和背影暗示，不呈現過程。
- E 棟體驗從機車停車場開始：先轉視角找到掛在機車上的鹹酥雞，拿下來之後才能走。
- E 棟的「送鹹酥雞」與過夜情節是遊戲設計，不是真實事件，房號和角色都是虛構設定。
- 房門上的標語牌參考實際照片重畫，貼在哪一間是隨意安排的。
- 地圖資料 © [OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)，採 ODbL 授權。
- 後山地形、樹木、立體角色，以及沒有樓層資料的建築高度為示意。

## 音效來源

木門與呼吸是真實錄音，取自 [ESC-50](https://github.com/karolpiczak/ESC-50) 資料集（K. J. Piczak，資料集採 CC BY-NC 3.0），經剪輯、調整音量。原始錄音：

- 木門：[CrDr_002](https://freesound.org/people/tec%20studios/sounds/107117/)、[CrDr_005](https://freesound.org/people/tec%20studios/sounds/107120/)，tec studios，CC0
- 木門：[Knakande dörr](https://freesound.org/people/Ryding/sounds/94355/)，Ryding，CC0
- 呼吸：[Shaky breaths](https://freesound.org/people/AderuMoro/sounds/213293/)，AderuMoro，CC BY

其他音效與背景音樂都是程式即時合成。
