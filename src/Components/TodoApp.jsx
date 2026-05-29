import React, { useEffect, useState } from "react";

function TodoApp() {
  const savedData = JSON.parse(localStorage.getItem('data')) || {}

  const [inputValue, setInputValue] = useState('');
  const [upId, setUpId] = useState(savedData.upId || null)
  const [todos, setTodos] = useState(savedData.todos || [])
  const [update, setUpdate] = useState(savedData.update || false);

  useEffect(()=>{
     const data = {
       todos: todos,
       update: update,
       upId: upId,
     }
     localStorage.setItem('data', JSON.stringify(data))
   },[todos, update, upId])


  const handleTask = () => {
    if (inputValue.trim() === "") {
      alert("Please enter task!");
      return;
    }
    
    if (!todos.includes(inputValue)) {
      const finalTodoList = [...todos, {text: inputValue, completed: false}];
      setTodos(finalTodoList);
      setInputValue("");
    } else {
      alert("This task is already exist!");
    }
  };

  const handleUpdate = ()=>{
   if(inputValue === ''){
    alert('Please Update your task!')
    return;
   }

   const updatedTodos = [...todos]
   updatedTodos[upId] = {...updatedTodos[upId], text: inputValue}
   setTodos(updatedTodos)
   setInputValue('')
   setUpdate(false)
  }

  const editTodo = (index) => {
    const finalData = todos.filter((i) => i === todos[index]);
    setInputValue(finalData[0].text);
    setUpId(index)
    setUpdate(true)
  };

  const deleteTodo = (index) => {
    const finalData = todos.filter((i) => i !== todos[index]);  
    setTodos(finalData);
  };

  const toggleTodo = (index) => {
    const newTodo = todos.map((todo, i)=>{
      if(i === index){
        return {...todo, completed: !todo.completed }
      }
      return todo
    })
    setTodos(newTodo)
  } 

  return (
    
    <div className="container">
      <h2>To-Do-List</h2>
      <div className="row">
        <input type="text" value={inputValue || ''} placeholder="Add your task" onChange={(e) => setInputValue(e.target.value)}/>
        { update ? <button onClick={handleUpdate}> Update</button> : <button onClick={handleTask}> Add</button>} 
      </div>
        {todos.map((val, index) => {
          return (
            <ul key={index} >
                <li       
                  className={val.completed ? "completed" : 'none'} 
                  onClick={() => toggleTodo(index)} 
                >
                 {index + 1}. {val.text}                 
                </li>
                <button className="span" onClick={()=>deleteTodo(index)}>&times;</button>
                <button className='edit' onClick={()=> editTodo(index)}>Edit</button>
            </ul>
            );
          })}
    </div>
  );
}

export default TodoApp;
