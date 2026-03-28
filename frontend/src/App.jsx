import Login from "./Login";
import { useState,useEffect } from "react";
import axios from "axios";

function App() {
  const[token,setToken] = useState(localStorage.getItem("token"));
if(!token){
  return <Login setToken={setToken} />;
}

  const[todos,setTodos]=useState([]);
  const[text,setText]=useState("");
 

const fetchTodos = async()=>{
  const res = await axios.get("http://localhost:5000/todos",{
    headers:{
      authorization: token
    }
  });
  setTodos(res.data);
};
  useEffect(()=>{
    fetchTodos();
  },[]);

  const addTodo = async () => {
  if (!text) return;

  await axios.post(
    "http://localhost:5000/todos",
    { text },
    { headers: { authorization: token } }
  );

  setText("");
  fetchTodos();
};

  const deleteTodo = async (_id) => {
  await axios.delete(`http://localhost:5000/todos/${_id}`, {
    headers: { authorization: token }
  });
  fetchTodos();
};

const toggleTodo = async (_id) => {
  await axios.put(`http://localhost:5000/todos/${_id}`, {}, {
    headers: { authorization: token }
  });
  fetchTodos();
};

  return (
    <div style={{textAlign:"center",marginTop:"50px"}}>

      <h1>Todo List</h1>

      <input
        value={text}
        onChange={(e)=>setText(e.target.value)}
        placeholder="enter task"
      />

      <button onClick={addTodo}>Add</button>

      <ul style={{listStyle:"none"}}>

        {todos.map((todo)=>(
          <li key={todo._id} style={{margin:"10px 0"}}>

  <span
    style={{
      marginRight:"10px",
      textDecoration: todo.done ? "line-through" : "none"
    }}
  >
    {todo.text}
  </span>

  <button onClick={()=>toggleTodo(todo._id)}>
    Done
  </button>

  <button
    onClick={()=>deleteTodo(todo._id)}
    style={{marginLeft:"10px"}}
  >
    Delete
  </button>

</li>
        ))}

      </ul>

    </div>
  );
}


export default App;
