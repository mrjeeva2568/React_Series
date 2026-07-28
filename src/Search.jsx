import React, { useState } from "react";
import ReactDOM from "react-dom/client";

const Search = ({list,setFilter}) => {
  const [search,setSearch]=useState("");
  
  const handleSearch=()=>{
    const filterlist=list.filter((res)=>
      res.info.name.toLowerCase().includes(search.toLowerCase())
    )
  setFilter(filterlist);
  
  }
  return(
    <div>
    <input placeholder="Search here...." className="border-2 p-2 mt-12 ml-4 rounded-2xl"
    value={search}
    onChange={(e)=>{
      setSearch(e.target.value);
    }}
    ></input>
    <button className="border-1 p-2 ml-4  text-black rounded-2xl cursor-pointer"
    onClick={()=>{
      handleSearch();
      
    }}>Search</button>
    </div>
  )
};
export default Search;
