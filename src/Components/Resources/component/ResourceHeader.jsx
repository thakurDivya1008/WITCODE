"use client";
import React from "react";

import { SparklesCore } from "./Sparkles.jsx";

export default function SparklesPreview() {
  return (
    <div className="h-70% w-full bg-black flex flex-col items-center  overflow-hidden rounded-md pt-4">
      <h1 className="md:text-5xl text-5xl lg:text-7xl font-bold text-center text-white relative ">
        Resources
      </h1>
      <div className="w-[40rem] h-40 relative">
        {/* Gradients */}
        <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
        <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
        <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm" />
        <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />

        {/* Core component */}
        <SparklesCore
          background="transparent"
          minSize={0.4}
          maxSize={1}
          particleDensity={1200}
          className="w-full h-full"
          particleColor="#FFFFFF"
        />

        {/* Radial Gradient to prevent sharp edges */}
        <div className="absolute inset-0 w-full h-full bg-black [mask-image:radial-gradient(350px_200px_at_top,transparent_20%,white)]"></div>

        
      </div>

      <div className=" p-4">
        <h2 className="text-2xl text-bold ">Prepare, Compete, and Excel with CODEMITRA!</h2>
        <p>The Resource Page is designed to help students prepare effectively for monthly coding contests and upcoming hackathons. It offers a collection of coding-related articles, handpicked YouTube channel recommendations, and expert insights to sharpen your problem-solving skills.</p>
        <p>To further enhance your preparation, we provide CODEMITRA, an AI assistant ready to answer your queries, clarify concepts, and guide you through coding challenges.</p>
      </div>
        
    </div>
  );
}
