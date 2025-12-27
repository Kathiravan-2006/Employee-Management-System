import { useState } from "react";
import axios from "axios";

const AddEmployee = () => {
  const [empId, setEmpId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [salary, setSalary] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!empId || !name || !email || !department || !salary) {
      alert("All fields are required");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/employees", {
        empId: Number(empId),
        name,
        email,
        department,
        salary: Number(salary),
      });

      console.log(res.data);
      alert("Employee Added Successfully");

      // clear form
      setEmpId("");
      setName("");
      setEmail("");
      setDepartment("");
      setSalary("");
    } catch (error) {
      console.error(error);
      alert("Error adding employee");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-bold text-center mb-4">
          Add Employee
        </h2>

        <input
          type="number"
          placeholder="Employee ID"
          className="w-full px-4 py-2 border rounded-lg"
          value={empId}
          onChange={(e) => setEmpId(e.target.value)}
        />

        <input
          type="text"
          placeholder="Employee Name"
          className="w-full px-4 py-2 border rounded-lg"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-2 border rounded-lg"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <select
          className="w-full px-4 py-2 border rounded-lg"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="">Select Department</option>
          <option value="Human Resources (HR)">Human Resources (HR)</option>
          <option value="Developer">Developer</option>
          <option value="Testing">Testing</option>
          <option value="Marketing">Marketing</option>
          <option value="Customer Support">Customer Support</option>
        </select>

        <input
          type="number"
          placeholder="Salary"
          className="w-full px-4 py-2 border rounded-lg"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Add Employee
        </button>
      </form>
    </div>
  );
};

export default AddEmployee;
