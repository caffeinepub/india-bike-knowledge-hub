import { Link, useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Check,
  DollarSign,
  Fuel,
  GitCompare,
  Tag,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { Bike } from "../backend.d";
import { useActor } from "../hooks/useActor";

function formatPrice(min: bigint, max: bigint) {
  const minL = (Number(min) / 100000).toFixed(1);
  const maxL = (Number(max) / 100000).toFixed(1);
  if (minL === maxL) return `₹${minL}L`;
  return `₹${minL}L – ₹${maxL}L`;
}

export default function BikeDetailPage() {
  const { id } = useParams({ strict: false }) as { id?: string };
  const navigate = useNavigate();
  const { actor, isFetching } = useActor();
  const [bike, setBike] = useState<Bike | null>(null);
  const [loading, setLoading] = useState(true);
  const [inCompare, setInCompare] = useState(false);

  useEffect(() => {
    if (!id) return;
    const list: string[] = JSON.parse(
      localStorage.getItem("compareList") || "[]",
    );
    setInCompare(list.includes(id));
  }, [id]);

  useEffect(() => {
    if (!actor || isFetching || !id) return;
    setLoading(true);
    actor
      .getBikeById(id)
      .then((result) => setBike(result))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [actor, isFetching, id]);

  function handleAddToCompare() {
    if (!bike) return;
    const list: string[] = JSON.parse(
      localStorage.getItem("compareList") || "[]",
    );
    if (list.includes(bike.id)) {
      const next = list.filter((v) => v !== bike.id);
      localStorage.setItem("compareList", JSON.stringify(next));
      setInCompare(false);
      toast.success("Removed from compare");
    } else if (list.length >= 3) {
      toast.error("You can compare up to 3 bikes at a time");
    } else {
      list.push(bike.id);
      localStorage.setItem("compareList", JSON.stringify(list));
      setInCompare(true);
      toast.success("Added to compare!");
    }
  }

  if (loading) {
    return (
      <div
        className="max-w-5xl mx-auto px-4 py-16"
        data-ocid="bike_detail.loading_state"
      >
        <div className="h-64 bg-bike-surface border border-bike-border rounded-lg animate-pulse mb-8" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-20 bg-bike-surface border border-bike-border rounded-lg animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  if (!bike) {
    return (
      <div
        className="max-w-5xl mx-auto px-4 py-16 text-center"
        data-ocid="bike_detail.error_state"
      >
        <p className="text-bike-muted text-lg">Bike not found.</p>
        <button
          type="button"
          onClick={() => navigate({ to: "/catalog" })}
          className="mt-4 text-bike-cyan font-semibold hover:underline"
        >
          Back to Catalog
        </button>
      </div>
    );
  }

  const specs = [
    {
      label: "Price",
      value: formatPrice(bike.priceMin, bike.priceMax),
      icon: DollarSign,
    },
    { label: "Engine", value: `${Number(bike.engineCC)}cc`, icon: Zap },
    { label: "Power", value: bike.power, icon: Zap },
    { label: "Mileage", value: bike.mileage, icon: Fuel },
    { label: "Type", value: bike.bikeType, icon: Tag },
    { label: "Category", value: bike.category, icon: Tag },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <button
        type="button"
        onClick={() => navigate({ to: "/catalog" })}
        className="flex items-center gap-2 text-bike-muted hover:text-bike-cyan text-sm font-semibold mb-6 transition-colors"
        data-ocid="bike_detail.back.button"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Catalog
      </button>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-xl overflow-hidden mb-8 border border-bike-border"
      >
        <img
          src={`https://picsum.photos/seed/${bike.id}/1200/450`}
          alt={bike.name}
          className="w-full h-64 md:h-80 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bike-bg via-bike-bg/30 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-bike-cyan text-bike-bg text-xs font-bold uppercase tracking-wider px-3 py-1 rounded">
              {bike.brand}
            </span>
            <span className="bg-bike-surface/80 text-bike-muted text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded border border-bike-border">
              {bike.category}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black uppercase text-bike-text tracking-tight">
            {bike.name}
          </h1>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <h2 className="text-lg font-bold uppercase text-bike-text tracking-wide mb-4">
            Specifications
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
            {specs.map((spec) => (
              <div
                key={spec.label}
                className="bg-bike-surface border border-bike-border rounded-lg p-4"
                data-ocid={`bike_detail.${spec.label.toLowerCase()}.panel`}
              >
                <p className="text-bike-muted text-xs uppercase tracking-wide mb-1">
                  {spec.label}
                </p>
                <p className="text-bike-text font-bold text-sm">{spec.value}</p>
              </div>
            ))}
          </div>

          {bike.description && (
            <div className="bg-bike-surface border border-bike-border rounded-lg p-5">
              <h3 className="text-sm font-bold uppercase text-bike-text tracking-wide mb-3">
                About this Bike
              </h3>
              <p className="text-bike-muted text-sm leading-relaxed">
                {bike.description}
              </p>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="bg-bike-surface border border-bike-border rounded-lg p-5">
            <p className="text-bike-muted text-xs uppercase tracking-wide mb-1">
              Starting Price
            </p>
            <p className="text-bike-cyan text-2xl font-black mb-4">
              {formatPrice(bike.priceMin, bike.priceMax)}
            </p>
            <button
              type="button"
              onClick={handleAddToCompare}
              className={`w-full flex items-center justify-center gap-2 py-2.5 rounded text-sm font-bold uppercase tracking-wider transition-colors ${
                inCompare
                  ? "bg-bike-surface-2 border border-bike-cyan text-bike-cyan"
                  : "bg-bike-cyan text-bike-bg hover:opacity-90"
              }`}
              data-ocid="bike_detail.compare.button"
            >
              {inCompare ? (
                <>
                  <Check className="w-4 h-4" /> In Compare
                </>
              ) : (
                <>
                  <GitCompare className="w-4 h-4" /> Add to Compare
                </>
              )}
            </button>
            {inCompare && (
              <Link
                to="/compare"
                className="block mt-2 text-center text-bike-cyan text-xs font-semibold hover:underline"
                data-ocid="bike_detail.view_compare.link"
              >
                View Comparison →
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
