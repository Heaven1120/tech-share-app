import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { useAuth } from "../contexts/AuthContext";

export default function Article() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [article, setArticle] = useState(null);

useEffect(() => {
    fetch(`http://localhost:3000/articles/${id}`)
        .then(response => response.json())
        .then(data => {
            setArticle(data);
            console.log(data);
        });
}, [id]);

    if(!article) {
                return <p>読み込み中...</p>;
            }
            const isAuthor = user && user.name === article.author;
            const handleDelete = () => {
    if (window.confirm("この記事を削除しますか？")) {
        fetch(`http://localhost:3000/articles/${id}`, {
            method: "DELETE"
        })
            .then(() => {
                navigate("/");
            });
    }
};
    return (
        <div>
            <h1>{article.title}</h1>
            <p>投稿者:{article.author}</p>
            <p>投稿日:{article.createdAt}</p>
            <ReactMarkdown>{article.content}</ReactMarkdown>
            {isAuthor && (
    <div>
        <button onClick={() => navigate(`/edit/${id}`)}>
         編集
        </button>
        <button onClick={handleDelete}>削除</button>
    </div>
    )}
        </div>
    );
}
