import {useEffect, useState} from "react"
import type {TaskList} from "../types/Task.ts";

function usePersistenceTasks() {
    const [tasks, setTasks] = useState<TaskList>(() => {
        const savedTasks = localStorage.getItem("tasks")
        return savedTasks ? JSON.parse(savedTasks) : []
    })

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks))
    }, [tasks])

    return { tasks, setTasks }
}

export default usePersistenceTasks