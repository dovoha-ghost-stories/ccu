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
| `sfx.js` | 預先存好的音效：木門、哭聲、狗吠、電梯馬達（見「音效來源」） |
| `bgm.js` | 背景音樂，全部用程式即時合成，旋律為原創 |
| `lm-*.webp`、`lm.json` | 預先算好的室內光照 |
| `analysis.js` | 故事解析的文字與紅線設定 |
| `index.html` | 頁面與樣式 |
| `pv/` | 宣傳片播放頁與影片分段；播放器 hls.js 1.7.5（Apache-2.0 授權） |
| `three.min.js`、`OrbitControls.js` | three.js r147（MIT 授權） |

## 新增一則怪談

在 `stories.js` 的 `STORIES` 加一筆：`x` 往東、`y` 往南，單位是公尺，原點為東經 120.474、北緯 23.5635。
`acc` 為 1 表示精確地點，0 表示約略位置，-1 表示位置待確認（只出現在清單）。

## 說明

- 受訪者一律匿名，S 為學生訪談，F 為現場紀錄，「匿名訪談」為後續補問。
- 收錄的是傳說。除 E 棟幾則附上查證結果，其他沒有查證真假。
- 「學士班宿舍夜巡」開放 E 棟（男宿）和 D 棟（女宿）室內。D 棟只在劇情切換成 4901 女同學時才進得去；A 到 C 棟暫不開放。
- 十樓開放電梯間；大鐵門、自習室和十一樓不開放。
- 牽涉死亡的傳說只用聲音和背影暗示，不呈現過程。
- 夜巡從機車停車場開始：先轉視角找到掛在機車上的鹹酥雞，拿下來之後才能走。送完 E 棟三間，再到 D 棟門口交給 4901，之後輪流操作兩位主角。
- D 棟九樓的電視改編自網友提到的說法。原文說的是男宿，遊戲放在現在的 D 棟。
- 「送鹹酥雞」、丟垃圾與過夜情節是遊戲設計，不是真實事件，房號和角色都是虛構設定。
- 房門上的標語牌參考實際照片重畫，貼在哪一間是隨意安排的。
- 地圖資料 © [OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)，採 ODbL 授權。
- 後山地形、樹木、立體角色，以及沒有樓層資料的建築高度為示意。

## 音效來源

木門、哭聲與狗吠是真實錄音，都經過剪輯並調整音量。

- 哭聲：[Woman's harmonics - Crying](https://freesound.org/people/CUeckermann/sounds/444829/)，CUeckermann，[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)
- 木門：[CrDr_007](https://freesound.org/people/tec%20studios/sounds/107122/)，tec studios，CC0。取自 [ESC-50](https://github.com/karolpiczak/ESC-50) 資料集（K. J. Piczak，資料集採 CC BY-NC 3.0）
- 狗吠：[Dog barking at night](https://freesound.org/people/rickyjezz/sounds/122104/)（rickyjezz）、[A dog barking](https://freesound.org/people/felix.blume/sounds/199261/)（felix.blume）、[FX_Dog Barking](https://freesound.org/people/davidmenke/sounds/231762/)（davidmenke）、[Supermarket Dog](https://freesound.org/people/qubodup/sounds/183992/)（qubodup），皆為 CC0，取自 ESC-50

電梯門卡住的馬達聲是小組用程式模擬馬達轉速與扭力後預先算好的，不是錄音。

其他音效與背景音樂都是程式即時合成。
