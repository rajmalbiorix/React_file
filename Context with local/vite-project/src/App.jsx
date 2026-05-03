import { Routes, Route } from "react-router-dom";
import List from "./components/List";
import Form from "./components/Form";
import { TodoProvider } from "./context/Todo";

const App = () => {


  return (
    <TodoProvider
    
    >
      <Routes>
        <Route
          path="/"
          element={
            <List/>
          }
        />
        <Route
          path="/Form"
          element={
            <Form/>
          }
        />
      </Routes>
    </TodoProvider>
  );
};

export default App;
