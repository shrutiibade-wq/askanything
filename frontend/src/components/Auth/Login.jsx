import axios from "axios";
import { useState } from "react";
import { emailValid,passwordValid } from "../utils/validation";

const Login = () => {

 const [form,setForm] = useState({email:"",password:""});
 const [error,setError] = useState("");

 const submit = async(e)=>{
  e.preventDefault();

  if(!emailValid(form.email)) return setError("Invalid Email");
  if(!passwordValid(form.password)) return setError("Weak Password");

  try{
   const res = await axios.post(
    "http://localhost:5000/api/auth/login",
    form
   );

   localStorage.setItem("token",res.data.token);
   alert("Login Success");

  }catch(err){
   setError(err.response.data);
  }
 };

 return(
  <div className="h-screen flex justify-center items-center bg-gradient-to-r from-pink-500 to-purple-500">
   <form onSubmit={submit}
   className="bg-white p-8 rounded-xl w-96 shadow-xl">

   <h2 className="text-2xl font-bold mb-4">Login</h2>

   <input placeholder="Email"
   onChange={e=>setForm({...form,email:e.target.value})}
   className="border p-3 w-full mb-3 rounded"/>

   <input type="password" placeholder="Password"
   onChange={e=>setForm({...form,password:e.target.value})}
   className="border p-3 w-full mb-3 rounded"/>

   {error && <p className="text-red-500">{error}</p>}

   <button className="bg-purple-600 text-white w-full p-3 rounded">
    Login
   </button>

   </form>
  </div>
 )
}

export default Login;
