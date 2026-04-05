import { getAuthUser } from "@/services/auth.services";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const header = req.headers.get("authorization");

  if (!header) {
    return NextResponse.json(
      {
        message: "Falta el authorization",
      },
      { status: 400 },
    );
  }

  try {
    const token = header.split(" ")[1];
    const user = await getAuthUser(token);

    return NextResponse.json(
      {
        email: user?.email,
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
      {
        status: 400,
      },
    );
  }
}

export async function PATCH(req: Request) {
  const header = req.headers.get("authorization");
  const body = await req.json();

  if (!header) {
    return NextResponse.json(
      {
        message: "Falta el authorization",
      },
      {
        status: 400,
      },
    );
  }

  try {
    const token = header.split(" ")[1];
    const user = await getAuthUser(token);

    await user.update({ ...body });

    return NextResponse.json(
      {
        user,
      },
      {
        status: 200,
      },
    );
  } catch (err) {
    return NextResponse.json(
      {
        message: err instanceof Error ? err.message : "Error desconocidos",
      },
      {
        status: 400,
      },
    );
  }
}
