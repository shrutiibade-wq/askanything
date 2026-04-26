import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import { isLoggedIn } from "../utils/auth";

const Home = () => {

  const navigate = useNavigate();
  const [tab,setTab] = useState("login");

  useEffect(()=>{
    if(isLoggedIn()){
      navigate("/chat");
    }
  },[]);

  return (
    <div>

      <div className="flex justify-center gap-4 mt-5">
        <button
          className="bg-purple-600 text-white px-6 py-2 rounded"
          onClick={()=>setTab("login")}
        >
          Login
        </button>

        <button
          className="bg-pink-500 text-white px-6 py-2 rounded"
          onClick={()=>setTab("register")}
        >
          Register
        </button>
      </div>

      {tab==="login" ? <Login/> : <Register/>}

    </div>
  );
};

export default Home;
