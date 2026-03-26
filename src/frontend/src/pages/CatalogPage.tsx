import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import type { Bike } from "../backend.d";
import BikeCard from "../components/BikeCard";
import { useActor } from "../hooks/useActor";

const CATEGORIES = ["motorcycle", "scooter", "moped", "electric"];
const BIKE_TYPES = ["commuter", "sports", "cruiser", "adventure"];

export default function CatalogPage() {
  const { actor, isFetching } = useActor();
  const [bikes, setBikes] = useState<Bike[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!actor || isFetching) return;
    actor.getBrands().then(setBrands).catch(console.error);
  }, [actor, isFetching]);

  const fetchBikes = useCallback(() => {
    if (!actor || isFetching) return;
    setLoading(true);
    const minPriceBigint = priceMin
      ? BigInt(Math.round(Number.parseFloat(priceMin) * 100000))
      : null;
    const maxPriceBigint = priceMax
      ? BigInt(Math.round(Number.parseFloat(priceMax) * 100000))
      : null;
    actor
      .getBikes(selectedBrand, selectedCategory, minPriceBigint, maxPriceBigint)
      .then(setBikes)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [actor, isFetching, selectedBrand, selectedCategory, priceMin, priceMax]);

  useEffect(() => {
    fetchBikes();
  }, [fetchBikes]);

  const filteredBikes = bikes.filter((bike) => {
    if (selectedType && bike.bikeType.toLowerCase() !== selectedType)
      return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        bike.name.toLowerCase().includes(q) ||
        bike.brand.toLowerCase().includes(q) ||
        bike.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  function clearFilters() {
    setSelectedBrand(null);
    setSelectedCategory(null);
    setSelectedType(null);
    setPriceMin("");
    setPriceMax("");
    setSearch("");
  }

  const hasFilters =
    selectedBrand || selectedCategory || selectedType || priceMin || priceMax;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black uppercase text-bike-text tracking-tight">
          Bike Catalog
        </h1>
        <p className="text-bike-muted text-sm mt-1">
          Browse 500+ two-wheelers available in India
        </p>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-bike-muted" />
        <Input
          placeholder="Search bikes by name, brand or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 bg-bike-surface border-bike-border text-bike-text placeholder:text-bike-muted focus:border-bike-cyan"
          data-ocid="catalog.search_input"
        />
      </div>

      <div className="flex gap-6">
        <button
          type="button"
          className="md:hidden flex items-center gap-2 text-bike-cyan text-sm font-semibold mb-4"
          onClick={() => setSidebarOpen((v) => !v)}
          data-ocid="catalog.filter.toggle"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters
        </button>

        <aside
          className={`${sidebarOpen ? "block" : "hidden"} md:block w-full md:w-64 flex-shrink-0`}
        >
          <div className="bg-bike-surface border border-bike-border rounded-lg p-5 space-y-6 sticky top-24">
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="flex items-center gap-1 text-bike-red text-xs font-semibold"
                data-ocid="catalog.clear_filters.button"
              >
                <X className="w-3 h-3" /> Clear Filters
              </button>
            )}

            <div>
              <h3 className="text-bike-text font-bold uppercase tracking-wider text-xs mb-3">
                Brand
              </h3>
              <div className="flex flex-wrap gap-2">
                {brands.map((brand) => (
                  <button
                    type="button"
                    key={brand}
                    onClick={() =>
                      setSelectedBrand(selectedBrand === brand ? null : brand)
                    }
                    className={`px-3 py-1 rounded text-xs font-semibold uppercase tracking-wide border transition-colors ${
                      selectedBrand === brand
                        ? "bg-bike-cyan text-bike-bg border-bike-cyan"
                        : "bg-transparent text-bike-muted border-bike-border hover:border-bike-cyan hover:text-bike-cyan"
                    }`}
                    data-ocid="catalog.brand.toggle"
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-bike-text font-bold uppercase tracking-wider text-xs mb-3">
                Category
              </h3>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    type="button"
                    key={cat}
                    onClick={() =>
                      setSelectedCategory(selectedCategory === cat ? null : cat)
                    }
                    className={`px-3 py-1 rounded text-xs font-semibold uppercase tracking-wide border transition-colors ${
                      selectedCategory === cat
                        ? "bg-bike-cyan text-bike-bg border-bike-cyan"
                        : "bg-transparent text-bike-muted border-bike-border hover:border-bike-cyan hover:text-bike-cyan"
                    }`}
                    data-ocid="catalog.category.toggle"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-bike-text font-bold uppercase tracking-wider text-xs mb-3">
                Type
              </h3>
              <div className="flex flex-wrap gap-2">
                {BIKE_TYPES.map((type) => (
                  <button
                    type="button"
                    key={type}
                    onClick={() =>
                      setSelectedType(selectedType === type ? null : type)
                    }
                    className={`px-3 py-1 rounded text-xs font-semibold uppercase tracking-wide border transition-colors ${
                      selectedType === type
                        ? "bg-bike-cyan text-bike-bg border-bike-cyan"
                        : "bg-transparent text-bike-muted border-bike-border hover:border-bike-cyan hover:text-bike-cyan"
                    }`}
                    data-ocid="catalog.type.toggle"
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-bike-text font-bold uppercase tracking-wider text-xs mb-3">
                Price (₹ Lakhs)
              </h3>
              <div className="flex gap-2 items-center">
                <Input
                  type="number"
                  placeholder="Min"
                  value={priceMin}
                  onChange={(e) => setPriceMin(e.target.value)}
                  className="bg-bike-surface-2 border-bike-border text-bike-text placeholder:text-bike-muted text-xs h-8"
                  data-ocid="catalog.price_min.input"
                />
                <span className="text-bike-muted text-xs">–</span>
                <Input
                  type="number"
                  placeholder="Max"
                  value={priceMax}
                  onChange={(e) => setPriceMax(e.target.value)}
                  className="bg-bike-surface-2 border-bike-border text-bike-text placeholder:text-bike-muted text-xs h-8"
                  data-ocid="catalog.price_max.input"
                />
              </div>
              <button
                type="button"
                onClick={fetchBikes}
                className="mt-3 w-full bg-bike-cyan text-bike-bg text-xs font-bold uppercase tracking-wider py-2 rounded hover:opacity-90 transition-opacity"
                data-ocid="catalog.apply_filter.button"
              >
                Apply
              </button>
            </div>
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-4">
            <p className="text-bike-muted text-sm">
              {loading ? "Loading..." : `${filteredBikes.length} bikes found`}
            </p>
          </div>

          {loading ? (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
              data-ocid="catalog.loading_state"
            >
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="bg-bike-surface border border-bike-border rounded-lg h-72 animate-pulse"
                />
              ))}
            </div>
          ) : filteredBikes.length > 0 ? (
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {filteredBikes.map((bike, i) => (
                <motion.div
                  key={bike.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.05, 0.5) }}
                >
                  <BikeCard bike={bike} index={i} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div
              className="flex flex-col items-center justify-center py-24 text-bike-muted"
              data-ocid="catalog.empty_state"
            >
              <Search className="w-12 h-12 mb-4 opacity-30" />
              <p className="font-semibold text-bike-text">No bikes found</p>
              <p className="text-sm mt-1">
                Try adjusting your filters or search term
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 text-bike-cyan text-sm font-semibold hover:underline"
                data-ocid="catalog.reset.button"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
