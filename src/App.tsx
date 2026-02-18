import { BrowserRouter, Route, Routes } from "react-router-dom";
import AuthComponent from "./component/AuthComponent";
import Dashboard from "./component/Dahsboard";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AuthComponent />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
