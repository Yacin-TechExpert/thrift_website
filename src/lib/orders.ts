import { supabase } from "./supabase";
import { Order } from "@/types";

export async function getOrders(): Promise<Order[]> {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("order_date", { ascending: false });

  if (error) {
    console.error("Error fetching orders:", error);
    return [];
  }

  // Convert snake_case from Supabase to camelCase for TypeScript
  return (data || []).map((order) => ({
    id: order.id,
    customerName: order.customer_name,
    phone: order.phone,
    wilaya: order.wilaya,
    deliveryLocation: order.delivery_location,
    deliveryType: order.delivery_type as "home" | "bureau",
    productId: order.product_id,
    productName: order.product_name,
    productPrice: order.product_price,
    shippingCost: order.shipping_cost,
    totalPrice: order.total_price,
    orderDate: order.order_date,
    accepted: order.accepted,
    delivered: order.delivered,
  }));
}

export async function saveOrder(
  order: Omit<Order, "id" | "orderDate" | "accepted" | "delivered">
): Promise<Order> {
  const newOrder = {
    id: crypto.randomUUID(),
    customer_name: order.customerName,
    phone: order.phone,
    wilaya: order.wilaya,
    delivery_location: order.deliveryLocation,
    delivery_type: order.deliveryType,
    product_id: order.productId,
    product_name: order.productName,
    product_price: order.productPrice,
    shipping_cost: order.shippingCost,
    total_price: order.totalPrice,
    order_date: new Date().toISOString(),
    accepted: false,
    delivered: false,
  };

  const { data, error } = await supabase.from("orders").insert(newOrder).select().single();

  if (error) {
    console.error("Error saving order:", error);
    throw new Error("Failed to save order");
  }

  return {
    id: data.id,
    customerName: data.customer_name,
    phone: data.phone,
    wilaya: data.wilaya,
    deliveryLocation: data.delivery_location,
    deliveryType: data.delivery_type as "home" | "bureau",
    productId: data.product_id,
    productName: data.product_name,
    productPrice: data.product_price,
    shippingCost: data.shipping_cost,
    totalPrice: data.total_price,
    orderDate: data.order_date,
    accepted: data.accepted,
    delivered: data.delivered,
  };
}

export async function deleteOrder(id: string): Promise<boolean> {
  const { error } = await supabase.from("orders").delete().eq("id", id);

  if (error) {
    console.error("Error deleting order:", error);
    return false;
  }

  return true;
}

export async function markOrderDelivered(id: string): Promise<Order | null> {
  const { data, error } = await supabase
    .from("orders")
    .update({ delivered: true })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Error marking order as delivered:", error);
    return null;
  }

  return {
    id: data.id,
    customerName: data.customer_name,
    phone: data.phone,
    wilaya: data.wilaya,
    deliveryLocation: data.delivery_location,
    deliveryType: data.delivery_type as "home" | "bureau",
    productId: data.product_id,
    productName: data.product_name,
    productPrice: data.product_price,
    shippingCost: data.shipping_cost,
    totalPrice: data.total_price,
    orderDate: data.order_date,
    accepted: data.accepted,
    delivered: data.delivered,
  };
}

export async function markOrderAccepted(id: string): Promise<Order | null> {
  const { data, error } = await supabase
    .from("orders")
    .update({ accepted: true })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Error marking order as accepted:", error);
    return null;
  }

  return {
    id: data.id,
    customerName: data.customer_name,
    phone: data.phone,
    wilaya: data.wilaya,
    deliveryLocation: data.delivery_location,
    deliveryType: data.delivery_type as "home" | "bureau",
    productId: data.product_id,
    productName: data.product_name,
    productPrice: data.product_price,
    shippingCost: data.shipping_cost,
    totalPrice: data.total_price,
    orderDate: data.order_date,
    accepted: data.accepted,
    delivered: data.delivered,
  };
}
