const mongoose=require('mongoose')

const connection=()=>{
    try{
await mongoose.connect(process.env.MONGOOSE_URL)
console.log("Db Connected Successfully..")
    }catch(error){
        console .log("Failed to connect Db..z🥰");
    }
}

module.exportseconnction; 








 