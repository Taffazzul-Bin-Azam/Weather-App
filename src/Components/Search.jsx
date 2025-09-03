import React, { useRef } from "react";

export default function Search(props) {
  const searchInput = useRef();

  return (
   <div className="mb-5 w-full max-w-4xl mx-auto"> 
      {/* App Heading */}
      <div className="text-center py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-t-2xl">
        <h1 className="text-3xl w-full font-extrabold tracking-wide">🌤 Weather App</h1>
        <p className="text-lg font-light mt-1 opacity-90">
          Get real-time weather updates for your city
        </p>
      </div>

      {/* Search Bar */}
      <div className="flex shadow-xl rounded-b-2xl overflow-hidden">
        <input
          type="search"
          value={props.searchData}
          className="border border-gray-400 w-full p-5 text-2xl focus:outline-none"
          onChange={() => props.eventHandler(searchInput.current.value)}
          ref={searchInput}
          placeholder="Search city..."
        />
        <button
          onClick={props.searchWeather}
          className="p-3 bg-slate-600 text-white font-bold hover:bg-slate-700"
        >
          Search
        </button>
      </div>
    </div>
  );
}
