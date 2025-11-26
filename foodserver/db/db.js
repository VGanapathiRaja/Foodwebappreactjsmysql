const mysql2 = require("mysql2");
const dbSchema = mysql2.createConnection({ // or createPool method
    host:"localhost",
    user:"root",
    password:"Root@123",
    port:"3306",
    database:"dbconnection"
});

dbSchema.connect((err)=>{
    if(err){
        console.error("Error in connecting mysql " + err);
    }
    else{
        console.log("Mysql Server Connected")
    }
});
module.exports=dbSchema;