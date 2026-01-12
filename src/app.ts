import {Elysia} from "elysia";
import logger from "./utils/logger/logger";
import {healthRouter, userRouter} from "./routes/user.routes";


const app = new Elysia()
.onRequest(({request}) => {

    logger.info(`[REQ] ${request.method} ${request.url}`)

})
.onAfterHandle(({request, set}) => {

    logger.info(`[RES] ${request.method} ${request.url} ${set.status}`)

})

app.use(healthRouter)
app.use(userRouter);

export default app;