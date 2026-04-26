import { useState } from "react";

const AuthForm = ({ title, onSubmit, fields, error }) => {

 const [form,setForm] = useState({});

 const handleChange = (name,value)=>{
  setForm({...form,[name]:value});
 };

 return(
  <div className="h-screen flex justify-center items-center bg-gradient-to-r from-pink-500 to-purple-500">

   <form
    onSubmit={(e)=>onSubmit(e,form)}
    className="bg-white p-8 rounded-xl w-96 shadow-xl">

    <h2 className="text-2xl font-bold mb-4">{title}</h2>

    {fields.map(f=>(
     <input
      key={f.name}
      type={f.type}
      placeholder={f.placeholder}
      className="border p-3 w-full mb-3 rounded"
      onChange={e=>handleChange(f.name,e.target.value)}
     />
    ))}

    {error && <p className="text-red-500">{error}</p>}

    <button className="bg-purple-600 text-white w-full p-3 rounded">
     {title}
    </button>

   </form>

  </div>
 );
};

export default AuthForm;
