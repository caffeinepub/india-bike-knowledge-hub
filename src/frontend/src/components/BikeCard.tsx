import { Link } from "@tanstack/react-router";
import { Fuel, Heart, Zap } from "lucide-react";
import { useState } from "react";
import type { Bike } from "../backend.d";

interface BikeCardProps {
  bike: Bike;
  index?: number;
}

const BIKE_IMAGES: Record<string, string> = {
  "hero-splendor": "/assets/generated/hero-splendor.dim_400x250.jpg",
  "honda-activa": "/assets/generated/honda-activa.dim_400x250.jpg",
  "bajaj-pulsar": "/assets/generated/bajaj-pulsar.dim_400x250.jpg",
  "tvs-jupiter": "/assets/generated/tvs-jupiter.dim_400x250.jpg",
  "yamaha-fzs": "/assets/generated/yamaha-fzs.dim_400x250.jpg",
  "re-classic": "/assets/generated/re-classic.dim_400x250.jpg",
  "ktm-rc200": "/assets/generated/ktm-rc200.dim_400x250.jpg",
  "ola-s1": "/assets/generated/ola-s1.dim_400x250.jpg",
  "tvs-ntorq": "/assets/generated/tvs-ntorq.dim_400x250.jpg",
  "hero-pleasure": "/assets/generated/hero-pleasure.dim_400x250.jpg",
  "bajaj-platina": "/assets/generated/bajaj-platina.dim_400x250.jpg",
  "honda-shine": "/assets/generated/honda-shine.dim_400x250.jpg",
  "ather-450x": "/assets/generated/ather-450x.dim_400x250.jpg",
  "bajaj-chetak": "/assets/generated/bajaj-chetak.dim_400x250.jpg",
  "tvs-apache": "/assets/generated/tvs-apache.dim_400x250.jpg",
  "yamaha-rayzr": "/assets/generated/yamaha-rayzr.dim_400x250.jpg",
  "hero-passion": "/assets/generated/hero-passion.dim_400x250.jpg",
  "tvs-xl100": "/assets/generated/tvs-xl100.dim_400x250.jpg",
  "ktm-duke": "/assets/generated/ktm-duke.dim_400x250.jpg",
  "re-hunter": "/assets/generated/re-hunter.dim_400x250.jpg",
  "honda-dio": "/assets/generated/honda-dio.dim_400x250.jpg",
};

function formatPrice(min: bigint, max: bigint) {
  const minL = (Number(min) / 100000).toFixed(1);
  const maxL = (Number(max) / 100000).toFixed(1);
  if (minL === maxL) return `₹${minL}L`;
  return `₹${minL}L – ₹${maxL}L`;
}

export default function BikeCard({ bike, index = 0 }: BikeCardProps) {
  const [liked, setLiked] = useState(false);
  const imageSrc =
    BIKE_IMAGES[bike.id] ?? `https://picsum.photos/seed/${bike.id}/400/250`;

  return (
    <div
      className="relative bg-bike-surface border border-bike-border rounded-lg overflow-hidden group card-glow transition-all duration-300 hover:-translate-y-1"
      data-ocid={`bikes.item.${index + 1}`}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-48">
        <img
          src={imageSrc}
          alt={bike.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bike-surface via-transparent to-transparent opacity-60" />
        <span className="absolute top-3 left-3 bg-bike-bg/80 text-bike-cyan text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded">
          {bike.category}
        </span>
        <button
          type="button"
          className="absolute top-3 right-3 p-1.5 rounded-full bg-bike-bg/60 backdrop-blur-sm hover:bg-bike-bg/90 transition-colors"
          onClick={(e) => {
            e.preventDefault();
            setLiked((v) => !v);
          }}
          aria-label={liked ? "Unlike" : "Like"}
          data-ocid={`bikes.toggle.${index + 1}`}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              liked ? "fill-bike-red text-bike-red" : "text-bike-muted"
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-bold text-bike-text text-sm leading-tight">
            {bike.name}
          </h3>
          <span className="text-bike-muted text-xs whitespace-nowrap">
            {bike.brand}
          </span>
        </div>

        <p className="text-bike-cyan font-bold text-base mb-3">
          {formatPrice(bike.priceMin, bike.priceMax)}
        </p>

        <div className="flex items-center gap-4 text-xs text-bike-muted mb-4">
          <span className="flex items-center gap-1">
            <Zap className="w-3 h-3 text-bike-cyan" />
            {Number(bike.engineCC)}cc
          </span>
          <span className="flex items-center gap-1">
            <Fuel className="w-3 h-3 text-bike-cyan" />
            {bike.mileage}
          </span>
          <span className="bg-bike-bg/60 px-2 py-0.5 rounded text-bike-muted uppercase text-xs">
            {bike.bikeType}
          </span>
        </div>

        <Link
          to="/bikes/$id"
          params={{ id: bike.id }}
          className="block w-full text-center bg-bike-cyan text-bike-bg text-xs font-bold uppercase tracking-widest py-2 rounded hover:opacity-90 transition-opacity"
          data-ocid={`bikes.button.${index + 1}`}
        >
          EXPLORE
        </Link>
      </div>
    </div>
  );
}
