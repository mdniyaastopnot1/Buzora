"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type NewsArticle = {
  title: string;
  description: string;
  url: string;
};

export function NewsSlider() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchNews() {
      try {
        const response = await fetch("/api/news");
        if (!response.ok) throw new Error("Failed to load news");
        const data = (await response.json()) as { articles: NewsArticle[] };
        setArticles(data.articles.slice(0, 5));
      } catch {
        setError("Failed to load news. Please try again later.");
      }
    }
    void fetchNews();
  }, []);

  useEffect(() => {
    if (articles.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === articles.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [articles.length]);

  const article = articles[currentIndex];

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="mb-8 text-3xl font-semibold text-white">Daily Business News</h2>
      <div className="relative">
        {error ? (
          <p className="text-muted-foreground">{error}</p>
        ) : article ? (
          <Card className="min-h-[180px]">
            <h3 className="text-xl font-semibold text-white">{article.title}</h3>
            <p className="mt-3 text-muted-foreground">{article.description || "No description available."}</p>
            <a href={article.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-primary">
              Read more
            </a>
          </Card>
        ) : (
          <Card className="min-h-[180px] animate-pulse" />
        )}
        {articles.length > 1 && (
          <div className="mt-4 flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setCurrentIndex((prev) => (prev === 0 ? articles.length - 1 : prev - 1))}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setCurrentIndex((prev) => (prev === articles.length - 1 ? 0 : prev + 1))}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
