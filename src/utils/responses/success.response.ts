import { Context, } from "elysia"

const successResponse = (context: Context, statusCode: number, data: string | object | []) => {

    const responseObject = {

        status: "success",
        success: true,
        data,

    }

    context.status(statusCode, responseObject);

}

export default successResponse;