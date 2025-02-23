 "use client";

 
 import React, { useEffect, useState } from "react";











export const InfiniteMovingCards = ({
  items = [], 
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}) => {
  const containerRef = React.useRef(null);
  const scrollerRef = React.useRef(null);
  const [start, setStart] = React.useState(false);

  React.useEffect(() => {
    if (items.length > 0) {
      addAnimation();
    }
  }, [items]);

  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = [...scrollerRef.current.children];

      
      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        scrollerRef.current.appendChild(duplicatedItem);
      });

      setStart(true);
    }
  }

  
  const getAnimationStyles = () => ({
    "--animation-direction": direction === "left" ? "forwards" : "reverse",
    "--animation-duration": speed === "40s" ,

    // "--animation-duration": speed === "fast" ? "20s" : speed === "normal" ? "40s" : "80s",
  });

  return (
    <div
      ref={containerRef}
      className={`relative max-w-7xl overflow-hidden ${className}`}
      style={getAnimationStyles()}
    >
      <ul
        ref={scrollerRef}
        className={`scroller flex min-w-max gap-4 py-4 flex-nowrap ${
          start ? "animate-scroll" : ""
        }`}
      >
        {items.length > 0 ? (
          items.map((item, index) => (
            <li
              key={index}
              className="w-[320px] md:w-[400px] lg:w-[450px] max-w-full rounded-xl border border-green-700 px-6 py-6 shadow-md transition-transform transform hover:scale-105"
              style={{
                background: "linear-gradient(180deg, #ffffff, #16a34a)",
              }}
            >
              <blockquote className="text-center">
                <span className="text-bold text-xl text-black block">{item.name}</span>
                <div className="mt-4">
                  <span className="text-sm text-black block">{item.desc}</span>
                  {item.title && <span className="text-sm text-black block">{item.title}</span>}
                </div>

               
                {item.button && item.button.text && item.button.link && (
                  <div className="mt-4">
                    <a
                      href={item.button.link}
                      target="_blank"
                      rel="noopener noreferrer"
                       className="inline-block px-4 py-2 bg-green-700 text-white rounded-full shadow-md hover:bg-green-800 transition"
                      
                    >
                      {item.button.text}
                    </a>
                  </div>
                )}
              </blockquote>
            </li>
          ))
        ) : (
          <p className="text-gray-400 text-center">No items to display</p>
        )}
      </ul>

      <style jsx>{`
        @keyframes scroll {
          from {
            transform: translateX(0%);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          display: flex;
          width: max-content;
          animation: scroll var(--animation-duration, 40s) var(--animation-direction, forwards) linear infinite;
        }

        ${pauseOnHover ? `.scroller:hover { animation-play-state: paused; }` : ""}
      `}</style>
    </div>
  );
};
export default InfiniteMovingCards;