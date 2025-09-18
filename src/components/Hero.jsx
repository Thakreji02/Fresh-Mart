import React from "react";
import hero from "../assets/Hero.png";

function Hero() {
  return (
    <section className="relative bg-green-600 text-white mt-12 md:mt-15">
      <div className="max-w-6xl mx-auto py-16 flex flex-col md:flex-row justify-between  items-center p-4">
        <div className="md:w-1/2 mb-8 md:mb-0">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Fresh <span className="text-[#EC8730]">Groceries</span> Delivered to
            Your Door
          </h1>
          <p className="text-lg mb-6">
            Shop from our wide selection of fresh fruits, vegetables, dairy, and
            more. Get same-day delivery!
          </p>
          <div className="flex gap-5">
            <button className="px-4 py-2 text-green-600 bg-white rounded-full cursor-pointer">
              Shop Now
            </button>
            <button className="bg-green-700 px-4 py-2 rounded-full hover:bg-green-600 cursor-pointer">
              Learn More
            </button>
          </div>
        </div>
        <div>
          <img src={hero} alt="" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
