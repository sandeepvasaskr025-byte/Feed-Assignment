const socketSetUp = (io)=>{
    io.on("connection",(socket)=>{
        console.log("User Connected",socket.id);

        socket.on("disconnect",(reason)=>{
            console.log("Disconnected",reason)
        })
        socket.on("reconnect_attempt",()=>{
            console.log("Reconnect Attempt")
        })
    })
}

module.exports = socketSetUp;