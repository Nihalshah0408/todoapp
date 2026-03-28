const auth = require("./auth");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("./models/User");
const express = require('express');
const cors = require('cors');
const app = express();
const mongoose = require("mongoose");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.text())
mongoose.connect("mongodb://127.0.0.1:27017/tododb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const TodoSchema = new mongoose.Schema({
  text: String,
  done: Boolean,
  userId: String
});

const Todo = mongoose.model("Todo", TodoSchema);


app.get("/todos", auth, async (req,res)=>{
  const todos = await Todo.find({userId:req.userId});
  res.json(todos);
});

app.post("/todos",auth, async (req,res)=>{
const newTodo = new Todo({
  text: req.body.text,
  done:false,
  userId:req.userId
});

  await newTodo.save();
  res.json(newTodo);
});

app.put("/todos/:id", async (req,res)=>{
  const todo = await Todo.findById(req.params.id);

  todo.done = !todo.done;

  await todo.save();

  res.json(todo);
});

app.delete("/todos/:id", async (req,res)=>{
  await Todo.findByIdAndDelete(req.params.id);
  res.json({message:"deleted"});
});

app.listen(5000,()=>{
    console.log("server started at port 5000");
});
app.post("/signup", async (req,res)=>{

  const {email,password} = req.body;

  const hashedPassword = await bcrypt.hash(password,10);

  const user = new User({
    email,
    password: hashedPassword
  });

  await user.save();

  res.json({message:"User created"});
});
