import { useState, useEffect } from "react";
import { useSearch } from "../hooks/useSearch";
import { Link } from "react-router-dom";

export default function Home() {

    // ① 記事データ
    const [articles, setArticles] = useState([]);

    // ② 記事取得
    useEffect(() => {
        fetch("http://localhost:3000/articles")
            .then(response => response.json())
            .then(data => {
                setArticles(data);
                console.log(data);
            });
    }, []);

    // ③ 検索処理
    const {
        searchQuery,
        setSearchQuery,
        filteredArticles
    } = useSearch(articles);

    // ④ 画面表示
    return (
        <div>
            <h1>TechShare</h1>
            <p>記事一覧ページ</p>

            {/* 検索欄 */}
            <input
                type="text"
                placeholder="記事を検索..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />

            {/* 記事一覧 */}
            <div className="article-grid">
            {filteredArticles.length >  0 ? (
                 filteredArticles.map(article => (
                       <Link
                            key={article.id}
                            to={`/articles/${article.id}`}
                            className="article-card"
                        >
                            <div>
                                <h2>{article.title}</h2>
                                <p>{article.author}</p>
                                <p>{article.createdAt}</p>
                                <p>{article.content}</p>
                            </div>
                        </Link>
                    ))
                ) : (
                    <p>記事が見つかりません。</p>
                )}
                </div>
          </div>
    );
}