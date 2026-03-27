const{useSyncExternalStore}=require("react");
import {InsertOneResult}from'./../node_modules/mongodb/src/operations/insert';
const Users=require("../model/UserModel")

//user REGISTER CONTROLLER

const addUser =async(requestAnimationFrame,res)=>{
    try{
        const newUser={
            name: req.body.name,
            email:req.body.email,
            phone:req.body.phone,
            gender:eq.body.gender,
            address:req.body.address,
            profilePic:req.body.profilePic,
            password:req.body.password,
        };
            await Users.insertOne(newUser);
    res.status(200).json({message:"user register successful"})
        }catch (error){
res.status(500).json({message:"server not found failed register"});
        }
    }
    const getUsers=async(req,res)=>{
        try{
            const allUser=await Users.find()     
            if(!alluser){
                res.status(404).json({message:"users not found"})
            }
        }catch(error){
            res.status(500).json({message:"server not found"})
        }
    }
    
    module.exports={addUser,getUsers};
