import jwt from "jsonwebtoken";

export function createToken(userId: number) {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET!);

  return token;
}

export function validateToken(token: string) {
  const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
    userId: string;
  };

  return decoded.userId;
}
