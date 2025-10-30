import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import FormBuilder from "./pages/FormBuilder";
import FormRenderer from "./pages/FormRenderer";

function App() {
  const [current, setCurrent] = useState<"create" | "render">("create");

  return (
    <BrowserRouter>
      <nav className="bg-gray-100 p-4 flex justify-center gap-6 shadow">
        <Link
          to="/"
          className={`font-medium hover:text-blue-600 ${
            current === "create" ? "text-blue-600" : ""
          }`}
          onClick={() => setCurrent("create")}
        >
          Create Form
        </Link>
        <Link
          to="/render"
          className={`font-medium hover:text-blue-600 ${
            current === "render" ? "text-blue-600" : ""
          }`}
          onClick={() => setCurrent("render")}
        >
          Response
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<FormBuilder />} />
        <Route path="/render" element={<FormRenderer />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
