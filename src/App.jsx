import { useState } from 'react'
import './App.css'

function App() {
  let [todolist,setTodolist]= useState([])
  let saveTodoList=(event)=>{
    let toname=event.target.toname.value;
    if(toname.trim()!==""){
      if(!todolist.includes(toname)){
      let finalDolist= [...todolist,toname]
      setTodolist(finalDolist)
      event.target.toname.value = ''; //refreshes input back to empty string
    }
    else{ // returns a alert message when the detail is already present in the list
      alert("To-do detail already exists")
      event.target.toname.value = '';
    }
    }
    else{ //if the input is empty it does not store it
      alert("Please enter To-do details.")
    }
    event.preventDefault(); // It prevents the form to be submitted again
    
  }
  let list= todolist.map((value,index)=>{
    return(
      <TodoListItems 
      value={value} key={index} indexNumber={index} todolist={todolist} setTodolist={setTodolist}/>
    )
  })
  return (
    <>
      <div className='App'>
        <h1>To-Do App</h1>
        <form onSubmit={saveTodoList}>
          <input type="text" name='toname'/>
          <button>Add</button>  
        </form> 
        <div className='outerDiv'>
          {list.length > 0 ? (<ul>{list}</ul>) : (<p>Your To-Do list is empty</p>)}
        </div>
      </div>
    </>
  )
}
export default App

function TodoListItems({value, indexNumber, todolist, setTodolist}){
  let [status,setStatus]=useState(false)

  let deleteRow=()=>{   // To Delete the list item
    let finalData = todolist.filter((v,i)=>i!=indexNumber)
    setTodolist(finalData)
  }

  let checkStatus=()=>{setStatus(!status)}   // To check Uncheck the list item

  let updateRow=()=>{  // To Update the list item 
    let newValue = prompt("Update your To-do:", value)
    if(newValue.trim()!==""){
      let updatedList = todolist.map((item,i)=>i===indexNumber ? newValue : item)
        setTodolist(updatedList)
      }
  }
  return(
    <li onClick={checkStatus} className={status ? 'checked' : ''}>{indexNumber+1}:- {value}
      <span onClick={(e)=>{e.stopPropagation(); updateRow();}}>✏️</span>
      <span onClick={(e)=>{e.stopPropagation(); deleteRow();}}>&times;</span>
    </li>
  )
}