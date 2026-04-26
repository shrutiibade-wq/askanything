const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

/* REGISTER */
router.post("/register", async(req,res)=>{
 try{
  const {name,email,password} = req.body;

  if(!name || !email || !password){
    return res.status(400).json("All fields required");
  }

  const userExist = await User.findOne({email});
  if(userExist) return res.status(400).json("Email exists");

  const hash = await bcrypt.hash(password,10);

  const user = await User.create({
    name,
    email,
    password:hash
  });

  res.json(user);

 }catch(err){
  res.status(500).json(err.message);
 }
});

/* LOGIN */
router.post("/login", async(req,res)=>{
 try{
  const {email,password} = req.body;

  const user = await User.findOne({email});
  if(!user) return res.status(400).json("Invalid Email");

  const valid = await bcrypt.compare(password,user.password);
  if(!valid) return res.status(400).json("Invalid Password");

  const token = jwt.sign({id:user._id},process.env.JWT_SECRET);

  res.json({token,user});

 }catch(err){
  res.status(500).json(err.message);
 }
});

module.exports = router;
