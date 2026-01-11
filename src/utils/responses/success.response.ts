import { Context, } from "elysia"

const successResponse = (context: Context, statusCode: number, data: string | object | []) => {

    context.set.status = statusCode;

        
    // const responseObject = {
    return  {

        status: "success",
        success: true,
        data,

    }

    // return context.status(statusCode, responseObject);

}

export default successResponse;