import { listProduct } from "@/services/product.services";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  try {
    const product = await listProduct(id);

    return NextResponse.json(
      {
        product,
      },
      {
        status: 200,
      },
    );
  } catch (err) {
    return NextResponse.json(
      {
        message: err instanceof Error ? err.message : "Error desconocido",
      },
      { status: 404 },
    );
  }
}
