"use client";

import { useState, FormEvent, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useOrderModal } from "@/components/providers/OrderModalProvider";
import { formatPrice } from "@/lib/format";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { getShippingRate } from "@/data/shipping";

const WILAYAS = [
  { value: "Adrar", label: "Adrar (01)" },
  { value: "Chlef", label: "Chlef (02)" },
  { value: "Laghouat", label: "Laghouat (03)" },
  { value: "Oum El Bouaghi", label: "Oum El Bouaghi (04)" },
  { value: "Batna", label: "Batna (05)" },
  { value: "Béjaïa", label: "Béjaïa (06)" },
  { value: "Biskra", label: "Biskra (07)" },
  { value: "Béchar", label: "Béchar (08)" },
  { value: "Blida", label: "Blida (09)" },
  { value: "Bouira", label: "Bouira (10)" },
  { value: "Tamanrasset", label: "Tamanrasset (11)" },
  { value: "Tébessa", label: "Tébessa (12)" },
  { value: "Tlemcen", label: "Tlemcen (13)" },
  { value: "Tiaret", label: "Tiaret (14)" },
  { value: "Tizi Ouzou", label: "Tizi Ouzou (15)" },
  { value: "Alger", label: "Alger (16)" },
  { value: "Djelfa", label: "Djelfa (17)" },
  { value: "Jijel", label: "Jijel (18)" },
  { value: "Sétif", label: "Sétif (19)" },
  { value: "Saïda", label: "Saïda (20)" },
  { value: "Skikda", label: "Skikda (21)" },
  { value: "Sidi Bel Abbès", label: "Sidi Bel Abbès (22)" },
  { value: "Annaba", label: "Annaba (23)" },
  { value: "Guelma", label: "Guelma (24)" },
  { value: "Constantine", label: "Constantine (25)" },
  { value: "Médéa", label: "Médéa (26)" },
  { value: "Mostaganem", label: "Mostaganem (27)" },
  { value: "M'Sila", label: "M'Sila (28)" },
  { value: "Mascara", label: "Mascara (29)" },
  { value: "Ouargla", label: "Ouargla (30)" },
  { value: "Oran", label: "Oran (31)" },
  { value: "El Bayadh", label: "El Bayadh (32)" },
  { value: "Illizi", label: "Illizi (33)" },
  { value: "Bordj Bou Arreridj", label: "Bordj Bou Arreridj (34)" },
  { value: "Boumerdès", label: "Boumerdès (35)" },
  { value: "El Tarf", label: "El Tarf (36)" },
  { value: "Tindouf", label: "Tindouf (37)" },
  { value: "Tissemsilt", label: "Tissemsilt (38)" },
  { value: "El Oued", label: "El Oued (39)" },
  { value: "Khenchela", label: "Khenchela (40)" },
  { value: "Souk Ahras", label: "Souk Ahras (41)" },
  { value: "Tipaza", label: "Tipaza (42)" },
  { value: "Mila", label: "Mila (43)" },
  { value: "Aïn Defla", label: "Aïn Defla (44)" },
  { value: "Naâma", label: "Naâma (45)" },
  { value: "Aïn Témouchent", label: "Aïn Témouchent (46)" },
  { value: "Ghardaïa", label: "Ghardaïa (47)" },
  { value: "Relizane", label: "Relizane (48)" },
  { value: "Timimoun", label: "Timimoun (49)" },
  { value: "Bordj Badji Mokhtar", label: "Bordj Badji Mokhtar (50)" },
  { value: "Ouled Djellal", label: "Ouled Djellal (51)" },
  { value: "Béni Abbès", label: "Béni Abbès (52)" },
  { value: "In Salah", label: "In Salah (53)" },
  { value: "In Guezzam", label: "In Guezzam (54)" },
  { value: "Touggourt", label: "Touggourt (55)" },
  { value: "Djanet", label: "Djanet (56)" },
  { value: "El M'Ghair", label: "El M'Ghair (57)" },
  { value: "El Meniaa", label: "El Meniaa (58)" },
];

