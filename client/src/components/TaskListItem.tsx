// @ts-nocheck

function TaskListItem(props) {
  console.log("Rendering <TaskListItem>");  
  return (<li>{props.task.name}</li>);
}

export default TaskListItem;