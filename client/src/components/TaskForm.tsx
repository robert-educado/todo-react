// @ts-nocheck

// <TaskForm addTask={...callback funktion} />
function TaskForm(props) {

  console.log("Rendering <TaskForm>");

  function handleForm(formData) {

    const taskName = formData.get("task");

    // Anropa callback-funktion som är definierad i föräldern eller
    // någonstans högre upp i komponentträdet
    props.addTask({ name: taskName });
  }
  
  return (
   <form action={handleForm}>
     <input type="text" name="task" />
    </form>
  );
}

// Default export - enbart 1 per fil
export default TaskForm;