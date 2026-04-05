import { confirmOrder } from "@/services/order.sevices";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  try {
    await confirmOrder(body.resource);

    return NextResponse.json(
      {
        message: "Pago realizado",
      },
      { status: 200 },
    );
  } catch (err) {
    return NextResponse.json(
      {
        message: err instanceof Error ? err.message : "Error desconocido",
      },
      { status: 400 },
    );
  }
}
