import { NextResponse } from "next/server";
import { authSend } from "@/services/auth.services";

export async function POST(req: Request) {
  const body = await req.json();

  if (!body.email) {
    return NextResponse.json(
      {
        message: "Falta ingresar el email",
      },
      {
        status: 400,
      },
    );
  }

  const code = await authSend(body.email);

  return NextResponse.json(
    {
      message: "Codigo enviado con exito al email",
      code: code,
    },
    {
      status: 200,
    },
  );
}
