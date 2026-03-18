import "./App.css";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="*" element={<h1 className="text-center mt-5"><b>Page Not Found</b></h1>} />
    </Routes>
  );
}

export default App;
