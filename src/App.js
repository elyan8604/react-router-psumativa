import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import EmployeeDetail from "./pages/EmployeeDetail";
import Message from "./pages/Message";
import "./styles.css";

function App() {
  const user = {
    name: "Juan",
    email: "juan@gmail.com"
  };

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/about/:id" element={<EmployeeDetail />} />
        <Route path="/message" element={<Message user={user} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;