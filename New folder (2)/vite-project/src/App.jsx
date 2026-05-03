import "./App.css";
import Login from "./components/Login";
import Parent from "./components/Parent";
import CounterContextProvider from './context/CounterContextProvider'

function App() {
  return (
    <CounterContextProvider>
      <h1>Hello app</h1>
      <Parent />
      <h1>Hii login</h1>
      <Login />
    </CounterContextProvider>
  );
}

export default App;
