import Elysia from "elysia";
import { healthRoute, loginUser, registerUser } from "../../controllers/user.controllers";
import app from "../app";

const healthRouter = new Elysia({prefix: "/health"})

.get("/", healthRoute);

const userRouter = new Elysia({prefix: "/user"})
.post("/signup", registerUser)
.post("/login", loginUser)

export {healthRouter, userRouter};