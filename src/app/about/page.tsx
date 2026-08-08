import Image from "next/image";

export const metadata = {
  title: "About | North East Thrift Shop",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Section with Background */}
      <section className="relative min-h-[60vh] overflow-hidden bg-zinc-950">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/mountain2.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        
        <div className="relative mx-auto flex min-h-[60vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
          <Image
            src="/images/logo.png"
            alt="North East Thrift Shop"
            width={180}
            height={180}
            className="mx-auto h-28 w-auto"
          />
          <h1 className="font-display mt-8 text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl lg:text-6xl">
            About Us
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">
            North East Thrift Shop is a vintage clothing store based in Annaba, offering
            carefully selected thrift and streetwear pieces for every style. From vintage
            T-shirts and jeans to caps and chemises, every item is chosen to bring unique
            fashion and timeless vibes to your wardrobe.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-100">
              <Image
                src="/images/mountain3.jpg"
                alt="Our mission"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-black sm:text-4xl">
                Our Mission
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-zinc-700">
                Fashion shouldn&apos;t cost the earth. We believe in giving clothes a second life,
                finding hidden gems, and building a community of style-conscious thrifters
                who value uniqueness over fast fashion.
              </p>
              <ul className="mt-8 space-y-4">
                <li className="flex items-center gap-3 text-base text-zinc-700">
                  <span className="flex h-2 w-2 rounded-full bg-black" />
                  Curated vintage & streetwear selection
                </li>
                <li className="flex items-center gap-3 text-base text-zinc-700">
                  <span className="flex h-2 w-2 rounded-full bg-black" />
                  Affordable prices
                </li>
                <li className="flex items-center gap-3 text-base text-zinc-700">
                  <span className="flex h-2 w-2 rounded-full bg-black" />
                  Delivery all wilaya
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
