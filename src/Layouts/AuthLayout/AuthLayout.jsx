import React from "react";
import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-[#f3f4f6] flex items-center justify-center px-6">
      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}
        <div className="text-center lg:text-left">
          <h1 className="text-5xl md:text-6xl font-extrabold text-[#1e3a8a] mb-6">
            Route Posts
          </h1>

          <p className="text-lg md:text-xl text-gray-700 mb-10 leading-relaxed">
            Connect with friends and the world around you on Route Posts.
          </p>

          <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-8 mx-auto lg:mx-0 max-w-xl">
            <p className="text-sm font-bold tracking-widest text-[#1e3a8a] mb-2">
              ABOUT ROUTE ACADEMY
            </p>

            <h2 className="text-xl md:text-2xl font-bold mb-4">
              Egypt's Leading IT Training Center Since 2012
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Route Academy is the premier IT training center in Egypt,
              established in 2012. We specialize in delivering high-quality
              training courses in programming, web development,
              and application development.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex justify-center">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </div>

      </div>
    </div>
  );
}