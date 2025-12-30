import { TodoProvider } from "./contexts/TodoContext";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

const App = () => {
  return (
    <TodoProvider>
      <h1>Todo Management</h1>
      <TodoInput />
      <TodoList />
    </TodoProvider>
  );
};

export default App;
