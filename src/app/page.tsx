import Hero from "@/components/home/Hero";
import PromoBanner from "@/components/home/PromoBanner";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Hero />
      <PromoBanner />

      <FeaturedProducts />

      <section className="bg-zinc-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Image
            src="/images/logo.png"
            alt="North East Thrift Shop"
            width={200}
            height={200}
            className="mx-auto h-24 w-auto"
          />
          <Link
            href="/shop"
            className="mt-8 inline-block rounded-full bg-white px-8 py-3 text-xs font-semibold uppercase tracking-widest text-black transition-all hover:bg-zinc-200"
          >
            Start Shopping
          </Link>
        </div>
      </section>
    </>
  );
}
