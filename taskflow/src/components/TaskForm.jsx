
import { useState } from 'react';

function TaskForm({ addTask }) {

    const [input, setInput] = useState("");

    function handleSubmit() {

        if (input.trim() === "") {
            return;
        }

        addTask(input);
        setInput("");
    }

    return (
        <div className="task-input">

            <input
                type="text"
                placeholder="Enter your task..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />

            <button
                onClick={handleSubmit}
                disabled={input.trim() === ""}
            >
                Add Task
            </button>

        </div>
    );
}

export default TaskForm;
