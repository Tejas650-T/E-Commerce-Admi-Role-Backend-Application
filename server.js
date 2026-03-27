    const express=require('express');
    const app=express();
    const PORT =5000;
    const env=require("dotenv");
     env,config()
     const connection=require("./config/db")
connection();
app.use(express.json());
const UserRouter=require("./routes/UserRouter");
app.use("/api",UserRouter);
    app.listen(PORT,()=>{
     console .log('server running on port :${PORT}');
    });