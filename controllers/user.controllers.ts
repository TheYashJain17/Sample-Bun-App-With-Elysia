import logger from "../src/utils/logger/logger"
import errorResponse from "../src/utils/responses/error.response";
import { Context } from "elysia";
import successResponse from "../src/utils/responses/success.response";
import { UserModel } from "../src/models/user.model";

import bcrypt from "bcrypt";
import dbClient from "../db/client/db.client";

export const healthRoute = (context: Context) => {

    try {
        
        return successResponse(context, 200, "GoodBye World");

    } catch (error) {

        logger.error(error);
    
        return errorResponse(context, 500, "Internal Server Error");

    }

}


export const registerUser = async(context: Context) => {

    try {

        const {email,name,password} = context.body as UserModel.RegisterUser;

        if(!email || !name || !password){

            return errorResponse(context, 400, "please provide name,email,password");

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const query: string = "INSERT INTO users(name,email,password) VALUES($1,$2,$3) RETURNING *";

        console.log("The data we are sending is", name, email, hashedPassword)

        const {rows} = await dbClient.query(query, [name,email,hashedPassword]);

        logger.info(rows);

        if(rows.length === 0 || !rows){

            return errorResponse(context, 400, "failed to add user");

        }

        const user = rows[0];

        const responsetoSend = {id: user?.id, name: user?.name, email: user?.email, created_at: user?.created_at }

        return successResponse(context, 201,responsetoSend);



        
    } catch (error) {

        logger.error(error);

        return errorResponse(context, 500, "Internal Server Error");
        
    }

}

export const loginUser = async(context: Context) => {

    try {
        
        const {email,password} = context.body as UserModel.LoginUser;

        if(!email || !password){

            return errorResponse(context,400, "please provide email and password");

        }

        const query: string = "SELECT * FROM users WHERE email=$1";

        const {rows} = await dbClient.query(query,[email]);

        console.log("The found user is", rows[0]);

        if(!rows || rows.length === 0){

            return errorResponse(context, 400, "User Doesnt Exist");
                
        }

        const user = rows[0];

        const isPasswordSame = await bcrypt.compare(password, user.password);

        if(!isPasswordSame){

            return errorResponse(context, 400, "Invalid Email Or Password");

        }

        return successResponse(context, 200, "Login Successful");


    } catch (error) {

        logger.error(error);

        return errorResponse(context, 500, "Internal Server Error");
        
    }

} 