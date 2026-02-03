import { Route, Routes } from "react-router";
import "./App.css";
import Layout from "./Layout";
import Home from "./components/Home/Home";
import About from "./components/About/About";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="" element={<Home/>} />
          <Route path="about" element={<About/>} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
