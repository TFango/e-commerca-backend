import { getAuthUser } from "@/services/auth.services";
import { getOrder } from "@/services/order.sevices";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: number }> },
) {
  const { id } = await params;
  const header = req.headers.get("authorization");

  if (!header) {
    return NextResponse.json(
      {
        message: "Falta authorization",
      },
      { status: 400 },
    );
  }

  try {
    const token = header.split(" ")[1];
    const user = await getAuthUser(token);

    const order = await getOrder(id);

    if (order?.userId != user.id) {
      return NextResponse.json(
        { message: "Esta orden no pertenece a tu usuario" },
        { status: 403 },
      );
    }

    return NextResponse.json(
      {
        order,
      },
      {
        status: 200,
      },
    );
  } catch (err) {
    return NextResponse.json(
      { message: err instanceof Error ? err.message : "Error desconocido" },
      { status: 400 },
    );
  }
}
