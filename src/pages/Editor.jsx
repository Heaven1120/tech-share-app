import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { useAuth } from "../contexts/AuthContext";

export default function Editor() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const isEditMode = Boolean(id);

    // ログイン確認
    useEffect(() => {
        if (!user) {
            navigate("/");
        }
    }, [user, navigate]);

    // 編集モードの場合、既存記事を取得
    useEffect(() => {
        if (isEditMode) {
            fetch(`http://localhost:3000/articles/${id}`)
                .then(response => response.json())
                .then(data => {
                    setTitle(data.title);
                    setContent(data.content);
                });
        }
    }, [isEditMode, id]);

    // 記事の投稿・更新処理
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title || !content) {
            return alert("タイトルと本文を入力してください");
        }

        const articleData = {
            title,
            content,
            author: user.name,
            createdAt: isEditMode
                ? undefined
                : new Date().toISOString().split('T')[0],
        };

        const url = isEditMode
            ? `http://localhost:3000/articles/${id}`
            : "http://localhost:3000/articles";

        const method = isEditMode ? "PATCH" : "POST";

        await fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(articleData),
        });

        navigate("/");
    };

    return (
         <form onSubmit={handleSubmit}>
            <h1>{isEditMode ? "記事の編集" : "記事の作成"}</h1>

            {/* タイトル入力欄 */}
            <input
                type="text"
                placeholder="記事のタイトル"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            {/* エディタとプレビューを左右に分割 */}
            <div className="flex gap-6 mt-6">

                {/* Markdown入力欄 */}
                <textarea
                    placeholder="マークダウンで本文を記述..."
                    className="flex-1 p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none font-mono"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />

                {/* プレビュー */}
                <div className="flex-1 p-4 border rounded-lg bg-white overflow-y-auto prose prose-sm max-w-none">
                    {content ? (
                        <ReactMarkdown>{content}</ReactMarkdown>
                    ) : (
                        <p className="text-gray-400">プレビュー領域</p>
                    )}
                </div>

            </div>
            <button type="submit">
                {isEditMode ? "更新する" : "投稿する"}
            </button>
        </form>
    );
}
