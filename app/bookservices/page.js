import React from "react";

const BookServices = () => {
  return (
    <div className="py-10 px-4">
      {/* Book Our Services */}
      <h1 className="text-white font-bold text-center text-2xl sm:text-3xl md:text-4xl mb-8">
        Book our Services
      </h1>

      <div className="explorefeature container mx-auto flex flex-wrap justify-center gap-8 md:gap-16 w-full max-w-6xl">
        {/* Car Repair */}
        <div className="explorecard text-center bg-black text-white border rounded-[10px] flex flex-col gap-3 justify-center items-center h-[220px] w-[220px] sm:h-[250px] sm:w-[250px] p-4 hover:scale-105 transition-transform duration-300">
          <img
            className="h-[70px] w-[70px] sm:h-[80px] sm:w-[80px] rounded-full"
            src="/car.gif"
            alt="Car repair"
          />
          <h3 className="text-[14px] sm:text-[16px] font-bold">Car Repair</h3>
          <p className="text-[10px] sm:text-[12px] leading-snug px-2">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quaerat
            eum, assumenda fuga!
          </p>
        </div>

        {/* Bike Repair */}
        <div className="explorecard text-center bg-black text-white border rounded-[10px] flex flex-col gap-3 justify-center items-center h-[220px] w-[220px] sm:h-[250px] sm:w-[250px] p-4 hover:scale-105 transition-transform duration-300">
          <img
            className="h-[70px] w-[70px] sm:h-[80px] sm:w-[80px] rounded-full"
            src="/bikegif.webp"
            alt="Bike repair"
          />
          <h3 className="text-[14px] sm:text-[16px] font-bold">Bike Repair</h3>
          <p className="text-[10px] sm:text-[12px] leading-snug px-2">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quaerat
            eum, assumenda fuga!
          </p>
        </div>

        {/* Bicycle */}
        <div className="explorecard text-center bg-black text-white border rounded-[10px] flex flex-col gap-3 justify-center items-center h-[220px] w-[220px] sm:h-[250px] sm:w-[250px] p-4 hover:scale-105 transition-transform duration-300">
          <img
            className="h-[70px] w-[70px] sm:h-[80px] sm:w-[80px] rounded-full"
            src="/cycle.gif"
            alt="Bicycle repair"
          />
          <h3 className="text-[14px] sm:text-[16px] font-bold">Bicycle</h3>
          <p className="text-[10px] sm:text-[12px] leading-snug px-2">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quaerat
            eum, assumenda fuga!
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookServices;
