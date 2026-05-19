const express = require("express");
const app = express();
require("dotenv").config();
const http = require("http");
const cors = require("cors");
const {Server} = require("socket.io");
const dbConnection = require("./config/db");
const socketSetUp = require("./socket/socket");

dbConnection();

app.use(cors());
app.use(express.json())
const server = http.createServer(app);
const io = new Server(server,{
    cors:{
        origin:"*"
    }
})

socketSetUp(io);
const feedRoutes = require("./router/feedRouter");
app.set("io", io);
app.use('/feed',feedRoutes);
const PORT = process.env.PORT || 4000;
server.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
})