# 中正怪談地圖

國立中正大學校園怪談的 3D 互動地圖，「打貓學園怪談」小組為「民雄學．學民雄」課程製作。

## 檔案

| 檔案 | 用途 |
| --- | --- |
| `stories.js` | 怪談內容、位置與來源。要新增或修改故事，只改這個檔案 |
| `campus.js` | 校園建築、道路、水域（由 OpenStreetMap 轉出） |
| `app.js` | 3D 地圖與介面 |
| `horror.js` | 「走進校園」第一人稱模式與 21 段怪談動畫 |
| `analysis.js` | 故事解析的文字與紅線設定 |
| `index.html` | 頁面與樣式 |
| `three.min.js`、`OrbitControls.js` | three.js r147（MIT 授權） |

## 新增一則怪談

在 `stories.js` 的 `STORIES` 加一筆：`x` 往東、`y` 往南，單位是公尺，原點為東經 120.474、北緯 23.5635。
`acc` 為 1 表示精確地點，0 表示約略位置，-1 表示位置待確認（只出現在清單）。

## 說明

- 受訪者一律匿名，S 為學生訪談，F 為現場紀錄。
- 收錄的是傳說，沒有查證真假。
- 地圖資料 © [OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)，採 ODbL 授權。
- 後山地形、樹木、立體角色，以及沒有樓層資料的建築高度為示意。
