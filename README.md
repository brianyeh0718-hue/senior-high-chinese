# 高中國文互動教學網

網址：https://brianyeh0718-hue.github.io/senior-high-chinese/

教科書：翰林版高中國文。每一課都有 NotebookLM 簡報、互動視覺化、隨堂評量、資訊圖表、心智圖、學習卡，以及抽籤、計時器、畫筆等課堂工具。

## 結構

```
index.html          網站首頁（依 data/chapters.js 自動列出冊別與課文）
data/chapters.js    ★ 目錄資料：新增或上線一課時改這裡
data/render.js      產生課文卡片
data/site.css       首頁、冊別目錄共用樣式
book3/index.html    第三冊目錄
book3/lesson9/      第九課 一點六米寬的樓梯（顧玉玲）
book3/selfstudy1/   自學選文 廢墟裡的少年（李雪莉、簡永達）；自學選文用 selfstudy<N> 資料夾
```

網址規則：`https://brianyeh0718-hue.github.io/senior-high-chinese/<冊別id>/lesson<N>/`

## 新增一課

1. 把本機 `<課文資料夾>/05_教學網頁/*` 複製到 `<冊別id>/lesson<N>/`。
2. 確認課文網頁導覽列最前面有 `<a href="../">⌂ 第X冊</a>`。
3. 在 `data/chapters.js` 加一筆，`ready: true`，填 `desc`（「四個小節主題（頓號分隔）；含心智圖與 N 張學習卡」）與 `cover`。
4. 本機預覽檢查首頁 → 冊別 → 課文 → ⌂ 返回，再 commit、push。

## 注意

- 影片放 YouTube，不放進倉庫；備課文件、PDF、PPTX 留在本機。
- 不放學生個資，也不放課文全文。
- 修改已上線的課文時，要改這個倉庫裡的版本。
