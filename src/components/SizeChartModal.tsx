"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/types";
import Image from "next/image";
import { useOrderModal } from "@/components/providers/OrderModalProvider";

interface SizeChartModalProps {
  isOpen: boolean;
  product: Product | null;
  onConfirm: () => void;
  onClose: () => void;
}

function SizeChartModalContent({
  isOpen,
  product,
  onConfirm,
  onClose,
}: SizeChartModalProps) {
  return (
    <AnimatePresence>
      {isOpen && product && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-2xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              {/* Header */}
              <div className="bg-black px-6 py-4 flex items-center justify-between">
                <h2 className="font-display text-xl font-bold uppercase tracking-tight text-white">
                  Size Chart - {product.name}
                </h2>
                <button
                  onClick={onClose}
                  className="text-white/80 hover:text-white transition-colors"
                  aria-label="Close"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-center text-zinc-600 mb-6">
                  Please review the size measurements below before confirming your order.
                </p>

                {/* Measurement Image */}
                {product.measurementImage && (
                  <div className="relative aspect-[4/3] w-full bg-zinc-100 rounded-xl overflow-hidden mb-6">
                    <Image
                      src={product.measurementImage}
                      alt="Size measurements"
                      fill
                      className="object-contain"
                    />
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={onClose}
                    className="px-8 py-3 rounded-full border-2 border-black text-sm font-semibold uppercase tracking-widest text-black transition-all hover:bg-zinc-100 active:scale-[0.98]"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={onConfirm}
                    className="px-8 py-3 rounded-full bg-black text-sm font-semibold uppercase tracking-widest text-white transition-all hover:bg-zinc-800 active:scale-[0.98]"
                  >
                    Confirm & Proceed to Order
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function SizeChartModal() {
  const { isSizeChartOpen, selectedProduct, confirmSizeChart, closeSizeChart } = useOrderModal();

  return (
    <SizeChartModalContent
      isOpen={isSizeChartOpen}
      product={selectedProduct}
      onConfirm={confirmSizeChart}
      onClose={closeSizeChart}
    />
  );
}
