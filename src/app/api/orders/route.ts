import { NextResponse } from "next/server";
import { getOrders, saveOrder } from "@/lib/orders";

export async function GET() {
  try {
    const orders = await getOrders();
    return NextResponse.json(orders);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customerName, phone, wilaya, deliveryLocation, deliveryType, productId, productName, productPrice, shippingCost, totalPrice } = body;

    if (!customerName || !phone || !wilaya || !deliveryType || !productId || !productName) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const order = await saveOrder({
      customerName,
      phone,
      wilaya,
      deliveryLocation: deliveryLocation || "",
      deliveryType,
      productId,
      productName,
      productPrice: productPrice ?? 0,
      shippingCost: shippingCost ?? 0,
      totalPrice: totalPrice ?? 0,
    });

    return NextResponse.json(order, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save order" },
      { status: 500 }
    );
  }
}
