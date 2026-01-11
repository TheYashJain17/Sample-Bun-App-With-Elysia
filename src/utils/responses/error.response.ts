import { Context, } from "elysia"

const errorResponse = (context: Context, statusCode: number, data: string | object | []) => {


    context.set.status = statusCode;

    // const responseObject = {
    return {

        status: "failed",
        success: false,
        data,

    }

    // return context.status(statusCode, responseObject);

}

export default errorResponse;