export default function OrderModal() {
  const { isOpen, selectedProduct, closeOrderModal } = useOrderModal();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    wilaya: "",
    deliveryLocation: "",
    deliveryType: "home" as "home" | "bureau",
  });

  const resetForm = () => {
    setForm({ customerName: "", phone: "", wilaya: "", deliveryLocation: "", deliveryType: "home" });
    setSuccess(false);
    setError("");
  };

  const isFreeDelivery = form.wilaya === "Annaba" &&
    (form.deliveryLocation.toLowerCase().includes("les allemends") ||
     form.deliveryLocation.toLowerCase().includes("centre ville"));

  const shippingRate = getShippingRate(form.wilaya);
  const shippingCost = isFreeDelivery
    ? 0
    : form.deliveryType === "home"
    ? shippingRate?.homePrice || 0
    : shippingRate?.bureauPrice || 0;
  const totalPrice = (selectedProduct?.price || 0) + shippingCost;

  const handleClose = () => {
    closeOrderModal();
    setTimeout(resetForm, 300);
  };

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.touchAction = 'none';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.touchAction = '';
      document.documentElement.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.touchAction = '';
      document.documentElement.style.overflow = '';
    };
  }, [isOpen]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          productId: selectedProduct.id,
          productName: selectedProduct.name,
          productPrice: selectedProduct.price,
          shippingCost,
          totalPrice,
        }),
      });

      if (!res.ok) throw new Error("Failed to submit order");

      setSuccess(true);
      setTimeout(handleClose, 2500);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && selectedProduct && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed left-1/2 top-1/2 z-[101] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-2xl touch-auto"
          >
            {success ? (
              <div className="flex flex-col p-6 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100"
                >
                  <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
                <h3 className="font-display text-xl font-bold uppercase">Order Placed!</h3>
                <p className="mt-2 text-sm text-zinc-500">We&apos;ll contact you soon to confirm delivery.</p>
              </div>
            ) : (
              <>
                <div className="flex flex-1 flex-col overflow-hidden">
                  <div className="flex-1 overflow-y-auto p-6 touch-auto overscroll-contain">
                    <div className="mb-6 flex items-start justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-widest text-zinc-500">Ordering</p>
                        <h3 className="font-display text-lg font-bold uppercase">{selectedProduct.name}</h3>
                        <p className="text-sm text-zinc-600">{formatPrice(selectedProduct.price)} DZD</p>
                      </div>
                      <button
                        type="button"
                        onClick={handleClose}
                        className="rounded-full p-1 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
                        aria-label="Close"
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>

                    <div className="mb-6 rounded-lg bg-zinc-50 p-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-600">Product Price</span>
                        <span className="font-medium">{formatPrice(selectedProduct.price)} DZD</span>
                      </div>
                      {form.wilaya && (
                        <>
                          <div className="mt-2 flex justify-between text-sm">
                            <span className="text-zinc-600">Shipping ({form.deliveryType === 'home' ? 'Home' : 'Bureau'})</span>
                            <span className="font-medium">
                              {isFreeDelivery ? (
                                <span className="text-green-600">FREE</span>
                              ) : (
                                formatPrice(shippingCost) + " DZD"
                              )}
                            </span>
                          </div>
                          {shippingRate && !isFreeDelivery && (
                            <p className="mt-1 text-xs text-zinc-500">
                              Delivery: {shippingRate.delay}
                            </p>
                          )}
                        </>
                      )}
                      <div className="mt-3 flex justify-between border-t border-zinc-200 pt-3">
                        <span className="font-semibold text-zinc-900">Total</span>
                        <span className="font-bold text-lg text-zinc-900">{formatPrice(totalPrice)} DZD</span>
                      </div>
                    </div>

                    <form id="order-form" onSubmit={handleSubmit} className="space-y-4 pb-24">
                      <div>
                        <label htmlFor="customerName" className="mb-1 block text-xs font-medium uppercase tracking-wider text-zinc-600">
                          Full Name
                        </label>
                        <input
                          id="customerName"
                          type="text"
                          required
                          value={form.customerName}
                          onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                          className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-base transition-colors focus:border-black focus:outline-none focus:ring-1 focus:ring-black sm:py-2.5 sm:text-sm"
                          placeholder="Your full name"
                          inputMode="text"
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="mb-1 block text-xs font-medium uppercase tracking-wider text-zinc-600">
                          Phone Number
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-base transition-colors focus:border-black focus:outline-none focus:ring-1 focus:ring-black sm:py-2.5 sm:text-sm"
                          placeholder="05XX XX XX XX"
                          inputMode="tel"
                        />
                      </div>

                      <div>
                        <label htmlFor="wilaya" className="mb-1 block text-xs font-medium uppercase tracking-wider text-zinc-600">
                          Wilaya
                        </label>
                        <select
                          id="wilaya"
                          required
                          value={form.wilaya}
                          onChange={(e) => setForm({ ...form, wilaya: e.target.value })}
                          className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-base transition-colors focus:border-black focus:outline-none focus:ring-1 focus:ring-black sm:py-2.5 sm:text-sm"
                        >
                          {WILAYAS.map((w) => (
                            <option key={w.value} value={w.value}>{w.label}</option>
                          ))}
                        </select>
                        <p className="mt-1.5 text-xs text-green-700">
                          Delivery available to all wilayas
                        </p>
                      </div>

                      <div>
                        <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-600">
                          Delivery Type
                        </label>
                        <div className="flex gap-4">
                          <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-lg border border-zinc-300 bg-white p-3 transition-colors has-[:checked]:border-black has-[:checked]:bg-zinc-50">
                            <input
                              type="radio"
                              name="deliveryType"
                              value="home"
                              checked={form.deliveryType === "home"}
                              onChange={(e) => setForm({ ...form, deliveryType: e.target.value as "home" | "bureau" })}
                              className="hidden"
                            />
                            <div className={`h-4 w-4 rounded-full border-2 ${form.deliveryType === "home" ? "border-black bg-black" : "border-zinc-300"}`} />
                            <span className="text-sm">Home Delivery</span>
                          </label>
                          <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-lg border border-zinc-300 bg-white p-3 transition-colors has-[:checked]:border-black has-[:checked]:bg-zinc-50">
                            <input
                              type="radio"
                              name="deliveryType"
                              value="bureau"
                              checked={form.deliveryType === "bureau"}
                              onChange={(e) => setForm({ ...form, deliveryType: e.target.value as "home" | "bureau" })}
                              className="hidden"
                            />
                            <div className={`h-4 w-4 rounded-full border-2 ${form.deliveryType === "bureau" ? "border-black bg-black" : "border-zinc-300"}`} />
                            <span className="text-sm">Bureau Pickup</span>
                          </label>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="deliveryLocation" className="mb-1 block text-xs font-medium uppercase tracking-wider text-zinc-600">
                          Delivery Location
                        </label>
                        <textarea
                          id="deliveryLocation"
                          required
                          rows={3}
                          value={form.deliveryLocation}
                          onChange={(e) => setForm({ ...form, deliveryLocation: e.target.value })}
                          className="w-full resize-none rounded-lg border border-zinc-300 px-4 py-3 text-base transition-colors focus:border-black focus:outline-none focus:ring-1 focus:ring-black sm:py-2.5 sm:text-sm"
                          placeholder="Describe the exact place to receive your item (neighborhood, street, landmark...)"
                        />
                      </div>

                      {error && (
                        <p className="text-sm text-red-600">{error}</p>
                      )}
                    </form>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    type="submit"
                    form="order-form"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-black py-4 text-sm font-semibold uppercase tracking-widest text-white transition-all hover:bg-zinc-800 disabled:opacity-60 sm:py-3.5 sm:text-xs"
                  >
                    {loading ? <LoadingSpinner size="sm" /> : "Confirm Order"}
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
