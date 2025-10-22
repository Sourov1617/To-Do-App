import React, { useState } from "react";
import tick from "../assets/tick.png";
import delete_icon from "../assets/delete.png";
import not_tick from "../assets/not_tick.png";

const Todoitems = ({ text, id, isCompleted, deleteTodo, toggleComplete }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = () => {
    setIsDeleting(true);
    // Wait for animation to complete before actually deleting
    setTimeout(() => {
      deleteTodo(id);
    }, 500);
  };

  return (
    <div 
      className={`flex items-center my-2.5 transition-all duration-500 ${
        isDeleting 
          ? 'opacity-0 scale-75 bg-red-200 rounded-lg -translate-x-4' 
          : 'opacity-100 scale-100'
      }`}
    >
      <div onClick={() => toggleComplete(id)} className="flex flex-1 ml-6 gap-3 items-center cursor-pointer">
        <img className="w-6 h-6" src={isCompleted ? tick : not_tick} alt={isCompleted ? "Completed" : "Not Completed"} />
        <p className={`flex-1 text-md ${isCompleted ? 'line-through text-gray-500' : 'text-gray-800'}`}> {text}</p>
      </div>
      <div className="relative">
        <img 
          onClick={handleDelete} 
          className="cursor-pointer hover:scale-125 transition-transform w-3.5 mr-5" 
          src={delete_icon} 
          alt="Delete" 
        />
      </div>
    </div>
  );
};

export default Todoitems;
