# Affiliate Marketing Automation System

## 概述
自動聯盟行銷系統 - 完全自動化產品評測內容生成、網站構建、社群發布與收入追蹤

## 功能模組

### 1. 產品資料庫 (data/products.js)
- 10+ 預設產品（科技、家居、美妝、健身）
- 支援 Amazon Associates、ShareASale、CJ Affiliate
- 自訂產品佣金率與價格區間

### 2. 內容生成 (scripts/content-gen.js)
- 自動生成產品評測文章 (HTML)
- 生成比較文章 (TOP N 排行榜)
- SEO 優化（Schema.org、meta tags、Open Graph）
- 每週自動更新內容

### 3. 網站構建 (scripts/site-builder.js)
- 生成 Sitemap.xml（Google 搜尋引擎友好）
- 生成 robots.txt
- 生成 CSS 樣式表
- 生成隱私政策與免責聲明頁面

### 4. 社群自動發布 (scripts/social-poster.js)
- 自動生成 Facebook、Twitter、Instagram 貼文
- 多種貼文模板輪換
- 點擊追蹤記錄

### 5. 追蹤分析 (scripts/analytics.js)
- 點擊追蹤
- 轉換追蹤
- 收入估算
- 每日報告生成

## 專案結構
affiliate-automation/
├── data/               # 數據存儲
│   ├── products.js     # 產品資料庫
│   ├── analytics.json  # 追蹤數據
│   └── social-posts.json
├── scripts/            # 自動化腳本
│   ├── crawler.js      # 產品爬蟲
│   ├── content-gen.js  # 內容生成
│   ├── site-builder.js # 網站構建
│   ├── social-poster.js # 社群發布
│   └── analytics.js    # 追蹤分析
├── src/                # 主入口
│   └── index.js
├── public/             # 構建輸出
│   ├── index.html
│   ├── pages/          # 產品頁面
│   ├── css/            # 樣式表
│   ├── images/         # 圖片
│   ├── sitemap.xml
│   └── robots.txt
└── .github/workflows/  # GitHub Actions 自動化
    └── automate.yml

## 快速開始

### 1. 安裝依賴
npm install

### 2. 配置聯盟連結
編輯 data/products.js，將 YOURAFFILIATEID-20 替換為您的聯盟 ID

### 3. 執行自動化流程
# 完整流程
npm start

# 單獨執行各步驟
npm run generate   # 生成內容
npm run build      # 構建網站
npm run post       # 發布社群
npm run track      # 追蹤分析

### 4. 部署到 GitHub Pages
1. 創建 GitHub 倉庫
2. 推送代碼
3. 啟用 GitHub Pages (settings -> Pages -> Source: gh-pages)
4. GitHub Actions 會自動部署

### 5. 設定排程
GitHub Actions 已配置為每天自動執行（台北時間 10:00 和 22:00）

## 收入估算
- 聯盟佣金率：3-30%（根據平台與產品類別）
- 預期 CTR：1-5%
- 預期轉換率：1-5%
- 使用 npm run track 查看收入估算報告

## 注意事項
- 此系統為自動化框架，需要填入真實聯盟連結
- 建議先手動測試內容質量再啟用自動發布
- 遵守各平台聯盟計畫的條款與規定
- 內容生成基於模板，建議定期審視與優化