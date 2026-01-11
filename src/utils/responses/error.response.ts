import { Context, } from "elysia"

const errorResponse = (context: Context, statusCode: number, data: string | object | []) => {

    const responseObject = {

        status: "failed",
        success: false,
        data,

    }

    context.status(statusCode, responseObject);

}

export default errorResponse;