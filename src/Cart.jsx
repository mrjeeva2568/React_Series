import { useOutletContext,useNavigate} from "react-router-dom";

const Cart = () => {
  const { cart } = useOutletContext();
  const navigate=useNavigate();

  const total = cart.reduce((sum, item) => {
    return sum + (item.price || item.defaultPrice || 0);
  }, 0);

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-6xl mx-auto px-4">

        
        <h1 className="text-4xl font-bold text-center mb-8">
          🛒 My Cart
        </h1>

        {cart.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-10 text-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
              alt="Empty Cart"
              className="w-56 mx-auto mb-6"
            />

            <h2 className="text-3xl font-bold text-gray-700">
              Your Cart is Empty
            </h2>

            <p className="text-gray-500 mt-3">
              Looks like you haven't added anything yet.
            </p>

            <button onClick={()=>{navigate("/")}} 
            className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold">
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
           
            <div className="space-y-5">

              {cart.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-5 flex justify-between items-center"
                >
                  
                  <div className="flex items-center gap-5">

                    <img
                      src={
                        item.imageId
                          ? "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_200,c_fill/" +
                            item.imageId
                          : "https://via.placeholder.com/200x200?text=Food"
                      }
                      alt={item.name}
                      className="w-28 h-28 rounded-xl object-cover"
                    />

                    <div>
                      <h2 className="text-2xl font-semibold">
                        {item.name}
                      </h2>

                      <p className="text-gray-500 mt-1">
                        Fresh & Delicious
                      </p>

                      <p className="text-green-600 text-xl font-bold mt-3">
                        ₹{(item.price || item.defaultPrice) / 100}
                      </p>
                    </div>
                  </div>

                  
                  <button className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-semibold transition">
                    Remove
                  </button>
                </div>
              ))}

            </div>

           
            <div className="bg-white rounded-2xl shadow-lg mt-10 p-8">

              <h2 className="text-2xl font-bold mb-6">
                Bill Details
              </h2>

              <div className="flex justify-between text-lg mb-3">
                <span>Total Items</span>
                <span>{cart.length}</span>
              </div>

              <div className="flex justify-between text-lg mb-3">
                <span>Item Total</span>
                <span>₹{total / 100}</span>
              </div>

              <div className="flex justify-between text-lg mb-3">
                <span>Delivery Fee</span>
                <span>₹40</span>
              </div>

              <div className="flex justify-between text-lg mb-3">
                <span>GST</span>
                <span>₹20</span>
              </div>

              <hr className="my-5" />

              <div className="flex justify-between text-2xl font-bold">
                <span>Grand Total</span>
                <span className="text-green-600">
                  ₹{total / 100 + 60}
                </span>
              </div>

              <button className="w-full mt-8 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl text-xl font-bold transition">
                Proceed to Checkout
              </button>

            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;