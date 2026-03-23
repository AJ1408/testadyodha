import React from 'react';

const Services = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-16 px-6">
      
      <h1 className="text-4xl font-bold text-center text-gray-800">
        Our Services
      </h1>
      <p className="text-center text-gray-500 mt-2">
        What we offer to help your business grow
      </p>

      <div className="max-w-6xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">

        <div className="bg-white p-8 rounded-xl shadow hover:shadow-xl transition transform hover:-translate-y-1">
          <h2 className="text-xl font-bold mb-3">Web Development</h2>
          <p className="text-gray-600">
            Modern, scalable websites built with the latest technologies.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow hover:shadow-xl transition transform hover:-translate-y-1">
          <h2 className="text-xl font-bold mb-3">SEO Optimization</h2>
          <p className="text-gray-600">
            Improve your search ranking and reach more customers.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow hover:shadow-xl transition transform hover:-translate-y-1">
          <h2 className="text-xl font-bold mb-3">Digital Marketing</h2>
          <p className="text-gray-600">
            Grow your brand with targeted marketing strategies.
          </p>
        </div>

      </div>

    </div>
  );
};

export default Services;