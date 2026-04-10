// import React from "react";

// const TaskList = ({ tasks }) => {
//   const res = tasks.map((task) => {
//     return <React.Fragment key={task.id}>{task.title}</React.Fragment>;
//   });
//   return <div>{res}</div>;
// };

// export default TaskList;
import React from "react";
import TaskItem from "./TaskItem";

const TaskList = ({ tasks, dispatch }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <div style={{ textAlign: "center", marginTop: "30px", color: "#777" }}>
        <p>No tasks available</p>
      </div>
    );
  }

  return (
    <div
      style={{
        marginTop: "30px",
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        alignItems: "center",
      }}
    >
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} dispatch={dispatch} />
      ))}
    </div>
  );
};

export default TaskList;
