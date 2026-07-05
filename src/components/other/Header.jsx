import React from "react";
import { useState } from "react";

const Header = (props) => {
  
  // const userName = props.data.name
  const logOutUser = () => {
    localStorage.setItem("loggedInUser", '')
    props.changeUser('')
   
  }
  return (
    <div className="w-full p-6 flex items-end justify-between">
      <h2 className="text-xl md:text-2xl font-semibold ">
        Hello  <span className="text-xl md:text-2xl text-shadow-gray-50 font-bold">👋</span>
      </h2>
      <button onClick={logOutUser} className="px-3 py-1 md:px-6 md:py-2 rounded font-semibold text-sm md:text-md text-white bg-red-600 active:scale-95 cursor-pointer">
        Log Out
      </button>
    </div>
  );
};

export default Header;
