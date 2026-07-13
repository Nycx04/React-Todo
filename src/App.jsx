import './App.css';
import { useState } from 'react';

function Todolist (){
  const [task, setTask] = useState([[
    "Responsibility as a son",
    "play Games",
    "Go to the gym",
    "Study"
  ]]);

  return(
    <div>
      <h1>Todo-List</h1>

    </div>
  );
}

export default Todolist;