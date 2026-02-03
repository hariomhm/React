import { Route, Routes } from "react-router-dom";
import Layout from "./Layout";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import TodoList from "./Projects/TodoList";
import { CurrencyConverter, PasswordGenerater } from "./Projects/CurrencyConverter";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />

          <Route path="about" element={<About />} />

          <Route path="projects" element={<Projects />} />
          <Route path="projects/todolist" element={<TodoList />} />
          <Route path="projects/passwordgenerater" element={<PasswordGenerater />} />
          <Route path="projects/currencyconverter" element={<CurrencyConverter />} />
        </Route>
      </Routes>

    </div>
  );
}

export default App;
