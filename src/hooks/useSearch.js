import { useState, useMemo } from "react";

export function useSearch(initialArticles) {

    const [searchQuery, setSearchQuery] = useState("");

    const filteredArticles = useMemo(() => {
        const query = searchQuery.toLowerCase();

        return initialArticles.filter(article => {
            return (
                article.title.toLowerCase().includes(query) ||
                article.content.toLowerCase().includes(query)
            );
        });
    }, [initialArticles, searchQuery]);

    return {
        searchQuery,
        setSearchQuery,
        filteredArticles
    };
}