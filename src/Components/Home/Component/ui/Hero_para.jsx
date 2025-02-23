"use client";
import React from "react";
import { HeroParallax } from "./Hero";
import img1 from "../assests/img1.jpg";
import img2 from "../assests/img2.jpg";
import img3 from "../assests/img3.jpg";
import img4 from "../assests/img4.png";
import img5 from "../assests/img5.jpg";
import img6 from "../assests/img6.jpg";
import img7 from "../assests/img7.jpg";
import img8 from "../assests/img8.jpg";
import img9 from "../assests/img9.jpg";
import img10 from "../assests/img10.jpg";
import img11 from "../assests/img11.jpg";
import img12 from "../assests/img12.jpg";
import img13 from "../assests/img13.jpg";
import img14 from "../assests/img14.png";
import img15 from "../assests/img15.jpg";
export function HeroParallaxDemo() {
  return <HeroParallax products={products} />;
}
export const products = [
  {
    title: "Design with Purpose",
    // link: "https://gomoonbeam.com",
    thumbnail: img2,
      // "https://aceternity.com/images/products/thumbnails/new/moonbeam.png",
  },
  {
    title:"Building new solutions",
    // link: "https://cursor.so",
    thumbnail: img1,
      // "https://aceternity.com/images/products/thumbnails/new/cursor.png",
  },
  {
    title: "Build the Future",
    // link: "https://userogue.com",
     thumbnail:img5,
      // "https://aceternity.com/images/products/thumbnails/new/rogue.png",
  },

  {
    title: "Code Fearlessly",
    // link: "https://editorially.org",
    thumbnail:img4,
      // "https://aceternity.com/images/products/thumbnails/new/editorially.png",
  },
  {
    title: "Break Barriers",
    // link: "https://editrix.ai",
    thumbnail: img3,
      // "https://aceternity.com/images/products/thumbnails/new/editrix.png",
  },
  {
    title: "Innovate Boldly",
    // link: "https://app.pixelperfect.quest",
    thumbnail:img6,
      // "https://aceternity.com/images/products/thumbnails/new/pixelperfect.png",
  },

  {
    title: "Debug Stereotypes",
    // link: "https://algochurn.com",
    thumbnail: img13,
      // "https://aceternity.com/images/products/thumbnails/new/algochurn.png",
  },
  {
    title: "Lead with Logic",
    // link: "https://ui.aceternity.com",
    thumbnail:img14,
      // "https://aceternity.com/images/products/thumbnails/new/aceternityui.png",
  },
  {
    title: "Creativity over convention",
    // link: "https://tailwindmasterkit.com",
    thumbnail:img9,
      // "https://aceternity.com/images/products/thumbnails/new/tailwindmasterkit.png",
  },
  {
    title: "Build the Future",
    // link: "https://smartbridgetech.com",
    thumbnail: img10,
      // "https://aceternity.com/images/products/thumbnails/new/smartbridge.png",
  },
  {
    title: "Code Fearlessly",
    // link: "https://renderwork.studio",
    thumbnail:img11,
      // "https://aceternity.com/images/products/thumbnails/new/renderwork.png",
  },

  {
    title: "Rewrite the Rules",
    // link: "https://cremedigital.com",
    thumbnail: img12,
      // "https://aceternity.com/images/products/thumbnails/new/cremedigital.png",
  },
  {
    title: "Tech Without Limits",
    // link: "https://goldenbellsacademy.com",
    thumbnail: img7,
      // "https://aceternity.com/images/products/thumbnails/new/goldenbellsacademy.png",
  },
  {
    title: "Hacker Mindset",
    // link: "https://invoker.lol",
    thumbnail:img8,
      
  },
  {
    title: "Creativity over convention",
    // link: "https://efreeinvoice.com",
    thumbnail: img15,
      // "https://aceternity.com/images/products/thumbnails/new/efreeinvoice.png",
  },
];
