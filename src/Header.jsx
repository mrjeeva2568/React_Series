import React, { useState} from "react";
import ReactDOM from "react-dom/client";
import { Link,useNavigate } from "react-router-dom";
import useOnlineStatus from "./useOnlineStatus";

const Header = () => {
  const navigate=useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [login,setLogin]=useState("login")
  const onlineStatus=useOnlineStatus();
  

  return (
    <div className="bg-black">
      <div className="flex justify-between items-center h-14 px-4">
       
        <h1 className="text-2xl font-bold text-white">My Website</h1>

       
        <ul className="hidden md:flex gap-6 cursor-pointer text-white mt-1">
          <li>{onlineStatus ? "" : <p className="text-red-600 bg-red-200 rounded px-1">Offline</p>}</li>
           <li className=""><Link to="/">Home</Link></li>
          <li className=""><Link to="/about">About</Link></li> 
          <li><Link to="/Contact">Contact</Link></li>
          <li className=""><Link to="/cart">Cart</Link></li>
          <button className="cursor-pointer  text-white  rounded-lg"
          onClick={()=>{
            if(login==="login"){
              setLogin("logout")
               navigate("/login");
            }
            else{
              setLogin("login")
            }
          }}>{login}</button>
        </ul>

       
        <button
          className="md:hidden text-3xl text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

     
      {isOpen && (
        <ul className="md:hidden flex flex-col bg-blue-400 text-white">
          <li className="p-3 border-b hover:bg-blue-500"><Link to="/">Home</Link></li>
          <li className="p-3 border-b hover:bg-blue-500"><Link to="/about">About</Link></li>
          <li className="p-3 border-b hover:bg-blue-500"><Link to="/Contact">Contact</Link></li>
          <li className="p-3 hover:bg-blue-500">Cart</li>
        </ul>
      )}
    </div>
  );
};
export default Header;
