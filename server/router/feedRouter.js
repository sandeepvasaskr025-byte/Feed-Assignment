const express = require("express");
const feedSchema = require("../models/feed");
const redisClient = require("../config/redis");
const router = express.Router();


    router.get("/",async(req,res)=>{
        try {
           const cachedFeeds = await redisClient.get('feeds');
           if(cachedFeeds){
            return res.json({source:"cache",data:JSON.parse(cachedFeeds)});
           } 
           const feeds = await feedSchema.find().sort({createdAt:-1});
           await redisClient.set('feeds',JSON.stringify(feeds));
           res.json({data:feeds})
        } catch (error) {
            res.status(501).json({error:error.message})
        }
    })
    router.post("/",async(req,res)=>{
        try {
            const {message} = req.body;
             console.log("Incoming body:", req.body);
            const newFeed = await feedSchema.create({message});
            await redisClient.del("feeds");
            const io = req.app.get("io");
            io.emit("new-feed",{
                id:newFeed._id,
                message:newFeed.message,
                createdAt:newFeed.createdAt,
            })
            res.status(201).json({newFeed})
        } catch (error) {
            res.status(501).json({error:error.message}) 
        }
    })
 module.exports = router;