import { NextResponse } from "next/server";
import { deleteOrder, markOrderDelivered, markOrderAccepted } from "@/lib/orders";
import { auth } from "@clerk/nextjs/server";

const ADMIN_USER_ID = process.env.ADMIN_USER_ID || "";

async function checkAdminAuth() {
  const { userId } = await auth();
  
  if (!userId) {
    return { authorized: false, error: "Unauthorized", status: 401 };
  }

  if (ADMIN_USER_ID && userId !== ADMIN_USER_ID) {
    return { authorized: false, error: "Forbidden - Admin access only", status: 403 };
  }

  return { authorized: true };
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authCheck = await checkAdminAuth();
    if (!authCheck.authorized) {
      return NextResponse.json({ error: authCheck.error }, { status: authCheck.status });
    }

    const { id } = await params;
    const body = await request.json();

    if (body.action === "accept") {
      const order = await markOrderAccepted(id);
      if (!order) {
        return NextResponse.json({ error: "Order not found" }, { status: 404 });
      }
      return NextResponse.json(order);
    }

    if (body.action === "deliver") {
      const order = await markOrderDelivered(id);
      if (!order) {
        return NextResponse.json({ error: "Order not found" }, { status: 404 });
      }
      return NextResponse.json(order);
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch {
    return NextResponse.json(
      { error: "Failed to update order" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authCheck = await checkAdminAuth();
    if (!authCheck.authorized) {
      return NextResponse.json({ error: authCheck.error }, { status: authCheck.status });
    }

    const { id } = await params;
    const deleted = await deleteOrder(id);
    if (!deleted) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete order" },
      { status: 500 }
    );
  }
}
