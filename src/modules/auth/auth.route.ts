import { Register, Login, Forget } from "./auth.controller";
import { Router } from "express";

const Routes = Router();

Routes.post("/register", Register);
Routes.post("/login", Login);
Routes.post("/forget", Forget);
export default Routes;
