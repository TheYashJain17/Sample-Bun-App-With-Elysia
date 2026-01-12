import {Pool} from "pg";

const db_url = process.env.DATABASE_URL;

if(!db_url){

    throw new Error("please provide database url");

}

console.log("DB URL USED BY APP:", db_url);

const dbClient = new Pool({

    connectionString: process.env.DATABASE_URL

});

export default dbClient;