  const expres = require("express");
  const cors = require("cors");
  const db = require("./db/db");
  const PORT = 4000;
// frontend
const app = expres();
app.use(expres.json());
app.use(cors());
// backendend 
app.get("/",(req,res)=>{
    res.write("BAckend is ready");
    res.end();
});
app.post("/booktable",async(req,res)=>{
    const {username,usermobile,useremail,usercount,userbookday,} = req.body;
    const fd ={username,usermobile,useremail,usercount,userbookday};
    console.log(fd);
    try{
        if(!username || !usermobile ||! useremail ||!usercount ||!userbookday){
            console.log('Data not reciveing from frontend ');
            return res.status(400).json({Error:"Client Error 404 please fill the data"});
        }
        else{
            const sqldata = `insert into booktable(username,usermobile,useremail,usercount,userbookday) 
                            values (?,?,?,?,?)`;
            db.query(sqldata,[username,usermobile,useremail,usercount,userbookday],(err,result)=>{
                if(err){
                    console.log(err);
                }
                else{
                    console.log(result);
                    return res.status(200).json({Message:"Data Saved succeffully"}); 
                }
            });              
        }
    }
    catch(err){
        if(err){
            console.error(err);
            return res.status(500).json({Error:"Server Error 505 "});
        }
    }
})
//deployement
app.listen(PORT,(err)=>{
    if(err){
        console.error(err);
    }
    else{
        console.log(`Server is running on port ${PORT} successfully`);
    }
});




