const Itemlist = ({ item }) => {
  return (
    <div className="flex justify-between border-b border-gray-200 py-5">
      {/* Left */}
      <div className="w-9/12">
        <h2 className="font-semibold text-lg">
          {item.name}
        </h2>

        <p className="font-medium mt-1">
          ₹{(item.price || item.defaultPrice) / 100}
        </p>

        <p className="text-sm text-gray-500 mt-2">
          {item.description}
        </p>
      </div>

      {/* Right */}
      <div className="w-3/12 relative flex justify-center">
        {item.imageId && (
          <img
            className="w-32 h-28 rounded-xl object-cover"
            src={
              "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300/" +
              item.imageId
            }
            alt={item.name}
          />
        )}

        <button
          className="absolute -bottom-3 bg-white text-green-600 font-bold px-6 py-2 rounded-lg shadow-md border hover:bg-gray-100"
        >
          ADD
        </button>
      </div>
    </div>
  );
};

export default Itemlist;