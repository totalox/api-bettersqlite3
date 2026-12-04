import app from "./config/express";
import Routes from "./modules/auth/auth.route";
import { Request, Response } from "express";

app.use(Routes);

app.get("/", (req: Request, res: Response) => {
  try {
    res.status(200).send("Página Home");
  } catch (err) {
    console.error(err);
    res.status(404).json({
      message: "Requisição não encontrada",
    });
  }
});

export default app;
