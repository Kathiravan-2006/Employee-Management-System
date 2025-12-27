import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Dashboard() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    // fetch employees from backend
    axios
      .get("http://localhost:5000/api/employees")
      .then((res) => setEmployees(res.data))
      .catch((err) => console.error(err));
  }, []);

  const totalEmployees = employees.length;
  const hrCount = employees.filter(e => e.department === "Human Resources (HR)").length;
  const developerCount = employees.filter(e => e.department === "Developer").length;
  const testingCount = employees.filter(e => e.department === "Testing").length;
  const marketingCount = employees.filter(e => e.department === "Marketing").length;
  const customerSupportCount = employees.filter(e => e.department === "Customer Support").length;

  return (
    <>
    <div className="min-h-screen bg-gray-100 p-8">
      
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Total Employees</p>
          <h2 className="text-3xl font-bold text-blue-600">
            {totalEmployees}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">HR Department</p>
          <h2 className="text-3xl font-bold text-purple-600">
            {hrCount}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Developer</p>
          <h2 className="text-3xl font-bold text-yellow-600">
            {developerCount}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Testing</p>
          <h2 className="text-3xl font-bold text-pink-600">
            {testingCount}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Marketing</p>
          <h2 className="text-3xl font-bold text-red-600">
            {marketingCount}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Customer Support</p>
          <h2 className="text-3xl font-bold text-teal-600">
            {customerSupportCount}
          </h2>
        </div>

      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-4">
          Quick Actions
        </h3>

        <div className="flex gap-4">
          <Link to="/add-employee" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Add Employee
          </Link>
          <Link to="/employees" className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900">
            View Employees
          </Link>
        </div>
      </div>

    </div>
    </>
  );
}

export default Dashboard;
