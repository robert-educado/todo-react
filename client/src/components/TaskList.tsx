
// <TaskList tasks={tasks} heading="Mina uppgifter" />
function TaskList(props) {
  return (
    <>
      <h2>{props.heading}</h2>
      <ul>
        {props.tasks.map(task => (
          <li key={task.id}>
            {task.name}
          </li>
        ))}
      </ul>
    </>
  )
}

export default TaskList;