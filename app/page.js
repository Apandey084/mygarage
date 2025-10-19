"use client";
import { useState, useEffect } from "react";

function TypingHeading() {
  const [heading, setHeading] = useState("");

  useEffect(() => {
    const string =
      "Welcome to MyGarage — Where Your Car Gets the Care It Deserves.";
    string.split("").forEach((char, index) => {
      setTimeout(() => {
        setHeading((prev) => prev + char);
      }, 200 * index);
    });
  }, []);

  return (
    <h2 className="text-yellow-300 font-bold text-center text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-snug px-4">
      {heading}
    </h2>
  );
}

export default function Home() {
  return (
    <>
      {/* Banner Section */}
      <div className="banner bg-amber-100 bg-[url('/bannerok.jpeg')] bg-no-repeat bg-cover bg-opacity-20 w-[90vw] md:w-[80vw] mx-auto  rounded-[10px] flex flex-col items-center justify-center text-center px-4 py-16 md:py-24">
        <TypingHeading />
        <p className="text-cyan-300 text-sm sm:text-base md:text-lg max-w-3xl mt-4 leading-relaxed">
          From quick oil changes to full engine repairs, we keep your vehicle
          running smoothly and safely. Our certified mechanics use the latest
          tools and genuine parts to deliver reliable service you can trust.
          Drive in today and experience honest work, fair pricing, and quality
          that lasts — because your journey starts with a well-maintained car.
        </p>
      </div>

      <hr className="my-10 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-12" />

      {/* Explore Our Services */}
      <h1 className="text-white font-bold text-center text-2xl sm:text-3xl md:text-4xl mb-8">
        Explore our Services
      </h1>

      {/* Explore Cards */}
      <div className="explorefeature container mx-auto flex flex-wrap justify-center gap-8 md:gap-16 px-4 pb-10">
        {/* Card 1 */}
        <div className="explorecard text-center bg-black text-white border rounded-[10px] flex flex-col gap-3 justify-center items-center h-[230px] w-[230px] sm:h-[250px] sm:w-[250px] p-4 hover:scale-105 transition-transform duration-300">
          <img
            className="h-[70px] w-[70px] sm:h-[80px] sm:w-[80px] rounded-full"
            src="/car.gif"
            alt="car repair"
          />
          <h3 className="text-[14px] sm:text-[16px] font-bold">Car Repair</h3>
          <p className="text-[10px] sm:text-[12px]">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quaerat
            eum, assumenda fuga!
          </p>
        </div>

        {/* Card 2 */}
        <div className="explorecard text-center bg-black text-white border rounded-[10px] flex flex-col gap-3 justify-center items-center h-[230px] w-[230px] sm:h-[250px] sm:w-[250px] p-4 hover:scale-105 transition-transform duration-300">
          <img
            className="h-[70px] w-[70px] sm:h-[80px] sm:w-[80px] rounded-full"
            src="/bikegif.webp"
            alt="bike repair"
          />
          <h3 className="text-[14px] sm:text-[16px] font-bold">Bike Repair</h3>
          <p className="text-[10px] sm:text-[12px]">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quaerat
            eum, assumenda fuga!
          </p>
        </div>

        {/* Card 3 */}
        <div className="explorecard text-center bg-black text-white border rounded-[10px] flex flex-col gap-3 justify-center items-center h-[230px] w-[230px] sm:h-[250px] sm:w-[250px] p-4 hover:scale-105 transition-transform duration-300">
          <img
            className="h-[70px] w-[70px] sm:h-[80px] sm:w-[80px] rounded-full"
            src="/cycle.gif"
            alt="bicycle repair"
          />
          <h3 className="text-[14px] sm:text-[16px] font-bold">Bicycle</h3>
          <p className="text-[10px] sm:text-[12px]">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quaerat
            eum, assumenda fuga!
          </p>
        </div>
      </div>
    </>
  );
}
