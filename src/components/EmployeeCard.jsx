const EmployeeCard = ({ id, name, email, department, salary }) => {
  return (
    <div className="bg-white rounded-lg shadow-md w-full max-w-md border">

      {/* Card Content */}
      <div className="p-4 space-y-2 text-sm text-gray-800">
        
        <p>
          <span className="font-semibold">ID:</span> {id}
        </p>

        <p>
          <span className="font-semibold">Name:</span> {name}
        </p>

        <p>
          <span className="font-semibold">Email:</span> {email}
        </p>

        <p>
          <span className="font-semibold">Department:</span> {department}
        </p>

        <p>
          <span className="font-semibold">Salary:</span> ₹{salary}
        </p>

      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 justify-end px-4 py-3 border-t">
        <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">
          View
        </button>
        <button className="bg-yellow-400 text-white px-3 py-1 rounded text-sm hover:bg-yellow-500">
          Edit
        </button>
        <button className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600">
          Delete
        </button>
      </div>

    </div>
  );
};

export default EmployeeCard;
