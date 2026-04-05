import { User } from "@/models/user";
import { AuthCode } from "@/models/authCode";
import crypto from "crypto";
import { createToken, validateToken } from "@/lib/jwt";

export async function authSend(email: string) {
  const [user, created] = await User.findOrCreate({
    where: { email },
  });

  const code = crypto.randomInt(100000, 999999).toString();
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

  await AuthCode.create({
    userId: user.id,
    code,
    expiresAt,
    used: false,
  });

  return code;
}

export async function verifyEmail(email: string, code: string) {
  const user = await User.findOne({ where: { email } });

  if (!user) {
    throw new Error("Error al buscar el usuario");
  }

  const auth = await AuthCode.findOne({
    where: { userId: user.id, code, used: false },
  });

  if (!auth) {
    throw new Error("Error al buscar el auth del usuario");
  }

  const now = new Date();

  if (auth.expiresAt < now) {
    throw new Error("Codigo expirado, vuelva a generar un codigo");
  }

  await AuthCode.update({ used: true }, { where: { userId: user.id } });
  const token = createToken(user.id);

  return token;
}

export async function getAuthUser(token: string) {
  const decoded = validateToken(token);

  if (!decoded) {
    throw new Error("Error al verificar el token");
  }

  const user = await User.findOne({ where: { id: decoded } });

  if (!user) {
    throw new Error("No se encontro al usuario");
  }

  return user;
}
