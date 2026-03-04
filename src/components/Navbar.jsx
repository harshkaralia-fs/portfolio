import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const toggleMenu = () => {
    setShowMenu((prev) => !prev);
  };
  return (
    <nav className="flex items-center justify-between h-16 relative px-5">
      <Link to="/" className="text-2xl jetbrains font-bold">
        harsh.karalia
      </Link>

      <div className="hidden md:flex items-center gap-5 jetbrains font-medium">
        <Link to="/">Home</Link>
        <Link to="/">About Me</Link>
        <Link to="/">Projects</Link>
        <Link
          to="/"
          className="py-2 px-5 rounded-full bg-[#e5e5e5] text-[#1c1c1c] text-sm"
        >
          Contact Me
        </Link>
      </div>

      <button onClick={() => toggleMenu()} className="block md:hidden">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-8"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 9h16.5m-16.5 6.75h16.5"
          />
        </svg>
      </button>

      {showMenu && (
        <div className="absolute px-5 py-10 top-16 w-full z-10 left-0 flex flex-col gap-10 font-light bg-[#1c1c1c] text-2xl">
          <Link to="/">Home</Link>
          <Link to="/">About Me</Link>
          <Link to="/">Projects</Link>
          <Link to="/">Contact Me</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
