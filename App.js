
import './App.css';
import Hreader from "./MyComponents/Header";
import Todos from "./MyComponents/Todos";
import Footer from "./MyComponents/Footer";
import React, { useState } from 'react';
import About from "./MyComponents/About";
function App() {
  const onDelete = (todo) =>{
    setTodos(todos.filter((e)=>{
      return e!==todo;
    }));
  }
const [todos, setTodos] = useState([
  
    {
      sno: 3,
      title: "Go to Mall",
      desc: "You need to go to mall for shopping"
    },
  ]);

  return (
    <>
      <Hreader title="My Todos List" />
      <Todos todos={todos} onDelete={onDelete} />
      <Footer />
    </>
  );
}

export default App;

