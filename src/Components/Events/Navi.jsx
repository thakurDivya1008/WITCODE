"use client";

import React from "react";
import { InfiniteMovingCards } from "./MovingCards";

export function InfiniteMovingCardsDemo() {
  return (
    (<div
      className=" rounded-md flex flex-col antialiased bg-white dark:bg-black dark:bg-grid-white/[0.05] items-center justify-center relative overflow-hidden">
      <InfiniteMovingCards items={testimonials} direction="right" speed="slow" />
    </div>)
  );
}

const testimonials = [
  {
   name:
      "Monthly Coding Contest",
    desc: "14 March 2025",
    title: "",
     button: { text: "Register", link: " https://docs.google.com/forms/d/14Lcq1mbJ6ixRorOhtsFQRUYCtyCixu9qhPHL4Yrbon0/edit",
 },
    
  },
  {
    name:
      "Hackathon",
    desc: "Organized by CodeClub",
    title: "",
     button: { text: "Register", link: " https://docs.google.com/forms/d/14Lcq1mbJ6ixRorOhtsFQRUYCtyCixu9qhPHL4Yrbon0/edit",
},
  },
  {
    name: "Contest",
    desc: "Collaboration with CodeChef",
    title: "",
     button: { text: "Know more", link: " https://docs.google.com/forms/d/14Lcq1mbJ6ixRorOhtsFQRUYCtyCixu9qhPHL4Yrbon0/edit",
 },
  },
  {
    name:
      "Tech Talk",
    desc: "by Google Developers",
    title: "",
   button: { text: "Sign up", link:" https://docs.google.com/forms/d/14Lcq1mbJ6ixRorOhtsFQRUYCtyCixu9qhPHL4Yrbon0/edit",
 },
  },
  {
    name:
      "Workshop",
    desc: "on React Native",
    title: "",
     button: { text: "Read More", link: " https://docs.google.com/forms/d/14Lcq1mbJ6ixRorOhtsFQRUYCtyCixu9qhPHL4Yrbon0/edit",
 },
  },
];
 export default InfiniteMovingCardsDemo;
