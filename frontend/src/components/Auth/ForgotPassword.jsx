const submit = async()=>{
 await axios.post(
 "http://localhost:5000/api/auth/forgot",
 {email}
 );
}
