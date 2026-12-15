import { useEffect, useState } from "react";
import { useParams } from "react-router";

function TaskDetails() {
    
    const [task, setTask] = useState(null);


    // Hämta ut url parametern 
    // /tasks/1
    //const id = window.location.pathname.split("/").pop(); "imperativa sättet"

    let { id } = useParams();

    useEffect(() => {
        fetch("/api/tasks/" + id)
            .then(resp => resp.json())
            .then(data => setTask(data));
    }, []);

    if (!task) {
        return (<div>Laddar...</div>);
    }

    return (
        <>
        <h1>{task.name}</h1>
        <div>Klar: {task.completed ? "Ja" : "Nej"}</div>
        </>
    );
}

export default TaskDetails;