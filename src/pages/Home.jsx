import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-teal-950 text-white flex items-center px-6">
      <div className="w-full max-w-2xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-black leading-tight">
          Let’s calculate your BMI
        </h1>

        <p className="mt-5 text-lg text-teal-100 max-w-md">
          Enter your height and weight to see where you fall on the BMI scale.
        </p>

        {/* measuring-tape strip */}
        <div
          className="my-10 h-12 rounded-md bg-amber-300"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, #042f2e 0 2px, transparent 2px 14px)",
            backgroundSize: "100% 45%",
            backgroundRepeat: "no-repeat",
          }}
        />

        <Link
          to="/bmi"
          className="inline-block rounded-full bg-amber-300 px-8 py-4 font-bold text-teal-950 hover:bg-amber-200 focus:outline-none focus:ring-4 focus:ring-white"
        >
          Calculate my BMI
        </Link>
      </div>
    </div>
  );
}