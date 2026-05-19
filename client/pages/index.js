import { useEffect,useState } from "react";
import API from "../services/api";
import socket from "../services/socket";
export default function Home() {
const [feeds,setFeeds]=useState([]);
const [loading,setLoading]=useState(true);
const [error,setError] = useState("");

useEffect(()=>{
    fetchFeeds();
    socket.on('new-feed',(feed)=>{
        setFeeds((prev)=>{
            const exists = prev.find((item)=>item._id===feed.id);
            if(exists) return prev;
            return [feed,...prev];
        })
    })
    return ()=>{
        socket.off("new-feed")
    }
},[])

const fetchFeeds = async()=>{
    try {
      setLoading(true);  
      const res = await API.get("/feed");
       setFeeds(res.data.data);
    } catch (error) {
        setError("Failed to load feeds")
    }
    finally{
        setLoading(false)
    }
};
if(loading) return <h3>Loading...</h3>
if(error) return <h3>{error}</h3>
return(
    <div style={{padding:20}}>
        <h1>Realtime Coaching feed</h1>
        {feeds.map((feed)=>(
            <div key={feed._id} style={{border:"1px solid #ccc",padding:10,marginBottom:10}}>
                <p>{feed.message}</p>
             </div>
        ))}
    </div>
)
}