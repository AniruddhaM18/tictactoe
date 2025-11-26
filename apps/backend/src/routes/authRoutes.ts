import { Router } from "express";
import { signin, signOut, signup } from "../controller/authController.js";

const authRouter: Router = Router();

authRouter.post("/signup", signup);
authRouter.post("/sigin", signin);
authRouter.post("/signout", signOut);

export default authRouter;
