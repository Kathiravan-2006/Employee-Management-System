import bgImage from "/Images/Login_Background.jpg";

function About() {
  return (
    <>
      <div
          className="min-h-screen bg-cover bg-center relative absolute inset-0 bg-black/60 flex items-center justify-center "
          style={{ backgroundImage: `url(${bgImage})` }}
      >    
      <div className="absolute inset-0 bg-black/60"/>
      <div className="max-w-4xl mx-auto bg-blue-300 p-8 rounded-xl shadow-md relative backdrop-blur-lg shadow-2xl w-full max-w border-5 border-red-300">

        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          About Employee Management System
        </h1>

        <p className="text-black-700 text-lg mb-4">
          The Employee Management System is a web-based application designed
          to manage employee records efficiently. It allows administrators
          to add, view, update, and delete employee information in a secure
          and organized manner.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">
          Key Features
        </h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Admin login with authentication</li>
          <li>Add, update, and delete employee records</li>
          <li>View employee details in a structured format</li>
          <li>Secure backend using JWT authentication</li>
        </ul>

        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">
          Technologies Used
        </h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Frontend: React.js with Tailwind CSS</li>
          <li>Backend: Node.js with Express.js</li>
          <li>Database: MongoDB</li>
        </ul>

        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">
          Project Purpose
        </h2>
        <p className="text-gray-700">
          This project is developed for academic purposes to demonstrate
          full-stack web development concepts including frontend design,
          backend API development, database connectivity, and authentication.
        </p>
      </div>
    </div>
    </>
  );
}

export default About;
