import { useState } from "react";

const AddTaskForm = ({ dispatch }) => {
  const [name, setName] = useState("");

  const handler = (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    dispatch({ type: "ADD_TASK", payload: name });
    setName("");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "40px",
      }}
    >
      <form
        onSubmit={handler}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
          width: "100%",
          maxWidth: "600px",
        }}
      >
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your task..."
          style={{
            flex: 1,
            padding: "12px 16px",
            borderRadius: "10px",
            border: "1px solid #ddd",
            fontSize: "14px",
            outline: "none",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "12px 20px",
            borderRadius: "10px",
            border: "none",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer",
            backgroundColor: "#4f46e5",
            color: "#fff",
          }}
        >
          Add Task
        </button>
      </form>
    </div>
  );
};

export default AddTaskForm;
