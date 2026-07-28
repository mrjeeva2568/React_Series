
import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import Search from "./Search";
import Reso from "./Reso";
import Shimmer from "./Shimmer";
import useOnlineStatus from "./useOnlineStatus";



const Body = () => {

  const [Filter,setFilter]=useState([]);
  const [List,setList]=useState([]);
  
   useEffect(()=>{
    fetchData();
   },[]);

  const fetchData = async()=>{
    
    const data = await fetch(
  "https://www.swiggy.com/dapi/restaurants/list/v5?lat=13.08950&lng=80.27390&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
    const json=await data.json();

    const res=json.data.cards[1].card.card.gridElements.infoWithStyle.restaurants;
    
    
    setFilter(res);
    setList(res);
    
  };
     const onlineStatus=useOnlineStatus();
  if(onlineStatus===false){
    return(
      
       

    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md w-full text-center">
        
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-red-100 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-14 h-14 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.111 16.404a5 5 0 017.778 0M5.05 13.343a9 9 0 0113.9 0M1.99 10.283a13 13 0 0120.02 0M12 20h.01"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3l18 18"
              />
            </svg>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-800">
          You're Offline
        </h1>

        <p className="text-gray-500 mt-3">
          It looks like your internet connection has been lost.
          Please check your network and try again.
        </p>

        <button
          onClick={() => window.location.reload()}
          className="mt-8 w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-xl transition duration-300"
        >
          Retry Connection
        </button>
      </div>
    </div>
  );
};


     
  console.log(Filter);
  if(Filter.length===0 ){
    return(
      <Shimmer/>
    )}
    
  return (
  <div className="min-h-screen bg-gray-100">
   
    <div className="sticky top-0 z-10 bg-white shadow-sm">
      <Search list={List} setFilter={setFilter} />
    </div>

    
    <div className="flex flex-wrap gap-4 px-6 py-5">
      <button
        className="px-5 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 hover:shadow-lg transition duration-300"
        onClick={() => {
          const filteredList = Filter.filter(
            (rest) => rest.info.avgRating > 4.5
          );
          setFilter(filteredList);
        }}
      >
        ⭐ Top Rated Restaurants
      </button>

      <button
        className="px-5 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 hover:shadow-lg transition duration-300"
        onClick={() => {
          setFilter(List);
        }}
      >
        🍽 All Restaurants
      </button>
    </div>

   
    <div className="max-w-7xl mx-auto px-6 pb-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {Filter.map((rest) => (
          <Reso key={rest.info.id} resdata={rest} />
        ))}
      </div>
    </div>
  </div>
);
   
};
export default Body;
