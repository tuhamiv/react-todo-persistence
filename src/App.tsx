import {useRef, type KeyboardEvent} from "react"
import usePersistenceTasks from "./hooks/usePersistenceTasks.ts";

function App() {

    const { tasks, setTasks } = usePersistenceTasks()

    const incompletedTasks = tasks.filter((task) => !task.completed)

    const taskTextRef = useRef<HTMLInputElement>(null)

    const handleAddTask = () => {
        const taskText = taskTextRef.current?.value
        if (!taskText) return
        setTasks((prev) => [...prev, {id: crypto.randomUUID(), text: taskText, completed: false}])
        taskTextRef.current!.value = ""
    }

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            handleAddTask()
        }
    }

    const handleTaskCompleted = (id: string) => {
        setTasks(prev => prev.map(task=> task.id === id ? { ...task, completed: !task.completed } : task))
    }

    const handleDeleteTask = (id: string) => {
        setTasks(prev => prev.filter((task) => task.id !== id))
    }

    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="flex flex-col gap-2 max-w-7xl mx-auto">
                <h1 className="text-2xl font-bold text-gray-700">Your To Do</h1>
                <div className="flex gap-2">
                    <input className="flex-1 border-b-2 border-gray-400 px-2 py-1" type="text" placeholder="Add a new task" ref={taskTextRef} onKeyDown={handleKeyDown} />
                    <button className="bg-gray-700 text-white rounded-md px-3 py-1 hover:bg-gray-600" onClick={handleAddTask}>+</button>
                </div>
                <div className="flex flex-col gap-2">
                    {tasks.map((task) => (
                        <div className="flex justify-between border border-gray-400 rounded-md p-2 select-none" key={task.id}>
                            <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleTaskCompleted(task.id)}>
                                <input className="" type="checkbox" checked={task.completed} readOnly={true} />
                                <span className={task.completed ? "line-through" : ""}>{task.text}</span>
                            </div>
                            <button className="text-sm hover:bg-gray-200 rounded-md p-1" onClick={() => handleDeleteTask(task.id)}>❌</button>
                        </div>
                    ))}
                </div>
                <div>Remaining tasks: {incompletedTasks.length}</div>
            </div>
        </div>
    )

}

export default App
