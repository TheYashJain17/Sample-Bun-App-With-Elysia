import Elysia from "elysia";
import { healthRoute } from "../../controllers/user.controllers";
import app from "../app";

const healthRouter = new Elysia({prefix: "/health"})

.get("/", healthRoute);

export default healthRouter;