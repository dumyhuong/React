// src/components/Navbar.jsx
import React, { useState } from "react";
import { Search, MapPin } from "lucide-react";

const Navbar = ({ onSearch, onLocation, isWeatherPage, onNavigate }) => {
  const [search, setSearch] = useState('');

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && search.trim() !== '') {
      onSearch(search.trim());
    }
  };

  return (
    <div className="bg-gray-900 p-4 shadow-lg sticky top-0 z-10 w-full">
      <div className="flex flex-col md:flex-row items-center justify-between max-w-4xl mx-auto">
        <div className="flex space-x-6 items-center mb-4 md:mb-0 w-full md:w-auto justify-between md:justify-start">
          <button
            onClick={() => onNavigate('weather')}
            className={`text-2xl font-bold transition duration-200 ${isWeatherPage ? 'text-blue-400' : 'text-white hover:text-blue-300'}`}
          >
            Weather App
          </button>
          <button
            onClick={() => onNavigate('home')}
            className={`text-lg font-medium transition duration-200 ${!isWeatherPage ? 'text-blue-400' : 'text-gray-300 hover:text-white'}`}
          >
            Trang chủ (Giới thiệu)
          </button>
        </div>
        <div className="flex space-x-3 w-full md:w-auto">
          <div className="relative flex-grow">
            <input
              type="text"
              placeholder="Enter city name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full pl-4 pr-10 py-2 rounded-full border border-gray-700 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={() => search.trim() !== '' && onSearch(search.trim())}
              className="absolute right-0 top-0 h-full w-10 flex items-center justify-center text-gray-400 hover:text-white transition duration-200"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
          <button
            onClick={onLocation}
            className="p-2 bg-blue-500 rounded-full text-white hover:bg-blue-600 transition duration-200 shadow-md flex-shrink-0"
            title="Get Current Location"
          >
            <MapPin className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};


export default Navbar;
