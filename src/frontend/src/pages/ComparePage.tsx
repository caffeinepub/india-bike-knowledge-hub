import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Link } from "@tanstack/react-router";
import { GitCompare, Plus, Search, X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { Bike } from "../backend.d";
import { useActor } from "../hooks/useActor";

function formatPrice(min: bigint, max: bigint) {
  return `₹${(Number(min) / 100000).toFixed(1)}L – ₹${(Number(max) / 100000).toFixed(1)}L`;
}

const SPEC_ROWS: { key: keyof Bike; label: string }[] = [
  { key: "brand", label: "Brand" },
  { key: "category", label: "Category" },
  { key: "bikeType", label: "Type" },
  { key: "engineCC", label: "Engine" },
  { key: "power", label: "Power" },
  { key: "mileage", label: "Mileage" },
];

export default function ComparePage() {
  const { actor, isFetching } = useActor();
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [bikes, setBikes] = useState<Bike[]>([]);
  const [allBikes, setAllBikes] = useState<Bike[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSearch, setModalSearch] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const stored: string[] = JSON.parse(
      localStorage.getItem("compareList") || "[]",
    );
    setCompareIds(stored);
  }, []);

  useEffect(() => {
    if (!actor || isFetching || compareIds.length === 0) {
      setBikes([]);
      return;
    }
    setLoading(true);
    actor
      .getBikesByIds(compareIds)
      .then(setBikes)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [actor, isFetching, compareIds]);

  useEffect(() => {
    if (!actor || isFetching || !modalOpen) return;
    actor
      .getBikes(null, null, null, null)
      .then(setAllBikes)
      .catch(console.error);
  }, [actor, isFetching, modalOpen]);

  function removeBike(id: string) {
    const next = compareIds.filter((v) => v !== id);
    setCompareIds(next);
    localStorage.setItem("compareList", JSON.stringify(next));
  }

  function addBike(bike: Bike) {
    if (compareIds.includes(bike.id) || compareIds.length >= 3) return;
    const next = [...compareIds, bike.id];
    setCompareIds(next);
    localStorage.setItem("compareList", JSON.stringify(next));
    setModalOpen(false);
  }

  const filteredModal = allBikes.filter(
    (b) =>
      !compareIds.includes(b.id) &&
      (modalSearch === "" ||
        b.name.toLowerCase().includes(modalSearch.toLowerCase()) ||
        b.brand.toLowerCase().includes(modalSearch.toLowerCase())),
  );

  function getSpecValue(bike: Bike, key: keyof Bike): string {
    const val = bike[key];
    if (key === "engineCC") return `${Number(val as bigint)}cc`;
    if (key === "priceMin" || key === "priceMax")
      return `₹${(Number(val as bigint) / 100000).toFixed(1)}L`;
    return String(val);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black uppercase text-bike-text tracking-tight">
            Compare Bikes
          </h1>
          <p className="text-bike-muted text-sm mt-1">
            Side-by-side spec comparison (up to 3 bikes)
          </p>
        </div>
        {compareIds.length < 3 && (
          <Dialog open={modalOpen} onOpenChange={setModalOpen}>
            <DialogTrigger asChild>
              <button
                type="button"
                className="flex items-center gap-2 bg-bike-cyan text-bike-bg px-4 py-2 rounded text-sm font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
                data-ocid="compare.add.open_modal_button"
              >
                <Plus className="w-4 h-4" /> Add Bike
              </button>
            </DialogTrigger>
            <DialogContent
              className="bg-bike-surface border-bike-border text-bike-text max-w-lg"
              data-ocid="compare.add.dialog"
            >
              <DialogHeader>
                <DialogTitle className="text-bike-text font-bold uppercase tracking-wide">
                  Add a Bike to Compare
                </DialogTitle>
              </DialogHeader>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-bike-muted" />
                <Input
                  placeholder="Search bikes..."
                  value={modalSearch}
                  onChange={(e) => setModalSearch(e.target.value)}
                  className="pl-10 bg-bike-surface-2 border-bike-border text-bike-text placeholder:text-bike-muted"
                  data-ocid="compare.add.search_input"
                />
              </div>
              <div className="max-h-80 overflow-y-auto space-y-2 pr-1">
                {filteredModal.slice(0, 20).map((bike) => (
                  <button
                    type="button"
                    key={bike.id}
                    onClick={() => addBike(bike)}
                    className="w-full flex items-center justify-between p-3 bg-bike-surface-2 border border-bike-border rounded hover:border-bike-cyan transition-colors text-left"
                    data-ocid="compare.add.select.button"
                  >
                    <div>
                      <p className="text-bike-text font-semibold text-sm">
                        {bike.name}
                      </p>
                      <p className="text-bike-muted text-xs">
                        {bike.brand} · {bike.category}
                      </p>
                    </div>
                    <span className="text-bike-cyan text-xs font-bold">
                      {formatPrice(bike.priceMin, bike.priceMax)}
                    </span>
                  </button>
                ))}
                {filteredModal.length === 0 && (
                  <p className="text-bike-muted text-sm text-center py-6">
                    No bikes found
                  </p>
                )}
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {loading ? (
        <div className="flex gap-6" data-ocid="compare.loading_state">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="flex-1 bg-bike-surface border border-bike-border rounded-lg h-96 animate-pulse"
            />
          ))}
        </div>
      ) : bikes.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-24 text-center"
          data-ocid="compare.empty_state"
        >
          <GitCompare className="w-16 h-16 text-bike-muted mb-4 opacity-40" />
          <h2 className="text-bike-text font-bold text-xl mb-2">
            No bikes to compare
          </h2>
          <p className="text-bike-muted text-sm mb-6">
            Add bikes from the catalog to compare them side by side.
          </p>
          <Link
            to="/catalog"
            className="bg-bike-cyan text-bike-bg px-6 py-2.5 rounded font-bold uppercase text-sm tracking-wider hover:opacity-90"
            data-ocid="compare.browse.button"
          >
            Browse Catalog
          </Link>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="overflow-x-auto"
        >
          <table className="w-full" data-ocid="compare.table">
            <thead>
              <tr>
                <th className="text-left text-bike-muted text-xs uppercase tracking-wider font-semibold py-3 px-4 w-32">
                  Spec
                </th>
                {bikes.map((bike, idx) => (
                  <th key={bike.id} className="px-4 py-3">
                    <div
                      className="bg-bike-surface border border-bike-border rounded-lg p-4 relative"
                      data-ocid={`compare.item.${idx + 1}`}
                    >
                      <button
                        type="button"
                        onClick={() => removeBike(bike.id)}
                        className="absolute top-2 right-2 p-1 rounded hover:bg-bike-surface-2 text-bike-muted hover:text-bike-red transition-colors"
                        data-ocid={`compare.remove.button.${idx + 1}`}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                      <img
                        src={`https://picsum.photos/seed/${bike.id}/300/180`}
                        alt={bike.name}
                        className="w-full h-28 object-cover rounded mb-3"
                      />
                      <p className="text-bike-text font-bold text-sm text-left leading-snug">
                        {bike.name}
                      </p>
                      <p className="text-bike-muted text-xs text-left mt-0.5">
                        {bike.brand}
                      </p>
                      <p className="text-bike-cyan font-bold text-sm text-left mt-2">
                        {formatPrice(bike.priceMin, bike.priceMax)}
                      </p>
                    </div>
                  </th>
                ))}
                {bikes.length < 3 && (
                  <th className="px-4 py-3">
                    <Dialog open={modalOpen} onOpenChange={setModalOpen}>
                      <DialogTrigger asChild>
                        <button
                          type="button"
                          className="w-full h-full min-h-[160px] flex flex-col items-center justify-center gap-2 bg-bike-surface border border-dashed border-bike-border rounded-lg text-bike-muted hover:border-bike-cyan hover:text-bike-cyan transition-colors p-4"
                          data-ocid="compare.add_slot.open_modal_button"
                        >
                          <Plus className="w-8 h-8" />
                          <span className="text-xs font-semibold uppercase tracking-wider">
                            Add Bike
                          </span>
                        </button>
                      </DialogTrigger>
                    </Dialog>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {SPEC_ROWS.map((row, rowIdx) => (
                <tr
                  key={row.key}
                  className={
                    rowIdx % 2 === 0 ? "bg-bike-surface/50" : "bg-transparent"
                  }
                >
                  <td className="text-bike-muted text-xs uppercase tracking-wider font-semibold py-3 px-4">
                    {row.label}
                  </td>
                  {bikes.map((bike) => (
                    <td key={bike.id} className="px-4 py-3">
                      <div className="text-bike-text text-sm font-semibold text-center">
                        {getSpecValue(bike, row.key)}
                      </div>
                    </td>
                  ))}
                  {bikes.length < 3 && <td />}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}
    </div>
  );
}
