import { getAuthUser } from "@/services/auth.services";
import { createOrder } from "@/services/order.sevices";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { searchParams } = new URL(req.url);
  const header = req.headers.get("authorization");

  if (!header) {
    return NextResponse.json(
      { message: "Falta authorization" },
      { status: 400 },
    );
  }

  const token = header.split(" ")[1];
  const productId = searchParams.get("productId");

  if (!productId) {
    return NextResponse.json({ message: "Falta productId" }, { status: 400 });
  }

  try {
    const user = await getAuthUser(token);

    const order = await createOrder(user.id, productId);

    return NextResponse.json({
      orderId: order.orderId,
      url: order.url,
    });
  } catch (err) {
    return NextResponse.json(
      {
        message: err instanceof Error ? err.message : "Error desconocido",
      },
      {
        status: 400,
      },
    );
  }
}
