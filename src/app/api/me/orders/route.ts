import { getAuthUser } from "@/services/auth.services";
import { getOrders } from "@/services/order.sevices";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const header = req.headers.get("authorization");

  if (!header) {
    return NextResponse.json(
      { message: "Falta authorization" },
      { status: 400 },
    );
  }

  try {
    const token = header.split(" ")[1];
    const user = await getAuthUser(token);

    const orders = await getOrders(user.id);

    return NextResponse.json(
      {
        orders,
      },
      { status: 200 },
    );
  } catch (err) {
    return NextResponse.json({
      message: err instanceof Error ? err.message : "Error desconocido",
    });
  }
}
