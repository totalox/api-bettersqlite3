import { authSchemaType } from "./auth.schema";
import db from "../../lib/sqlite";
import bcrypt from "bcrypt";

export async function RegisterService({ email, password }: authSchemaType) {
  const passwordHashed = await bcrypt.hash(password, 10);
  const newUser = db
    .prepare(`INSERT INTO users(email, password) VALUES(?, ?)`)
    .run(email, passwordHashed);

  return newUser;
}

export async function LoginService({ email, password }: authSchemaType) {
  const user = db
    .prepare<
      [email: string],
      { id: number; email: string; password: string }
    >("SELECT id, email, password FROM users WHERE email = ?")
    .get(email);

  if (!user) return console.error("Error em user");

  const passwordMatches = await bcrypt.compare(password, user.password);
  if (!passwordMatches) return console.error("Error em Match Password");

  return { id: user.id, email: user.email };
}

export async function ForgetService({ email, password }: authSchemaType) {
  const user = db
    .prepare<
      [email: string],
      { id: number }
    >("SELECT id FROM users WHERE email = ?")
    .get(email);

  if (!user) return console.error("Error em user");

  const passwordHashed = await bcrypt.hash(password, 10);

  return db
    .prepare("UPDATE users SET password = ? WHERE id = ?")
    .run(passwordHashed, user.id);
}
