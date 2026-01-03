import jwt from "jsonwebtoken";

export const signToken = (id: string) =>
  jwt.sign({ id }, "secret", { expiresIn: "7d" });
