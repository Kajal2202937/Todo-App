import React from "react";

const TaskItem = ({ task, dispatch }) => {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: "600px",
        padding: "15px 20px",
        borderRadius: "10px",
        backgroundColor: "#ffffff",
        boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() =>
            dispatch({
              type: "TOGGLE_TASK",
              payload: task.id,
            })
          }
        />

        <span
          style={{
            textDecoration: task.completed ? "line-through" : "none",
            color: task.completed ? "#888" : "#333",
            fontSize: "15px",
          }}
        >
          {task.title}
        </span>
      </div>

      <button
        onClick={() =>
          dispatch({
            type: "DELETE_TASK",
            payload: task.id,
          })
        }
        style={{
          border: "none",
          backgroundColor: "#ef4444",
          color: "#fff",
          padding: "6px 12px",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Delete
      </button>
    </div>
  );
};

export default TaskItem;
