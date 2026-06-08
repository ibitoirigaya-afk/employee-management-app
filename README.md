# 社員管理アプリ

React + TypeScript + Vite で作成した社員管理アプリです。  
社員情報の登録・一覧表示・編集・削除・検索・並び替えができます。

## 使用技術

- React
- TypeScript
- Vite
- CSS
- localStorage
- Docker
- Docker Compose

## 主な機能

- 社員登録
- 社員一覧表示
- 社員情報の編集
- 社員情報の削除
- キーワード検索
- 部署での絞り込み
- 在職ステータスでの絞り込み
- 並び替え
- localStorage によるデータ保存
- Docker / Docker Compose による起動

## 画面概要

### 社員登録

社員の基本情報を登録できます。

登録できる項目の例：

- 名前
- 社員番号
- 部署
- 役職
- メールアドレス
- 電話番号
- 在職ステータス
- 入社日
- 退職日
- 備考

### 社員一覧

登録済みの社員情報を一覧で確認できます。  
検索・絞り込み・並び替えを使って、目的の社員を探しやすくしています。

### 編集・削除

登録済みの社員情報を編集できます。  
不要な社員データは削除できます。

## 通常の起動方法

### 依存関係をインストール

```bash
npm install
```

### 開発サーバー起動

```bash
npm run dev
```

起動後、ブラウザで以下にアクセスします。

```txt
http://localhost:5173
```

## Dockerでの起動方法

このアプリは Docker / Docker Compose で起動できます。

### 前提

- Docker Desktop がインストールされていること

### 起動手順

```bash
docker compose up
```

起動後、ブラウザで以下にアクセスします。

```txt
http://localhost:5173
```

### 停止方法

起動中のターミナルで以下を押します。

```bash
Ctrl + C
```

### コンテナを停止・削除する場合

```bash
docker compose down
```

## Dockerイメージを手動で作成する場合

Docker Compose を使わず、手動で Docker イメージを作成する場合は以下を実行します。

```bash
docker build -t employee-management-app .
```

## Dockerコンテナを手動で起動する場合

```bash
docker run --name employee-management-container -p 5173:5173 employee-management-app
```

ブラウザで以下にアクセスします。

```txt
http://localhost:5173
```

すでに同じ名前のコンテナが存在する場合は、以下で削除できます。

```bash
docker rm employee-management-container
```

## データ保存について

社員データはブラウザの localStorage に保存されます。  
そのため、画面をリロードしてもデータは保持されます。

ただし、ブラウザの localStorage を削除すると登録データも削除されます。

## Docker構成

このアプリでは以下のファイルを使用しています。

```txt
Dockerfile
.dockerignore
docker-compose.yml
```

### Dockerfile

React + TypeScript + Vite アプリを Node.js 環境で起動するための設定ファイルです。

### .dockerignore

Docker イメージ作成時に不要なファイルを除外するための設定ファイルです。

### docker-compose.yml

`docker compose up` だけでアプリを起動できるようにするための設定ファイルです。

## 開発メモ

このアプリはフロントエンドのみで動作します。  
バックエンドやデータベースはまだ使用していません。

現在は localStorage を使って、ブラウザ上に社員データを保存しています。

## 今後追加できる機能

- ログイン機能
- 権限管理
- CSV出力
- API連携
- データベース保存
- バリデーション強化
- 本番用Docker構成
- Nginxを使った配信

## GitHubに反映する場合

変更内容を確認します。

```bash
git status
```

変更ファイルを追加します。

```bash
git add .
```

コミットします。

```bash
git commit -m "Add Docker setup and update README"
```

GitHubに反映します。

```bash
git push
```

## 本番用Dockerでの起動方法

本番想定のDocker構成では、Reactアプリをビルドし、Nginxで配信します。

開発用Dockerでは Vite の開発サーバーを使用しますが、本番用Dockerでは `npm run build` で作成された `dist` フォルダを Nginx で配信します。

### 起動手順

```bash
docker compose -f docker-compose.prod.yml up
```

起動後、ブラウザで以下にアクセスします。

```txt
http://localhost:8080
```

### 停止方法

```bash
docker compose -f docker-compose.prod.yml down
```

## Docker構成の違い

| 種類 | 使用ファイル | 起動コマンド | URL | 内容 |
|---|---|---|---|---|
| 開発用 | Dockerfile / docker-compose.yml | docker compose up | <http://localhost:5173> | Vite開発サーバーで起動 |
| 本番用 | Dockerfile.prod / docker-compose.prod.yml | docker compose -f docker-compose.prod.yml up | <http://localhost:8080> | ReactをビルドしてNginxで配信 |
