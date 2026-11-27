import { NextResponse } from "next/server";
import { getOrders, saveOrder } from "@/lib/orders";
import { auth } from "@clerk/nextjs/server";

const ADMIN_USER_ID = process.env.ADMIN_USER_ID || "";

// Simple in-memory rate limiter
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 5; // 5 requests per window
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute window

function checkRateLimit(identifier: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(identifier);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(identifier, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (record.count >= RATE_LIMIT) {
    return false;
  }

  record.count++;
  return true;
}

export async function GET() {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    if (ADMIN_USER_ID && userId !== ADMIN_USER_ID) {
      return NextResponse.json(
        { error: "Forbidden - Admin access only" },
        { status: 403 }
      );
    }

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
    // Rate limiting based on IP
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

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
