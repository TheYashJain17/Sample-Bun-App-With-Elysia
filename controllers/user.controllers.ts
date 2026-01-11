import logger from "../src/utils/logger/logger"
import errorResponse from "../src/utils/responses/error.response";
import { Context } from "elysia";
import successResponse from "../src/utils/responses/success.response";

export const healthRoute = (context: Context) => {

    try {
        
        return successResponse(context, 200, "GoodBye World");

        // logger.info("Response done")

    } catch (error) {

        logger.error(error);
    
        errorResponse(context, 500, "Internal Server Error");

    }

}