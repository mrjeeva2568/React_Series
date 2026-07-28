const About = () => {
  return (
    <div className="bg-gray-100 min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">

       
        <div className="bg-orange-500 text-white rounded-3xl p-10 text-center shadow-xl">
          <h1 className="text-5xl font-bold mb-4">
            About Foodie
          </h1>
          <p className="text-lg max-w-3xl mx-auto">
            Foodie is your trusted online food delivery platform that
            connects you with your favorite restaurants. Enjoy delicious
            meals delivered quickly to your doorstep.
          </p>
        </div>

        
        <div className="grid md:grid-cols-2 gap-10 mt-12 items-center">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800"
            alt="Food"
            className="rounded-3xl shadow-lg w-full h-80 object-cover"
          />

          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Our Story
            </h2>

            <p className="text-gray-600 leading-8">
              We started with one goal—to make ordering food fast,
              simple, and enjoyable. Whether you're craving pizza,
              burgers, biryani, or desserts, Foodie brings hundreds of
              restaurants together in one place.
            </p>

            <p className="text-gray-600 mt-4 leading-8">
              Our mission is to deliver happiness through great food,
              excellent service, and a seamless ordering experience.
            </p>
          </div>
        </div>

       
        <div className="mt-16">
          <h2 className="text-4xl font-bold text-center mb-10">
            Why Choose Us?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-2xl transition">
              <div className="text-5xl mb-4">🍔</div>
              <h3 className="text-2xl font-semibold mb-3">
                Quality Food
              </h3>
              <p className="text-gray-600">
                Fresh and delicious meals from trusted restaurants.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-2xl transition">
              <div className="text-5xl mb-4">🚚</div>
              <h3 className="text-2xl font-semibold mb-3">
                Fast Delivery
              </h3>
              <p className="text-gray-600">
                Get your favorite food delivered quickly to your home.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-2xl transition">
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="text-2xl font-semibold mb-3">
                Best Service
              </h3>
              <p className="text-gray-600">
                Friendly support and a smooth ordering experience.
              </p>
            </div>

          </div>
        </div>

        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <h2 className="text-4xl font-bold text-orange-500">500+</h2>
            <p className="text-gray-600 mt-2">Restaurants</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <h2 className="text-4xl font-bold text-orange-500">50K+</h2>
            <p className="text-gray-600 mt-2">Happy Customers</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <h2 className="text-4xl font-bold text-orange-500">100K+</h2>
            <p className="text-gray-600 mt-2">Orders Delivered</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <h2 className="text-4xl font-bold text-orange-500">24/7</h2>
            <p className="text-gray-600 mt-2">Customer Support</p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default About;