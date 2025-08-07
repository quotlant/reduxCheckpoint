import { useSelector } from "react-redux";
import Task from "./Task";

const ListTask = () => {
  const { tasks, filter } = useSelector((state) => state);
  const filteredTasks =
    filter === "done"
      ? tasks.filter((task) => task.isDone)
      : filter === "not"
      ? tasks.filter((task) => !task.isDone)
      : tasks;

  return (
    <div className="p-6">
      <div className="mb-4">
        <button
          onClick={() => dispatch({ type: "SET_FILTER", payload: "all" })}
          className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded mr-2"
        >
          All
        </button>
        <button
          onClick={() => dispatch({ type: "SET_FILTER", payload: "done" })}
          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded mr-2"
        >
          Done
        </button>
        <button
          onClick={() => dispatch({ type: "SET_FILTER", payload: "not" })}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
        >
          Not Done
        </button>
      </div>
      {filteredTasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
};

export default ListTask;
