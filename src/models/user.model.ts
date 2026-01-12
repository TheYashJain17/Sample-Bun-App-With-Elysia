import {t} from "elysia";

export namespace UserModel{

    export const  registerUserBody = t.Object({

        name: t.String(),
        email: t.String(),
        password: t.String(),

    })

    export const loginUserBody = t.Object({

        email: t.String(),
        password: t.String(),

    })

    export type RegisterUser = typeof registerUserBody.static;
    export type LoginUser = typeof loginUserBody.static;

}