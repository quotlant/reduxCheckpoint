import { useState } from "react";
import { useDispatch } from "react-redux";

const AddTask = () => {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (description.trim()) {
      const newTask = {
        id: Date.now(),
        description: description.trim(),
        isDone: false,
      };
      dispatch({ type: "ADD_TASK", payload: newTask });
      setDescription("");
    }
  };

  return (
    <div className="p-6 bg-gray-800">
      <div className="flex gap-2">
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add a new task"
          className="flex-1 p-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-blue-500"
        />
        <button
          onClick={handleAdd}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default AddTask;
