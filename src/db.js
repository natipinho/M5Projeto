import mysql from "mysql2";


export const db = mysql
.createPool({
  host: "localhost",
  user: "root",          
  password: "FUN783yarn040!", 
  database: "api_project",
})
.promise();
