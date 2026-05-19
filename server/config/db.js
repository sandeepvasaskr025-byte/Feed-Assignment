const mongoose = require("mongoose");
const connectDb = async()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        .then(()=>{
            console.log("Mongodb Connected Successfully")
        })
    } catch (error) {
        console.log(error)
    }
}

module.exports = connectDb