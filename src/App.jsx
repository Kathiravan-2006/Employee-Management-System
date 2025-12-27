import { Routes, Route } from "react-router-dom";
import HomeLayout from "./layouts/HomeLayout";
import Dashboard from "./components/Dashboard";
import Login from "./components/LoginForm";
import About from "./components/About";
import EmployeeList from "./components/EmployeeList";
import AddEmployee from "./components/AddEmployee";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<HomeLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
        <Route path="/add-employee" element={<AddEmployee />} />
      </Route>
      <Route path="/employees" element={<EmployeeList />} />
    </Routes>
  );
}

export default App;
