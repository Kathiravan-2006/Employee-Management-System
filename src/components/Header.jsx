import { Link } from "react-router-dom";

const Header = () => {


  return (
    <header className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      
      {/* Left: Logo / Title */}
      <h1 className="text-xl font-bold text-blue-600">
        Employee Management System
      </h1>

      {/* Center: Navigation */}
      <nav className="flex gap-10 text-lg font-medium">
        <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium hover:underline cursor-pointer">Dashboard</Link>
        <Link to="/about" className="text-gray-700 hover:text-blue-600 font-medium hover:underline cursor-pointer">About</Link>
        <Link to='/login' className="text-gray-700 hover:text-blue-600 font-medium hover:underline cursor-pointer">Login</Link>
      </nav>

    </header>
  );
}

export default Header;
