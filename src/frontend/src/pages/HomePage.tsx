import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Newspaper,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { Bike, KnowledgeArticle, NewsItem } from "../backend.d";
import BikeCard from "../components/BikeCard";
import { useActor } from "../hooks/useActor";

const STATS = [
  { value: "500+", label: "Bikes Listed" },
  { value: "15+", label: "Top Brands" },
  { value: "50K+", label: "Enthusiasts" },
  { value: "100+", label: "Expert Guides" },
];

const CATEGORIES = [
  {
    label: "Motorcycles",
    icon: "🏍️",
    desc: "Street, sport & adventure bikes",
    filter: "motorcycle",
  },
  {
    label: "Scooters",
    icon: "🛵",
    desc: "Urban commuting redefined",
    filter: "scooter",
  },
  {
    label: "Mopeds",
    icon: "🚲",
    desc: "Lightweight & fuel-efficient",
    filter: "moped",
  },
  {
    label: "Electric",
    icon: "⚡",
    desc: "Future of two-wheelers",
    filter: "electric",
  },
];

export default function HomePage() {
  const { actor, isFetching } = useActor();
  const [featuredBikes, setFeaturedBikes] = useState<Bike[]>([]);
  const [articles, setArticles] = useState<KnowledgeArticle[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!actor || isFetching) return;
    setLoading(true);
    Promise.all([
      actor.getFeaturedBikes(),
      actor.getArticles(null),
      actor.getNews(BigInt(3)),
    ])
      .then(([bikes, arts, newsItems]) => {
        setFeaturedBikes(bikes.slice(0, 3));
        setArticles(arts.slice(0, 3));
        setNews(newsItems);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [actor, isFetching]);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-gradient relative overflow-hidden min-h-[580px] flex items-center">
        {/* Decorative lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-bike-cyan/20 to-transparent" />
          <div className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-bike-cyan/10 to-transparent" />
          <div
            className="absolute -right-24 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
            style={{
              background:
                "radial-gradient(circle, oklch(0.79 0.12 188 / 0.08) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="inline-block text-bike-cyan text-sm font-semibold uppercase tracking-widest mb-4 border border-bike-cyan/30 px-3 py-1 rounded">
              India's #1 Bike Resource
            </span>
            <h1 className="text-5xl sm:text-7xl font-black uppercase text-bike-text leading-none tracking-tight mb-4">
              UNLEASH
              <br />
              <span className="text-gradient-cyan">THE POWER</span>
            </h1>
            <p className="text-bike-muted text-lg max-w-xl mb-8 leading-relaxed">
              Explore every two-wheeler available in India. Compare specs, read
              expert guides, and find your perfect ride — from budget commuters
              to premium superbikes.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 bg-bike-cyan text-bike-bg font-bold uppercase tracking-widest px-8 py-3 rounded hover:opacity-90 transition-opacity text-sm"
                data-ocid="hero.explore.button"
              >
                Explore Bikes <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/compare"
                className="inline-flex items-center gap-2 border border-bike-border text-bike-muted font-semibold uppercase tracking-widest px-8 py-3 rounded hover:border-bike-cyan hover:text-bike-cyan transition-colors text-sm"
                data-ocid="hero.compare.button"
              >
                Compare Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-bike-surface border-y border-bike-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.3 }}
                className="py-6 px-4 text-center border-r last:border-r-0 border-bike-border"
                data-ocid={`stats.item.${i + 1}`}
              >
                <p className="text-2xl sm:text-3xl font-black text-bike-cyan">
                  {stat.value}
                </p>
                <p className="text-bike-muted text-xs uppercase tracking-wider mt-1">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Bikes */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-black uppercase text-bike-text tracking-tight">
                Featured Bikes
              </h2>
              <p className="text-bike-muted text-sm mt-1">
                Hand-picked for enthusiasts
              </p>
            </div>
            <Link
              to="/catalog"
              className="flex items-center gap-1 text-bike-cyan text-sm font-semibold hover:underline"
              data-ocid="featured.view_all.link"
            >
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              data-ocid="featured.loading_state"
            >
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-bike-surface border border-bike-border rounded-lg h-72 animate-pulse"
                />
              ))}
            </div>
          ) : featuredBikes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredBikes.map((bike, i) => (
                <motion.div
                  key={bike.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <BikeCard bike={bike} index={i} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div
              className="text-center py-12 text-bike-muted"
              data-ocid="featured.empty_state"
            >
              <p>No featured bikes available right now.</p>
            </div>
          )}
        </div>
      </section>

      {/* Category Quick Links */}
      <section className="py-16 bg-bike-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black uppercase text-bike-text tracking-tight mb-2">
            Browse by Category
          </h2>
          <p className="text-bike-muted text-sm mb-8">
            Find the right type for your lifestyle
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  to="/catalog"
                  className="block bg-bike-surface-2 border border-bike-border rounded-lg p-5 hover:border-bike-cyan hover:bg-bike-bg transition-all group"
                  data-ocid={`categories.${cat.filter}.link`}
                >
                  <div className="text-3xl mb-3">{cat.icon}</div>
                  <h3 className="font-bold text-bike-text uppercase tracking-wide text-sm group-hover:text-bike-cyan transition-colors">
                    {cat.label}
                  </h3>
                  <p className="text-bike-muted text-xs mt-1">{cat.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Knowledge Hub Preview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-black uppercase text-bike-text tracking-tight">
                Knowledge Hub
              </h2>
              <p className="text-bike-muted text-sm mt-1">
                Expert guides for every rider
              </p>
            </div>
            <Link
              to="/knowledge"
              className="flex items-center gap-1 text-bike-cyan text-sm font-semibold hover:underline"
              data-ocid="knowledge.view_all.link"
            >
              All Guides <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              data-ocid="knowledge.loading_state"
            >
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-bike-surface border border-bike-border rounded-lg h-36 animate-pulse"
                />
              ))}
            </div>
          ) : articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {articles.map((article, i) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-bike-surface border border-bike-border rounded-lg p-5 hover:border-bike-cyan/50 transition-colors group card-glow"
                  data-ocid={`knowledge.item.${i + 1}`}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen className="w-4 h-4 text-bike-cyan" />
                    <span className="text-bike-cyan text-xs font-semibold uppercase tracking-wider">
                      {article.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-bike-text text-sm leading-snug mb-2 group-hover:text-bike-cyan transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-bike-muted text-xs leading-relaxed line-clamp-2">
                    {article.summary}
                  </p>
                  <Link
                    to="/knowledge"
                    className="inline-flex items-center gap-1 text-bike-cyan text-xs font-semibold mt-3 hover:underline"
                    data-ocid={`knowledge.read_more.${i + 1}`}
                  >
                    Read More <ArrowRight className="w-3 h-3" />
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div
              className="text-center py-8 text-bike-muted"
              data-ocid="knowledge.empty_state"
            >
              <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p>No articles available yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* News Preview */}
      <section className="py-16 bg-bike-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-black uppercase text-bike-text tracking-tight">
                Latest Launches
              </h2>
              <p className="text-bike-muted text-sm mt-1">
                Fresh from the showroom floor
              </p>
            </div>
            <Link
              to="/news"
              className="flex items-center gap-1 text-bike-cyan text-sm font-semibold hover:underline"
              data-ocid="news.view_all.link"
            >
              All News <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              data-ocid="news.loading_state"
            >
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-bike-surface-2 border border-bike-border rounded-lg h-36 animate-pulse"
                />
              ))}
            </div>
          ) : news.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {news.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-bike-surface-2 border border-bike-border rounded-lg p-5 hover:border-bike-cyan/50 transition-colors group"
                  data-ocid={`news.item.${i + 1}`}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Newspaper className="w-4 h-4 text-bike-cyan" />
                    <span className="text-bike-muted text-xs">
                      {item.publishDate}
                    </span>
                  </div>
                  <h3 className="font-bold text-bike-text text-sm leading-snug mb-2 group-hover:text-bike-cyan transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-bike-muted text-xs leading-relaxed line-clamp-2">
                    {item.summary}
                  </p>
                  <Link
                    to="/news"
                    className="inline-flex items-center gap-1 text-bike-cyan text-xs font-semibold mt-3 hover:underline"
                    data-ocid={`news.read_more.${i + 1}`}
                  >
                    Read More <ArrowRight className="w-3 h-3" />
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div
              className="text-center py-8 text-bike-muted"
              data-ocid="news.empty_state"
            >
              <Newspaper className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p>No news available yet.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
