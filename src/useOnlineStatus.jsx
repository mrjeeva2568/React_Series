import {useState,useEffect} from "react";

const useOnlineStatus=()=>{
    const[isonline,setisonline]=useState(true);
    useEffect(()=>{
        window.addEventListener("online",()=>{
            setisonline(true);
        })
        window.addEventListener("offline",()=>{
            setisonline(false);
        })
    },[])
    return isonline;
    
}
export default useOnlineStatus;