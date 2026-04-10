import React from "react";
import { useReducer } from "react";
import Header from "./Header";
import AddTaskForm from "./AddTaskForm";
import FilterBar from "./FilterBar";
import TaskList from "./TaskList/TaskList";
import StatusDashboard from "./statusDashboard";
import ThemeToggle from "./ThemeToggle";
const MainComponent = () => {
  const intialState = {
    tasks: [],
  };
  function reducer(state, action) {
    switch (action.type) {
      case "ADD_TASK":
        return {
          ...state,
          tasks: [
            ...state.tasks,
            {
              id: Date.now(),
              title: action.payload,
              completed: false,
            },
          ],
        };

      case "DELETE_TASK":
        return {
          ...state,
          tasks: state.tasks.filter((task) => task.id !== action.payload),
        };

      case "TOGGLE_TASK":
        return {
          ...state,
          tasks: state.tasks.map((task) =>
            task.id === action.payload
              ? { ...task, completed: !task.completed }
              : task,
          ),
        };

      default:
        return state;
    }
  }
  const [state, dispatch] = useReducer(reducer, intialState);
  return (
    <>
      <Header />
      <FilterBar />
      <AddTaskForm dispatch={dispatch} />
      <TaskList tasks={state.tasks} dispatch={dispatch} />
      <StatusDashboard />
      <ThemeToggle />
    </>
  );
};

export default MainComponent;
