import EmployeeCard from "./EmployeeCard";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/employees");
        setEmployees(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      
      {/* TOP BLUE HEADER (like photo) */}
      <div className="bg-indigo-600 text-white py-6 text-center text-2xl font-bold">
        Employee Management System
      </div>

      {/* PAGE CONTENT */}
      <div className="p-8">
        
        {/* Title + Button */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Employee List</h1>
        </div>
        <Link
            to="/add-employee"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
            Add New Employee
        </Link>
        <br />

        {/* CARD VIEW */}
        <div className="flex flex-row gap-6 flex-wrap justify-center">
          {employees.length > 0 ? (
            employees.map((emp) => (
              <EmployeeCard
                key={emp._id}
                id={emp.empId}
                name={emp.name}
                email={emp.email}
                department={emp.department}
                salary={emp.salary}
              />
            ))
          ) : (
            <p className="text-gray-500 text-center w-full">
              No employees found
            </p>
          )}
        </div>

        {/* FOOTER */}
        <p className="text-center text-gray-500 mt-10">
          © 2025 Employee Management System
        </p>
      </div>
    </div>
  );
};

export default EmployeeList;
