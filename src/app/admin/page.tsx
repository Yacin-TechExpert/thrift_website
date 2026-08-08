"use client";

import { useEffect, useState, useCallback } from "react";
import { Order } from "@/types";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { formatPrice } from "@/lib/format";
import { motion } from "framer-motion";
import { useAuth } from "@clerk/nextjs";

export default function AdminDashboard() {
  const { isLoaded, userId } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    try {
      const res = await fetch("/api/orders");
      const data = await res.json();
      setOrders(data);
    } catch {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isLoaded && userId) {
      fetchOrders();
    }
  }, [isLoaded, userId, fetchOrders]);

  // Redirect if not authenticated
  useEffect(() => {
    if (isLoaded && !userId) {
      window.location.href = "/sign-in?redirect_url=/admin";
    }
  }, [isLoaded, userId]);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this order permanently?")) return;
    setActionLoading(id);
    try {
      await fetch(`/api/orders/${id}`, { method: "DELETE" });
      setOrders((prev) => prev.filter((o) => o.id !== id));
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeliver = async (id: string) => {
    setActionLoading(id);
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "deliver" }),
      });
      const updated = await res.json();
      setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)));
    } finally {
      setActionLoading(null);
    }
  };

  const handleAccept = async (id: string) => {
    setActionLoading(id);
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "accept" }),
      });
      const updated = await res.json();
      setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)));
    } finally {
      setActionLoading(null);
    }
  };

  const filtered = orders.filter((order) => {
    const q = search.toLowerCase();
    return (
      (order.customerName?.toLowerCase() || "").includes(q) ||
      (order.phone || "").includes(q) ||
      (order.productName?.toLowerCase() || "").includes(q) ||
      (order.wilaya?.toLowerCase() || "").includes(q) ||
      (order.deliveryLocation?.toLowerCase() || "").includes(q)
    );
  });

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="min-h-screen bg-zinc-100 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold uppercase tracking-tight">
              Admin Dashboard
            </h1>
            <p className="mt-1 text-sm text-zinc-500">
              {orders.length} total orders · {orders.filter((o) => !o.accepted).length} pending · {orders.filter((o) => o.accepted && !o.delivered).length} accepted
            </p>
          </div>
          <button
            type="button"
            onClick={() => { setLoading(true); fetchOrders(); }}
            className="rounded-full border border-zinc-300 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-widest transition-colors hover:bg-zinc-50"
          >
            Refresh
          </button>
        </div>

        <div className="mb-6">
          <input
            type="search"
            placeholder="Search by name, phone, product, wilaya..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-base focus:border-black focus:outline-none focus:ring-1 focus:ring-black sm:max-w-md sm:text-sm"
            inputMode="search"
          />
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <LoadingSpinner size="lg" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white py-20 text-center">
            <p className="text-zinc-500">
              {search ? "No orders match your search." : "No orders yet. They'll appear here when customers place orders."}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((order, i) => (
              <motion.div
                key={order.id || `order-${i}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`rounded-2xl border bg-white p-5 shadow-sm transition-colors ${
                  order.delivered ? "border-green-200 bg-green-50/30" : order.accepted ? "border-blue-200 bg-blue-50/30" : "border-zinc-200"
                }`}
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="grid flex-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Customer</p>
                      <p className="font-medium">{order.customerName}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Phone</p>
                      <p className="font-medium">{order.phone}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Wilaya</p>
                      <p className="font-medium">{order.wilaya}</p>
                    </div>
                    <div className="sm:col-span-2 lg:col-span-3">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Delivery Place</p>
                      <p className="text-sm text-zinc-700">{order.deliveryLocation}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Product</p>
                      <p className="font-medium">{order.productName}</p>
                      <p className="text-sm text-zinc-500">{formatPrice(order.productPrice)} DZD</p>
                      {order.totalPrice && (
                        <p className="text-xs font-semibold text-zinc-900">Total: {formatPrice(order.totalPrice)} DZD</p>
                      )}
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Order Date</p>
                      <p className="text-sm">{formatDate(order.orderDate)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Status</p>
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase ${
                          order.delivered
                            ? "bg-green-100 text-green-800"
                            : order.accepted
                            ? "bg-blue-100 text-blue-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {order.delivered ? "Delivered" : order.accepted ? "Accepted" : "Pending"}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    {!order.accepted && (
                      <button
                        type="button"
                        disabled={actionLoading === order.id}
                        onClick={() => handleAccept(order.id)}
                        className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
                      >
                        {actionLoading === order.id ? "..." : "Accept"}
                      </button>
                    )}
                    {order.accepted && !order.delivered && (
                      <button
                        type="button"
                        disabled={actionLoading === order.id}
                        onClick={() => handleDeliver(order.id)}
                        className="rounded-full bg-green-600 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-green-700 disabled:opacity-50"
                      >
                        {actionLoading === order.id ? "..." : "Mark Delivered"}
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={actionLoading === order.id}
                      onClick={() => handleDelete(order.id)}
                      className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-red-700 transition-colors hover:bg-red-100 disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
