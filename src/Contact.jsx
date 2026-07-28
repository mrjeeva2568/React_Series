const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden md:grid md:grid-cols-2">

        
        <div className="bg-orange-500 text-white p-10 flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-orange-100 mb-8">
            We'd love to hear from you. Whether you have a question,
            feedback, or need support, feel free to reach out.
          </p>

          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <span className="text-2xl">📍</span>
              <p>Chennai, Tamil Nadu</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">📞</span>
              <p>+91 98765 43210</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">✉️</span>
              <p>support@foodapp.com</p>
            </div>
          </div>
        </div>

        
        <div className="p-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Send a Message
          </h2>

          <form className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;