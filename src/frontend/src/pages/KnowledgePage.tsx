import { BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import type { KnowledgeArticle } from "../backend.d";
import { useActor } from "../hooks/useActor";

const CATEGORY_TABS = [
  { label: "All", value: null },
  { label: "Engine Types", value: "engine-types" },
  { label: "Maintenance", value: "maintenance" },
  { label: "Safety Gear", value: "safety-gear" },
  { label: "Riding Tips", value: "riding-tips" },
  { label: "Fuel Efficiency", value: "fuel-efficiency" },
  { label: "Buying Guide", value: "buying-guide" },
];

export default function KnowledgePage() {
  const { actor, isFetching } = useActor();
  const [articles, setArticles] = useState<KnowledgeArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (!actor || isFetching) return;
    setLoading(true);
    actor
      .getArticles(selectedCategory)
      .then(setArticles)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [actor, isFetching, selectedCategory]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black uppercase text-bike-text tracking-tight">
          Knowledge Hub
        </h1>
        <p className="text-bike-muted text-sm mt-1">
          Expert guides for Indian two-wheeler riders
        </p>
      </div>

      <div
        className="flex flex-wrap gap-2 mb-8"
        data-ocid="knowledge.category.tab"
      >
        {CATEGORY_TABS.map((tab) => (
          <button
            type="button"
            key={tab.label}
            onClick={() => setSelectedCategory(tab.value)}
            className={`px-4 py-1.5 rounded text-xs font-bold uppercase tracking-wider border transition-colors ${
              selectedCategory === tab.value
                ? "bg-bike-cyan text-bike-bg border-bike-cyan"
                : "bg-transparent text-bike-muted border-bike-border hover:border-bike-cyan hover:text-bike-cyan"
            }`}
            data-ocid="knowledge.tab"
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-4" data-ocid="knowledge.loading_state">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="bg-bike-surface border border-bike-border rounded-lg h-24 animate-pulse"
            />
          ))}
        </div>
      ) : articles.length > 0 ? (
        <div className="space-y-4">
          {articles.map((article, i) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="bg-bike-surface border border-bike-border rounded-lg overflow-hidden hover:border-bike-cyan/50 transition-colors"
              data-ocid={`knowledge.item.${i + 1}`}
            >
              <button
                type="button"
                className="w-full flex items-center justify-between p-5 text-left group"
                onClick={() =>
                  setExpandedId(expandedId === article.id ? null : article.id)
                }
                data-ocid={`knowledge.expand.button.${i + 1}`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-bike-surface-2 border border-bike-border rounded flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-5 h-5 text-bike-cyan" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-bike-cyan text-xs font-semibold uppercase tracking-wider">
                        {article.category}
                      </span>
                    </div>
                    <h3 className="text-bike-text font-bold text-sm group-hover:text-bike-cyan transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-bike-muted text-xs mt-1 leading-relaxed line-clamp-2">
                      {article.summary}
                    </p>
                  </div>
                </div>
                <div className="ml-4 flex-shrink-0 text-bike-muted group-hover:text-bike-cyan transition-colors">
                  {expandedId === article.id ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </button>

              <AnimatePresence>
                {expandedId === article.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 border-t border-bike-border pt-4">
                      <p className="text-bike-muted text-sm leading-relaxed">
                        {article.content}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      ) : (
        <div
          className="flex flex-col items-center justify-center py-24 text-center"
          data-ocid="knowledge.empty_state"
        >
          <BookOpen className="w-12 h-12 text-bike-muted mb-4 opacity-40" />
          <p className="text-bike-text font-bold">No articles found</p>
          <p className="text-bike-muted text-sm mt-1">
            Try a different category or check back later.
          </p>
        </div>
      )}
    </div>
  );
}
