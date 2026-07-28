import {useEffect,useState} from "react";
import ReactDOM from "react-dom/client";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Resolist from "./Resolist";
import { useOutletContext } from "react-router-dom";
import Reso from "./Reso";


const ResoMenu=()=>{
    const[menu,setMenu]=useState(null);
    const[list,setList]=useState([]);
    const {resId}=useParams();
    const navigate=useNavigate();
    const [showIndex, setShowIndex] = useState(null);
    
    useEffect(()=>{
      fetchData();
    },[])
    
  
    const fetchData=async()=>{
        const data=await fetch("https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=13.08950&lng=80.27390&restaurantId="+resId);
        const json=await data.json();
        const Data=json.data.cards[2].card.card.info ;
        console.log(json);
        setMenu(Data);
       const items =
  json.data.cards[5].groupedCard.cardGroupMap.REGULAR.cards[2].card.card.itemCards||json.data.cards[5].groupedCard.cardGroupMap.REGULAR.cards[2].card.card.categories[0].itemCards;
  
  const item = json.data.cards[5].groupedCard.cardGroupMap.REGULAR.cards.filter(
  (c) =>
    c.card?.card?.["@type"] ===
    "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
);
  
  
console.log(item);
setList(item);
        
    }
    if(menu===null){
        if(!menu){
        return <Shimmer/>
    }
    }
   return (
  <div className="bg-gray-100 min-h-screen">

    <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg mt-8 overflow-hidden">
     <button
  onClick={() => navigate("/")}
  className="m-4 flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-full shadow hover:bg-gray-100 hover:border-gray-400 transition-all duration-300"
>
  <span className="text-lg">←</span>
  <span className="font-medium text-gray-700">Back</span>
</button>
      <img
        className="w-full h-72 object-cover"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_1600,h_640,c_fill/" +
          menu.cloudinaryImageId
        }
        alt={menu.name}
      />

      <div className="p-6">
        <h1 className="text-3xl font-bold">{menu.name}</h1>

        <div className="flex items-center gap-4 mt-3 text-gray-700">
          <span className="bg-green-600 text-white px-3 py-1 rounded-lg font-semibold">
            ⭐ {menu.avgRating}
          </span>

          <span>{menu.totalRatingsString}</span>

          <span className="font-semibold">
            ₹{menu.costForTwo / 100} for two
          </span>
        </div>

        <p className="text-gray-500 mt-2">
          {menu.cuisines?.join(", ")}
        </p>

        <p className="text-gray-500">
          {menu.areaName}
        </p>
      </div>
    </div>

    {
  list.map((item,index) => (
    <Resolist
      key={item.card?.card?.title}
      item={item.card?.card}
       showItems={showIndex === index}
       setShowItems={() =>
        setShowIndex(showIndex === index ? null : index)
      }
    />
  ))
}
  <footer className="bg-gray-900 text-white mt-10">
  <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center">
    <h2 className="text-xl font-bold">
      Food Ordering App
    </h2>

    <p className="text-gray-400 mt-2 md:mt-0">
      © 2022 - {new Date().getFullYear()} Food Ordering App. All Rights Reserved.
    </p>
  </div>
</footer>
    </div>
    
  
);
}
export default ResoMenu;
    
