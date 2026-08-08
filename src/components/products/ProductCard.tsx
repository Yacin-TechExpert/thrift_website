"use client";

import { motion } from "framer-motion";
import { Product } from "@/types";
import { useOrderModal } from "@/components/providers/OrderModalProvider";
import { formatPrice } from "@/lib/format";
import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { openOrderModal, openSizeChart } = useOrderModal();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images =
    product.images && product.images.length > 0
      ? product.images
      : product.image
      ? [product.image]
      : [];

  const handleOrderClick = () => {
    // If product has a measurement image, show size chart first
    if (product.measurementImage) {
      openSizeChart(product);
    } else {
      openOrderModal(product);
    }
  };

  // Auto-swap every 2 seconds if there are multiple images
  const next = useCallback(() => {
    if (images.length > 1) {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }
  }, [images.length]);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(next, 2000);
    return () => clearInterval(interval);
  }, [images.length, next]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-xl"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-zinc-100">
        {images.length > 0 ? (
          <>
            <Image
              src={images[currentImageIndex]}
              alt={product.name}
              fill
              className="object-cover transition-all duration-700"
            />
            {images.length > 1 && (
              <>
                {/* Dot indicators */}
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 z-10">
                  {images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === currentImageIndex
                          ? "bg-white w-4"
                          : "bg-white/50 w-1.5"
                      }`}
                      aria-label={`View image ${idx + 1}`}
                    />
                  ))}
                </div>

                {/* Left arrow — always visible, not hidden */}
                <button
                  onClick={() =>
                    setCurrentImageIndex((prev) =>
                      prev === 0 ? images.length - 1 : prev - 1
                    )
                  }
                  className="absolute left-2 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/80 p-2 transition-opacity hover:bg-white"
                  aria-label="Previous image"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                {/* Right arrow — always visible, not hidden */}
                <button
                  onClick={() =>
                    setCurrentImageIndex((prev) =>
                      prev === images.length - 1 ? 0 : prev + 1
                    )
                  }
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/80 p-2 transition-opacity hover:bg-white"
                  aria-label="Next image"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-zinc-400">
            <svg className="h-12 w-12 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs uppercase tracking-widest">Add Photo</span>
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/5" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-700 backdrop-blur-sm">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-display text-base font-semibold uppercase tracking-wide text-zinc-900 sm:text-lg">
          {product.name}
        </h3>
        <p className="mt-1 text-lg font-bold text-zinc-900">
          {formatPrice(product.price)}{" "}
          <span className="text-sm font-normal text-zinc-500">DZD</span>
        </p>
        <button
          type="button"
          onClick={handleOrderClick}
          className="mt-4 w-full rounded-full bg-black py-3 text-xs font-semibold uppercase tracking-widest text-white transition-all hover:bg-zinc-800 active:scale-[0.98]"
        >
          Order Now
        </button>
      </div>
    </motion.article>
  );
}