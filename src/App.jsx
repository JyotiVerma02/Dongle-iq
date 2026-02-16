import { Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import FormPage from "./FormPage";
import Admin from "./pages/Admin";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/form" element={<FormPage />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}

export default App;
