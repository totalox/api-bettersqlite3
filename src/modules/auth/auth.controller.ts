import { Request, Response } from "express";
import { authSchema } from "./auth.schema";
import { RegisterService, LoginService, ForgetService } from "./auth.service";
import jwt from "jsonwebtoken";

export async function Register(req: Request, res: Response) {
  const user = authSchema.safeParse(req.body);

  if (!user.success) {
    console.error("Falha nos dados");
    return res.status(400).json({
      message: "Dados inválidos",
      erro: user.error.issues,
    });
  }

  try {
    const userData = await RegisterService(user.data);
    return res.status(201).json({
      id: userData.lastInsertRowid,
      message: `Usuário ${user.data.email} criado com sucesso`,
    });
  } catch (err) {
    console.error(err);
    return res.status(404).json({
      message: "Erro, o usuário já existe ou credenciais incorretas.",
    });
  }
}

export async function Login(req: Request, res: Response) {
  const credentials = authSchema.safeParse(req.body);

  if (!credentials.success) {
    return res.status(400).json({
      message: "Falha em login",
      errors: credentials.error.issues,
    });
  }

  try {
    const user = await LoginService(credentials.data);

    if (!user) {
      return res.status(401).json({
        message: "Email ou senha incorretos",
      });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error("JWT_SECRET não configurado");
    }

    const token = jwt.sign({ sub: user.id }, secret, { expiresIn: "1h" });

    return res.status(200).json({ token, user });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao realizar login" });
  }
}

export async function Forget(req: Request, res: Response) {
  const credentials = authSchema.safeParse(req.body);

  if (!credentials.success) {
    return res.status(400).json({
      message: "Dados inválidos",
      errors: credentials.error.issues,
    });
  }

  try {
    const result = await ForgetService(credentials.data);

    if (!result) {
      return res.status(404).json({
        message: "Usuário não encontrado",
      });
    }

    return res.status(200).json({
      message: "Senha atualizada com sucesso",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Erro ao atualizar a senha",
    });
  }
}
