import { useState } from 'react'

import './App.css'



function App() {
  // const fruits = ['Яблоко', 'Банан', 'Апельсин'];

    // const users = [
    //  { id: 1, name: "Nail", age: 50},
    //  { id: 2, name: "Nurkhan", age: 24},
    //  { id: 3, name: "Nikita", age: 25}
    // ]

    // const [tasks, setTasks] = useState(["Wake up","Dinner"])
    // const addTask = () => {
    //   setTasks([...tasks, "New task"])
    // }

  // const [user, setUser] = useState({name: "Nail", age: 50})
  // const birthday = () => {
  //   setUser({...user, age: user.age + 1})
  // }


  const [tasks, setTasks] = useState([]); 
  const [input, setInput] = useState(""); 

  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

    const addTask = () => {
    if (input.trim() === "") return; 
    setTasks([...tasks, input]); 
    setInput(""); 
  };  

const removeTask = (index) => {
  const newTasks = tasks.filter((_, i) => i !== index);
  setTasks(newTasks);
};


  const startEdit = (index) => {
    setEditIndex(index);
    setEditValue(tasks[index]);
  };

  const saveEdit = (index) => {
    if (editValue.trim() === "") return;
    const updatedTasks = tasks.map((task, i) =>
      i === index ? editValue : task
    );
    setTasks(updatedTasks);
    setEditIndex(null);
    setEditValue("");
  };

    const cancelEdit = () => {
    setEditIndex(null);
    setEditValue("");
  };

    return (
    <>
     <div className="container">
      <h1>To-Do List</h1>

      <ul>
        {tasks.map((task, index) => (
          <li key={index} className="task">
            {editIndex === index ? (
              <>
                <input
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                />
                <button onClick={() => saveEdit(index)}>Сохранить</button>
                <button onClick={cancelEdit} style={{ marginLeft: "5px" }}>Отмена</button>
              </>
            ) : (
              <>
                {task}
                <button onClick={() => startEdit(index)} style={{ marginLeft: "10px" }}>
                  ✏️
                </button>
                <button
                  onClick={() => removeTask(index)}
                  style={{ marginLeft: "10px", color: "red" }}
                >
                  Удалить
                </button>
              </>
            )}
          </li>
        ))}
      </ul>

      <div className="input-group">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Введите задачу..."
        />
        <button onClick={addTask}>Добавить</button>
      </div>
    </div>

      {/* <div>
        <h1>{user.name}</h1>
        <h2>Age: {user.age}</h2>
        <button onClick={birthday}>Birthday</button>
      </div> */}




    {/* <div>
      <h1>To-do</h1>

<ul>
  {tasks.map((tasks, index) =>
    <li key={index}>{tasks}</li>
  )}
</ul>
<button onClick={addTask}>Add</button>
    </div> */}


      {/* {users.map(user => (
        <div key={user.id}>
          <h2>{user.name}</h2>
          <p>Age: {user.age}</p>
        </div>
      ))} */}


      {/* {fruits.map((fruit, index) => (
      <li key={index}>{fruit}</li>
  ))} */}
    </>
 
 )
}
export default App
