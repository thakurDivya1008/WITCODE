

import React, { useState } from "react";
import ChatBot from "./Chatbot";

const SearchBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 flex flex-col items-end z-50">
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
