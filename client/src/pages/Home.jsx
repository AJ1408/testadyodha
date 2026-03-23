import React from 'react';

const Home = () => {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-extrabold leading-tight">
          Grow Your Business Faster 🚀
        </h1>
        <p className="mt-4 text-lg max-w-2xl mx-auto">
          We provide top-notch solutions to help your business scale efficiently and effectively.
        </p>

        <button className="mt-6 bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg shadow hover:scale-105 transition">
          Get Started
        </button>
      </div>

      {/* Image Section */}
      <div className="max-w-6xl mx-auto px-6 mt-10">
        <img
          src="https://via.placeholder.com/1200x400"
          alt="Business Banner"
          className="w-full rounded-xl shadow-lg"
        />
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-6 mt-16 grid md:grid-cols-3 gap-8 text-center">
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
          <p className="text-gray-600">We deliver high-quality solutions quickly.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold mb-2">Trusted Service</h3>
          <p className="text-gray-600">Hundreds of satisfied clients worldwide.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold mb-2">24/7 Support</h3>
          <p className="text-gray-600">We’re always here to help you.</p>
        </div>
      </div>

    </div>
  );
};

export default Home;