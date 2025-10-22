import React, { useState, useRef, useEffect } from 'react'
import todo_icon from '../assets/todo_icon.png'
import Todoitems from './Todoitems'
const Todo = () => {

    const inputRef = useRef();
    const [todolist, setTodolist] = useState([]);
    
    // Load todos from localStorage on component mount
    useEffect(() => {
        const savedTodos = localStorage.getItem('todos');
        if (savedTodos) {
            setTodolist(JSON.parse(savedTodos));
        }
    }, []);

    // Save todos to localStorage whenever todolist changes
    useEffect(() => {
        if (todolist.length > 0) {
            localStorage.setItem('todos', JSON.stringify(todolist));
        }
    }, [todolist]);

    const add = () => {
        const inputValue = inputRef.current.value.trim();

        if (inputValue === "") return null;

        const newTodo = {
            id: Date.now(),
            text: inputValue,
            isCompleted: false,
        };
        setTodolist([...todolist, newTodo]);
        inputRef.current.value = "";
    }
    const deleteTodo = (id) => {
        const newTodolist = todolist.filter((item) => item.id !== id);
        setTodolist(newTodolist);
        // Update localStorage after deletion
        if (newTodolist.length === 0) {
            localStorage.removeItem('todos');
        } else {
            localStorage.setItem('todos', JSON.stringify(newTodolist));
        }
    }
    const toggleComplete = (id) => {
        const newTodolist = todolist.map((item) => {
            if (item.id === id) {
                return { ...item, isCompleted: !item.isCompleted };
            }
            return item;
        });
        setTodolist(newTodolist);
        // Immediately update localStorage
        localStorage.setItem('todos', JSON.stringify(newTodolist));
    }
  return (
    <div className="bg-gray-200 flex flex-col place-self-center w-11/13 min-h-[420px] max-w-md rounded-xl ">

        {/* title */}
        <div className='flex items-center p-4 mt-3 justify-center  rounded-t-xl'>
            <img className='w-8' src={todo_icon} alt="" />
            <h2 className='text-3xl font-semibold'>To-Do List</h2>
        </div>

        {/* content */}
        <div className='flex  bg-gray-400 rounded-full mx-4 my-2 justify-between items-center '>
            <input ref={inputRef} className="border-0 flex-1 bg-transparent outline-none border-gray-300 p-2 h-14 rounded-lg pl-7 pr-2 placeholder:text-slate-600" type="text" placeholder="Add a new task"  />
            <button onClick={add} className='bg-orange-500 p-2 border-none h-14 w-28 cursor-pointer text-white text-lg font-medium rounded-full '>Add+</button>
        </div>

        {/* todo items */}
        {todolist.map((item,index) => (
            <Todoitems key={item.id} text={item.text} id={item.id} isCompleted={item.isCompleted} deleteTodo={deleteTodo} toggleComplete={toggleComplete} />
        ))}

    </div>
  )
}

export default Todo