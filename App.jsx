
import React, { useState } from "react";
import "./App.css";

function App() {
    const [tasks, setTasks] = useState([]);
    const [task, setTask] = useState("");

    // Add Task
    const addTask = () => {
        if (task.trim() === "") {
            alert("Please enter a task!");
            return;
        }

        setTasks([
            ...tasks,
            {
                id: Date.now(),
                name: task,
                completed: false
            }
        ]);

        setTask("");
    };

    // Delete Task
    const deleteTask = (id) => {
        setTasks(tasks.filter(item => item.id !== id));
    };

    // Complete Task
    const completeTask = (id) => {
        setTasks(tasks.map(item =>
            item.id === id
                ? { ...item, completed: !item.completed }
                : item
        ));
    };

    // Edit Task
    const editTask = (id) => {
        const newTask = prompt("Edit your task:");

        if (newTask && newTask.trim() !== "") {
            setTasks(tasks.map(item =>
                item.id === id
                    ? { ...item, name: newTask.trim() }
                    : item
            ));
        }
    };

    const completedCount = tasks.filter(
        item => item.completed
    ).length;

    return (
        <div className="container">

            <h1>My To-Do List</h1>
            <p className="subtitle">
                Organize your daily tasks
            </p>

            <div className="input-box">
                <input
                    type="text"
                    placeholder="Enter your task..."
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") addTask();
                    }}
                />

                <button onClick={addTask}>
                    Add
                </button>
            </div>

            <div className="summary">
                <p>Total Tasks: {tasks.length}</p>
                <p>Completed: {completedCount}</p>
                <p>Pending: {tasks.length - completedCount}</p>
            </div>

            <h3>My Tasks</h3>

            {tasks.length === 0 ? (
                <p className="empty">
                    No tasks added yet!
                </p>
            ) : (
                <ul>
                    {tasks.map(item => (
                        <li key={item.id}>

                            <input
                                type="checkbox"
                                checked={item.completed}
                                onChange={() => completeTask(item.id)}
                            />

                            <span className={
                                item.completed ? "completed" : ""
                            }>
                                {item.name}
                            </span>

                            <button
                                className="edit"
                                onClick={() => editTask(item.id)}
                            >
                                Edit
                            </button>

                            <button
                                className="delete"
                                onClick={() => deleteTask(item.id)}
                            >
                                Delete
                            </button>

                        </li>
                    ))}
                </ul>
            )}

        </div>
    );
}

export default App;
