import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProblemPage from "./pages/ProblemPage";
import "./styles/global.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/problem/:slug" element={<ProblemPage />} />
      </Routes>
    </BrowserRouter>
  );
}
