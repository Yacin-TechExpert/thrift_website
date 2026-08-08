"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function PromoBanner() {
  return (
    <section className="bg-zinc-100 py-4">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
        {[
          { src: "/images/preview.webp", alt: "Streetwear collection" },
          { src: "/images/preview-2.webp", alt: "Vintage finds" },
          { src: "/images/banner-1.jpg", alt: "Thrift aesthetic" },
        ].map((img, i) => (
          <motion.div
            key={img.src}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative aspect-[16/9] overflow-hidden rounded-xl"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/10" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
