// @ts-nocheck

import TaskListItem from "./TaskListItem";

function TaskList(props) {

  console.log("Rendering <TaskList>");

  return (
    <ul>
      {props.tasks.map(task => <TaskListItem key={task.id} task={task} />)}
    </ul>
  )
}

export default TaskList;