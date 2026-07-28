import React from "react";
import { Link } from "react-router-dom";

const Reso = ({ resdata }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-300 flex flex-col h-full">
      <img
        className="w-full h-44 object-cover"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_366/" +
          resdata.info.cloudinaryImageId
        }
        alt={resdata.info.name}
      />

      <div className="p-4 flex flex-col flex-1">
        <div>
          <h2 className="font-bold text-lg h-7 overflow-hidden">
            {resdata.info.name}
          </h2>

          <p className="text-gray-500 text-sm h-12 overflow-hidden">
            {resdata.info.cuisines.join(", ")}
          </p>

          <div className="flex justify-between mt-3 text-sm font-medium">
            <span>⭐ {resdata.info.avgRating}</span>
            <span>🕒 {resdata.info.sla.deliveryTime} min</span>
          </div>
        </div>

        <div className="mt-auto pt-5">
          <button className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition">
            Order Now
          </button>

          <Link
            to={"/restaurant/" + resdata.info.id}
            className="block w-full text-center mt-3 py-2 rounded-lg border border-green-500 text-green-600 font-semibold hover:bg-green-500 hover:text-white transition"
          >
            View Menu
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Reso;