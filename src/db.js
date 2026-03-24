import mysql from "mysql2";

const db = mysql
.createPool({
  host: "localhost",
  user: "root",          
  password: "FUN783yarn040!", 
  database: "api_project",
})
.promise();

export default db;