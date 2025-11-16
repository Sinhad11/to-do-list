import React, { useState } from "react";
import { MdDeleteForever, MdEdit } from "react-icons/md";

function Todo() {

  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);


  const handleAddTask = (e) => {
    e.preventDefault();

    if (inputValue.trim() === "") return;

    if (isEditing) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editId ? { ...task, text: inputValue } : task
        )
      );
      setIsEditing(false);
      setEditId(null);
    } else {
      const newTask = {
        id: Date.now(),
        text: inputValue,
        completed: false,
      };
      setTasks((prev) => [...prev, newTask]);
    }

    setInputValue("");
  };


  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };


  const handleEdit = (id) => {
    const taskToEdit = tasks.find((task) => task.id === id);
    setInputValue(taskToEdit.text);
    setIsEditing(true);
    setEditId(id);
  };


  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

 
  const handleClearAll = () => {
    setTasks([]);
  };

  return (
    <div className="flex justify-center items-start min-h-screen bg-slate-200 p-4">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h1 className="text-3xl font-bold text-green-600 text-center mb-4">
          To-Do List
        </h1>

        <form
          onSubmit={handleAddTask}
          className="flex items-center border border-green-300 rounded-lg overflow-hidden mb-4"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Add a new task"
            className="flex-1 p-2 outline-none text-gray-700"
          />
          <button
            type="submit"
            className="bg-green-500 text-white px-4 py-2 hover:bg-green-600 transition"
          >
            {isEditing ? "Update" : "Add"}
          </button>
        </form>

  
        {tasks.length > 0 ? (
          <ul className="space-y-2">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="flex justify-between items-center bg-white p-2 shadow rounded-lg hover:bg-pink-100 transition-all"
              >
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleComplete(task.id)}
                    className="w-5 h-5 accent-green-500"
                  />
                  <p
                    className={`${
                      task.completed
                        ? "line-through text-gray-400"
                        : "text-gray-700"
                    }`}
                  >
                    {task.text}
                  </p>
                </div>
                <div className="flex gap-2 justify-end">
                  <span
                    onClick={() => handleEdit(task.id)}
                    className="text-orange-500 text-2xl cursor-pointer"
                  >
                    <MdEdit />
                  </span>
                  <span
                    onClick={() => handleDelete(task.id)}
                    className="text-red-500 text-2xl cursor-pointer"
                  >
                    <MdDeleteForever />
                  </span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-gray-500 mt-4">
            No tasks yet. Add one!
          </p>
        )}

     
        {tasks.length > 0 && (
          <button
            onClick={handleClearAll}
            type="button"
            className="bg-red-500 text-white rounded px-4 py-2 mt-4 hover:bg-red-700 transition w-full"
          >
            Clear All
          </button>
        )}
      </div>
    </div>
  );
}

export default Todo;

