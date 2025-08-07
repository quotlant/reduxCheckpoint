import { useState } from "react";
import { useDispatch } from "react-redux";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.description);

  const handleToggle = () =>
    dispatch({ type: "TOGGLE_TASK", payload: task.id });
  const handleEdit = () => {
    if (isEditing && editText.trim()) {
      dispatch({
        type: "EDIT_TASK",
        payload: { id: task.id, description: editText },
      });
    }
    setIsEditing(!isEditing);
  };

  return (
    <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg mb-2">
      <div className="flex items-center">
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={handleToggle}
          className="mr-2 h-5 w-5 text-blue-600"
        />
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="p-1 rounded bg-gray-600 text-white"
            autoFocus
          />
        ) : (
          <span
            className={
              task.isDone ? "line-through text-gray-400" : "text-white"
            }
          >
            {task.description}
          </span>
        )}
      </div>
      <button
        onClick={handleEdit}
        className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded"
      >
        {isEditing ? "Save" : "Edit"}
      </button>
    </div>
  );
};

export default Task;
