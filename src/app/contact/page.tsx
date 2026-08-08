import { socialIcons } from "@/data/social";

export const metadata = {
  title: "Contact | North East Thrift Shop",
};

export default function ContactPage() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold uppercase tracking-tight">
            Contact
          </h1>
          <p className="mt-4 text-zinc-600">
            Questions about an item or your order? Reach out — we&apos;re here to help.
          </p>
        </div>

        <div className="mt-12 space-y-6 rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Location
            </h3>
            <p className="mt-1 text-lg font-medium">Annaba, Algeria</p>
            <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">
              Delivery all wilaya available 
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Phone / WhatsApp
            </h3>
            <a
              href="https://wa.me/213657254374"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-lg font-medium transition-colors hover:text-zinc-600"
            >
              +213 657 254 374
            </a>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Follow Us
            </h3>
            <div className="mt-3 flex gap-4">
              {socialIcons.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 transition-all hover:border-black hover:bg-black hover:text-white"
                >
                  <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                    <path d={social.icon} />
                  </svg>
                </a>
              ))}
            </div>
            <p className="mt-3 text-sm text-zinc-600">@north_east.thrift</p>
          </div>
        </div>
      </div>
    </section>
  );
}
