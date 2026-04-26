import React from "react";
import { useNavigate } from "react-router-dom";
import { isLoggedIn, logoutUser } from "../utils/auth";

const DashboardHeader = () => {
  const navigate = useNavigate();
  const logged = isLoggedIn();

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  return (
    <header className="w-full  flex justify-between items-center px-8 py-4 shadow-md bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">

     
      <div className="flex items-center gap-3 cursor-pointer"
           onClick={() => navigate("/chat")}>

       
        <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 flex items-center justify-center text-white font-bold text-lg shadow-md">
          C
        </div>

        
        <div>
          <h1 className="text-xl font-bold text-zinc-800 dark:text-white">
            Chat Dashboard
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            AI Assistant Panel
          </p>
        </div>
      </div>

    
      <div className="flex items-center gap-3">

        {logged ? (
          <>
           
            <button
              onClick={() => navigate("/chat")}
              className="
                px-5 py-2
                rounded-xl
                bg-gradient-to-r from-purple-600 to-pink-500
                text-white
                font-medium
                shadow-md
                hover:scale-105
                transition
              "
            >
              New Chat
            </button>

            
            <button
              onClick={handleLogout}
              className="
                px-5 py-2
                rounded-xl
                border border-red-500
                text-red-500
                hover:bg-red-500
                hover:text-white
                transition
              "
            >
              Logout
            </button>
          </>
        ) : (
          <>
          
            <button
              onClick={() => navigate("/")}
              className="
                px-5 py-2
                rounded-xl
                border border-purple-600
                text-purple-600
                hover:bg-purple-600
                hover:text-white
                transition
              "
            >
              Login
            </button>

            
            <button
              onClick={() => navigate("/register")}
              className="
                px-5 py-2
                rounded-xl
                bg-gradient-to-r from-purple-600 to-pink-500
                text-white
                hover:scale-105
                transition
              "
            >
              Sign Up
            </button>
          </>
        )}

      </div>
    </header>
  );
};

export default DashboardHeader;
