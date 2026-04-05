import { verifyEmail } from "@/services/auth.services";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  if (!body.email || !body.code) {
    return NextResponse.json(
      {
        message: "No se ingreso el email o el codigo",
      },
      {
        status: 400,
      },
    );
  }

  try {
    const token = await verifyEmail(body.email, body.code);

    return NextResponse.json(
      {
        message: "Codigo verificado con existo",
        token: token,
      },
      { status: 200 },
    );
  } catch (err) {
    return NextResponse.json(
      {
        message: err instanceof Error ? err.message : "Error desconocido",
      },
      {
        status: 401,
      },
    );
  }
}
