<p># 駱亭羽 Luna Luo｜互動式個人作品集 Interactive Portfolio <br>

<p>天主教輔仁大學軟體工程與數位創意學士學位學程（軟創系）在讀學生之個人互動作品集網站，結合傳統美術創作（版畫、透明水彩、油畫、廣告顏料、水墨工筆、鉛筆素描）與原生前端工程實作。 <br>

<p>## 專案特色 <br>

<p>- **沉浸式作品展間（12 件展出單元）**： <br>
<p>  - **版畫藝術（5 件）**：《櫻花》（壓克力版印刷雙幅組合作，支援左右滑桿即時比對）、《雪豹豹豹》（四聯組合作）、《蝶舞》（直式）、《那隻鳥為什麼那麼大》（直式凸版油墨）、《海豚》（凸版印刷，海浪、花朵與雲海夢境意象）。 <br>
<p>  - **繪畫與水墨（5 件）**：《靜物》（透明水彩）、《228公園》（透明水彩）、《陽台》（油畫）、《桑・弗洛爾》（廣告顏料直式）、《滿漢吃席》（水墨工筆直式）。 <br>
<p>  - **素描創作（2 件）**：《石膏素描》（鉛筆直式）、《滅人器》（鉛筆直式）。 <br>
<p>- **OKLCH 設計系統與 Fluid Typography**：採用 `oklch()` 感知均勻調色盤、`clamp()` 流體字階、8px 基礎間距與 WCAG AA 對比即時檢驗。 <br>
<p>- **原生 HTML5 Canvas 互動實驗室**：零外部動畫套件依賴，包含首頁星網／渦流粒子背景，以及取自《雪豹豹豹》網點與《海豚》凸版波紋的互動生成畫布。 <br>
<p>- **響應式雙斷點設計（1440px / 390px）**：桌面版採橫向導覽與橫向時序軌道；行動版自動切換為漢堡抽屜選單、單欄卡片與縱向時序。 <br>
<p>- **線上履歷與 PDF 下載**：提供 [resume.html](./resume.html) 列印友善網頁履歷與 [assets/resume.pdf](./assets/resume.pdf) 一鍵下載。 <br>

<p>## 專案結構 <br>

<p>```text <br>
<p>網頁期末/ <br>
<p>├── index.html &emsp; &emsp;             # 作品集主頁面（語意化 HTML5 + SEO + Schema.org） <br>
<p>├── resume.html &emsp; &emsp;            # 在讀學生線上網頁履歷（支援列印 A4 樣式） <br>
<p>├── styles/ <br>
<p>│   └── main.css &emsp; &emsp;           # OKLCH 調色盤、Fluid Type、RWD 與互動狀態規範 <br>
<p>├── scripts/ <br>
<p>│   ├── data.js &emsp; &emsp;            # 12 件作品展示資料與設計脈絡 <br>
<p>│   └── main.js &emsp; &emsp;             # Canvas 粒子、篩選、比對滑桿、OKLCH/Fluid 實驗室 <br>
<p>├── assets/ <br>
<p>│   ├── resume.pdf &emsp; &emsp;          # 匯出之單頁 A4 學生履歷 PDF <br>
<p>│   └── works &emsp; &emsp;               # 最佳化作品圖檔 <br>
<p>├── README.md &emsp; &emsp;               # GitHub 倉庫說明文件 <br>
<p>└── 專案說明書.docx &emsp; &emsp;           # GitHub Pages 部署、README 查驗與排錯說明書 <br>
<p>``` <br>

<p>## 技術架構<br>

<p>- **HTML5**：語意化標籤、ARIA 無障礙屬性、Open Graph 與 JSON-LD (`Schema.org`) <br>
<p>- **CSS3**：OKLCH 色彩空間、`clamp()` 流體字階、CSS Grid / Flexbox、`@media print` <br>
<p>- **JavaScript (ES6+)**：Vanilla JS DOM 操作、`IntersectionObserver`、HTML5 Canvas 2D API <br> 

<p>## 本地開發與預覽 <br>

<p>1. 確認工作目錄位於專案根目錄後啟動靜態伺服器： <br>

<p>```powershell <br>
<p>python -m http.server 8765 <br>
<p>``` <br>

<p>2. 開啟瀏覽器瀏覽 `http://localhost:8765/index.html` 與 `http://localhost:8765/resume.html`。 <br>

<p>## 部署方式 <br>

<p>本專案為純靜態前端網站（Zero-Build），可直接透過 **GitHub Pages** 部署，詳細步驟與線上 `README.md` 結構查驗方式請參閱 [專案說明書.docx](./專案說明書.docx)。 <br>

<p>## 聯絡方式 <br>

<p>- **作者**：駱亭羽 Luna Luo（天主教輔仁大學 軟創系） <br>
<p>- **Email**：`b29013922@gmail.com` <br>
