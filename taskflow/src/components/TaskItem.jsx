
function TaskItem({ task, toggleTask, deleteTask }) {

    return (
        <div className="task-item">

            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
            />

            <p className={task.completed ? "completed" : ""}>
                {task.text}
            </p>

            <button onClick={() => deleteTask(task.id)}>
                Delete
            </button>

        </div>
    );
}

export default TaskItem;
