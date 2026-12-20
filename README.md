# TechShare

## 1. アプリケーション概要

TechShareは、プログラミングやIT技術に関する知識・ノウハウを共有するためのWebアプリケーションです。

ユーザーは技術記事の閲覧、投稿、編集、削除を行うことができます。また、記事検索機能によって、目的の記事を簡単に探すことができます。

## 2. デモ

**アプリケーションURL**

https://tech-share-app-tsukumo.vercel.app/

**バックエンドAPI**

https://tech-share-app-olzu.onrender.com/articles

※Renderの無料プランでは、一定時間アクセスがない場合に起動まで時間がかかることがあります。

## 3. 主な機能

| 機能 | 説明 |
|---|---|
| 記事一覧表示 | 投稿された技術記事を一覧表示 |
| 記事詳細表示 | 記事のタイトル・投稿者・本文を表示 |
| 記事投稿 | 新しい技術記事を作成 |
| 記事編集 | 投稿済みの記事を編集 |
| 記事削除 | 不要になった記事を削除 |
| 検索機能 | 記事のタイトルや本文から検索 |
| ログイン状態管理 | Context APIによるログイン状態の管理 |
| Markdownプレビュー | 記事本文のMarkdown表示 |

## 4. 使用技術

| 技術 | 用途・選定理由 |
|---|---|
| HTML / CSS | Webページの構造とデザイン |
| JavaScript | アプリケーションの処理 |
| React | コンポーネント単位でUIを管理するため |
| Vite | 開発環境の構築と高速なビルド |
| React Router | ページ間のルーティング |
| Context API | アプリ全体でログイン状態を共有するため |
| ReactMarkdown | Markdown形式の記事を表示するため |
| json-server | REST APIを簡単に構築するため |
| Tailwind CSS | CSSクラスを利用して効率的にデザインするため |
| Vercel | フロントエンドの公開 |
| Render | バックエンドAPIの公開 |
| GitHub | ソースコードの管理 |

## 5. 工夫したポイント

### ① Atomic Designを意識したコンポーネント設計

画面の構成要素を整理し、再利用しやすいコンポーネント構造を意識しました。

### ② Context APIによる状態管理

ログイン状態をContext APIで管理することで、複数のコンポーネントから共通してユーザー情報を利用できるようにしました。

### ③ カスタムフックによる検索処理の分離

検索処理を `useSearch` というカスタムフックに分離しました。

また、`useMemo` を利用して検索結果の計算を管理し、コンポーネントの役割を整理しました。

### ④ REST APIを利用したデータ操作

json-serverを利用して、記事の取得・作成・更新・削除を実装しました。

### ⑤ フロントエンドとバックエンドの分離

フロントエンドをVercel、バックエンドをRenderにそれぞれデプロイし、環境変数を利用してAPIの接続先を管理しました。

## 6. スクリーンショット

### トップページ
<img width="951" height="1068" alt="image" src="https://github.com/user-attachments/assets/0152da6c-bf6a-44c7-bfc5-d889632f2e03" />


### 記事詳細ページ
<img width="956" height="1069" alt="image" src="https://github.com/user-attachments/assets/65243531-83c8-462a-9b0f-8199f0095465" />


### 記事作成・編集ページ
<img width="950" height="1071" alt="image" src="https://github.com/user-attachments/assets/330edfa3-6064-4b44-96cb-fbe2a20c8267" />


## 7. ローカルでの起動方法

### ① リポジトリをクローン

bash
git clone https://github.com/Heaven1120/tech-share-app.git


### ② プロジェクトフォルダへ移動

bash
cd tech-share-app


### ③ パッケージをインストール

bash
npm install


### ④ バックエンドを起動

bash
npm run server


### ⑤ フロントエンドを起動

別のターミナルを開いて、以下を実行します。

bash
npm run dev


ブラウザで以下にアクセスします。

text
http://localhost:5173


## 8. 今後の改善予定

- ユーザー登録・認証機能の本格的な実装
- 記事へのコメント機能
- タグによる記事分類
- UIデザインの改善
- データベースを利用したデータ管理

## 9. 開発を通じて学んだこと

今回の開発を通じて、Reactによるコンポーネント設計、Context APIによる状態管理、REST APIを利用したデータ操作、カスタムフックによる処理の分離などを学びました。

また、VercelとRenderを利用したデプロイを経験し、ローカル環境だけでなく、実際にインターネット上で動作するWebアプリケーションを構築することができました。
