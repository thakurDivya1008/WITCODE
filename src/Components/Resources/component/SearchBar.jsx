import { div } from 'framer-motion/client'
// import React from 'react'
// import { useState } from 'react'
// import Chatbot from './Chatbot'

// const SearchBar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   return (
//     <div>
//     {/* <div className = "border border-gray-300 rounded-lg flex items-center p-3 w-full">
//         <i className = "fa-solid fa-magnifying-glass "></i>
//         <input type="text" placeholder = " Search a topic..."/> */}
//     {/* </div> */}

//     {/* <div>
//       <Chatbot/>
//     </div> */}
//     <div className="fixed bottom-5 right-5 flex flex-col items-end">
//       {/* Chat Button */}
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="bg-green-800 text-white px-4 py-2 rounded-full shadow-lg hover:bg-green-300"
//       >
//         💬 Chat
//       </button>

//       {/* Chat Popup */}
//       {isOpen && (
//         <div className="w-80 bg-black rounded-lg shadow-lg p-4 mt-2 animate-fadeIn">
//           {/* Chat Header */}
//           {/* <div className="flex justify-between items-center border-b pb-2"> */}
//             {/* <h3 className="text-lg font-semibold">Chat with Us</h3> */}
           
//             {/* <button onClick={() => setIsOpen(false)} className="text-gray-500 text-xl">&times;</
//             button> */}

//             <button onClick={() => setIsOpen(false)} className='text-grey-500 text-xl'>
              
//             </button>
//             <Chatbot/>
//             {/* <Chatbot/> */}
//             {/* <Chatbot/> */}
            
//           {/* </div> */}
          
//         </div>
//       )}
//     </div>
//     </div>
//   )
// }

// export default SearchBar


import React, { useState } from "react";
import ChatBot from "./Chatbot";

const SearchBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 flex flex-col items-end ">
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white text-black font-bold px-4 py-2 rounded-full shadow-lg hover:bg-grey-700"
      >
        CodeMitra
      </button>

      {/* Chat Popup */}
      {isOpen && (
              <div className="w-80 bg-white rounded-lg shadow-lg p-4 mt-2 animate-fadeIn">
                <div>
                  <button onClick={() => setIsOpen(false)} className="text-gray-500 text-xl">&times;</button>
                  {isOpen && <ChatBot onClose={() => setIsOpen(false)}/>}
                </div>
                
              </div>
            )}
    </div>
  );
};

export default SearchBar;
