import { Calendar, Newspaper } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { NewsItem } from "../backend.d";
import { useActor } from "../hooks/useActor";

export default function NewsPage() {
  const { actor, isFetching } = useActor();
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (!actor || isFetching) return;
    setLoading(true);
    actor
      .getNews(null)
      .then(setNews)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [actor, isFetching]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black uppercase text-bike-text tracking-tight">
          Bike News
        </h1>
        <p className="text-bike-muted text-sm mt-1">
          Latest launches, reviews, and two-wheeler updates from India
        </p>
      </div>

      {loading ? (
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          data-ocid="news.loading_state"
        >
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="bg-bike-surface border border-bike-border rounded-lg h-40 animate-pulse"
            />
          ))}
        </div>
      ) : news.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {news.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="bg-bike-surface border border-bike-border rounded-lg p-5 hover:border-bike-cyan/50 transition-colors group"
              data-ocid={`news.item.${i + 1}`}
            >
              <div className="flex items-center gap-2 mb-3">
                <Newspaper className="w-4 h-4 text-bike-cyan" />
                <span className="text-bike-cyan text-xs font-bold uppercase tracking-wider">
                  Bike News
                </span>
                <span className="ml-auto flex items-center gap-1 text-bike-muted text-xs">
                  <Calendar className="w-3 h-3" />
                  {item.publishDate}
                </span>
              </div>
              <h2 className="font-bold text-bike-text text-base leading-snug mb-2 group-hover:text-bike-cyan transition-colors">
                {item.title}
              </h2>
              <p className="text-bike-muted text-sm leading-relaxed">
                {expandedId === item.id ? item.content : item.summary}
              </p>
              <button
                type="button"
                onClick={() =>
                  setExpandedId(expandedId === item.id ? null : item.id)
                }
                className="mt-3 text-bike-cyan text-xs font-bold uppercase tracking-wider hover:underline"
                data-ocid={`news.read_more.button.${i + 1}`}
              >
                {expandedId === item.id ? "Show Less" : "Read More"}
              </button>
            </motion.article>
          ))}
        </div>
      ) : (
        <div
          className="flex flex-col items-center justify-center py-24 text-center"
          data-ocid="news.empty_state"
        >
          <Newspaper className="w-12 h-12 text-bike-muted mb-4 opacity-40" />
          <p className="text-bike-text font-bold">No news articles yet</p>
          <p className="text-bike-muted text-sm mt-1">
            Check back soon for the latest bike launches.
          </p>
        </div>
      )}
    </div>
  );
}
