import { Provider } from "react-redux";
import { createStore } from "redux";
import reducer from "./reducer";
import AddTask from "./AddTask";
import ListTask from "./ListTask";

const initialState = {
  tasks: [
    { id: 1, description: "Learn React", isDone: false },
    { id: 2, description: "Build ToDo App", isDone: true },
  ],
  filter: "all",
};

const store = createStore(reducer);

const App = () => {
  return (
    <Provider store={store}>
      <div className="bg-gray-900 min-h-screen text-white">
        <h1 className="text-3xl font-bold text-center p-6">ToDo App</h1>
        <AddTask />
        <ListTask />
      </div>
    </Provider>
  );
};

export default App;
