import Form from "./components/Form";
import { TodoProvider } from "./context/TodoContext";

function App() {
  return (
    <TodoProvider>
      <Form />
    </TodoProvider>
  );
}

export default App;
