"use client";
import React from "react";
import { ContainerScroll } from "./ContainerScroll";
import WitCode from "../../../../../WitCode.png";
import WitLogo from "../../../../../WitLogo.jpg";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";



export function HeroScrollDemo() {
  const navigate = useNavigate();
  return (
    
    <div className="flex flex-col overflow-hidden p-0 m-0">
      
      <ContainerScroll
        titleComponent={
          <>
          
           
            <h1 className="text-4xl font-semibold text-white dark:text-white">
              
              <span className="text-4xl md:text-[6rem] font-bold leading-none">
                About US
              </span>
            </h1>
            
            
          </>
        }
      >
      
      <div>
        
      </div>
       <div className="flex justify-center min-h-screen bg-black text-white pt-4 overflow-hidden">
      <div className="text-center">

        <div className="flex justify-center space-x-4">
          <img
            src={WitCode}
            alt="WitCode Logo"
            className="w-24 h-24 rounded-lg"
          />
          <img
            src={WitLogo}
            alt="WIT Logo"
            className="w-24 h-24 rounded-lg"
          />
        </div>

        
        <h2 className="mt-4 text-xl font-semibold text-green-500">
          Welcome to WITCODE
        </h2>

        
        <p className="mt-2 text-white pb-4">
        The WITCODE of Dr. A. P. J. Abdul Kalam Women's Institute of Technology, Darbhanga is a student-led initiative dedicated to fostering a strong coding culture. We provide guidance, resources, and a collaborative environment for students to enhance their skills in Data Structures & Algorithms (DSA), Development, and Competitive Programming. Through workshops, coding sessions, and real-world projects, we empower students to innovate and excel. Our diverse community, including beginners, experienced coders, and faculty mentors, promotes continuous learning and growth. 
        </p>

        

        <Link to="/about" className="active">
        <button onClick={()=> 
          navigate("/about")
        } className="px-4 py-2 backdrop-blur-sm border bg-emerald-300/10 border-emerald-300/20 text-white mx-auto text-center rounded-full">
        <span className="bg-transparent"> Know more about us →</span>
          <div className="absolute inset-x-0 h-px -bottom-px bg-gradient-to-r w-3/4 mx-auto from-transparent via-emerald-500 to-transparent" />
          </button></Link>
        
      </div>
    </div>  

<div className="flex justify-center items-center min-h-screen bg-black text-white px-4 sm:px-8 pt-4 overflow-hidden">
  <div className="text-center w-full max-w-2xl">
    {/* Images */}
    <div className="flex flex-wrap justify-center gap-4">
      <img
        src={WitCode}
        alt="WitCode Logo"
        className="w-16 sm:w-20 md:w-24 h-16 sm:h-20 md:h-24 rounded-lg"
      />
      <img
        src={WitLogo}
        alt="WIT Logo"
        className="w-16 sm:w-20 md:w-24 h-16 sm:h-20 md:h-24 rounded-lg"
      />
    </div>

    {/* Subheading */}
    <h2 className="mt-4 text-lg sm:text-xl md:text-2xl font-semibold text-green-500">
      Welcome to WITCODE
    </h2>

    {/* Paragraph */}
    <p className="mt-2 text-sm sm:text-base md:text-lg text-white px-2 sm:px-4 pb-4 leading-relaxed">
    The WITCODE of Dr. A. P. J. Abdul Kalam Women's Institute of Technology, Darbhanga is a student-led initiative dedicated to fostering a strong coding culture. We provide guidance, resources, and a collaborative environment for students to enhance their skills in Data Structures & Algorithms (DSA), Development, and Competitive Programming. Through workshops, coding sessions, and real-world projects, we empower students to innovate and excel. Our diverse community, including beginners, experienced coders, and faculty mentors, promotes continuous learning and growth. 
    </p>

    {/* Button */}
    <Link to="/about">
      <button 
        onClick={() => navigate("/about")}
        className="relative px-3 sm:px-4 py-2 sm:py-3 bg-emerald-300/10 border border-emerald-300/20 text-white rounded-full text-sm sm:text-base transition-transform transform hover:scale-105"
      >
        Know more about us →
        <div className="absolute inset-x-0 h-px -bottom-px bg-gradient-to-r w-3/4 mx-auto from-transparent via-emerald-500 to-transparent" />
      </button>
    </Link>
  </div>
</div>

      
       
      </ContainerScroll>

      
      
    </div>
  );
}
