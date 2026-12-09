
import { useState } from 'react';
import './App.css';

import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {

    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState("all");

    function addTask(text) {

        const newTask = {
            id: Date.now(),
            text: text,
            completed: false
        };

        setTasks(previousTasks => [...previousTasks, newTask]);
    }

   
    function toggleTask(id) {

        setTasks(previousTasks =>
            previousTasks.map(task => {

                if (task.id === id) {
                    return {
                        ...task,
                        completed: !task.completed
                    };
                }

                return task;
            })
        );
    }

   
    function deleteTask(id) {

        setTasks(previousTasks =>
            previousTasks.filter(task => task.id !== id)
        );
    }

   
    const filteredTasks = tasks.filter(task => {

        if (filter === "pending") {
            return !task.completed;
        }

        if (filter === "completed") {
            return task.completed;
        }

        return true;
    });

    return (
        <div className="app">

            <h1>TaskFlow</h1>
            <p>Manage your daily tasks</p>

            <TaskForm addTask={addTask} />

            <div className="filters">

                <button onClick={() => setFilter("all")}>
                    All ({tasks.length})
                </button>

                <button onClick={() => setFilter("pending")}>
                    Pending ({tasks.filter(t => !t.completed).length})
                </button>

                <button onClick={() => setFilter("completed")}>
                    Completed ({tasks.filter(t => t.completed).length})
                </button>

            </div>

            <TaskList
                tasks={filteredTasks}
                toggleTask={toggleTask}
                deleteTask={deleteTask}
            />

        </div>
    );
}

export default App;
