import { useState } from "react";
import { NavLink } from "react-router-dom";

export const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <header className="flex justify-between items-center p-6 relative border-b border-gray-600">
      <div className="flex items-center gap-2">
        <span className="p-2 bg-gray-800 rounded-full">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6 text-white"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
            />
          </svg>
        </span>
        <span className={`${isMenuOpen ? "hidden" : "block"}`}>mehedijr@gmail.com</span>
      </div>

      {/* mobile menu */}
      <div
        className="md:hidden z-50"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <div
          className={`w-6 h-0.5 bg-gray-300 transition-all  ${isMenuOpen ? "rotate-45 translate-y-1.5" : ""}`}
        ></div>
        <div
          className={`w-6 h-0.5 bg-gray-300 my-1.5 transition-all  ${isMenuOpen ? "opacity-0" : ""}`}
        ></div>
        <div
          className={`w-6 h-0.5 bg-gray-300 my-1.5 transition-all  ${isMenuOpen ? "-rotate-45 -translate-y-2.5" : ""}`}
        ></div>
      </div>

      {/* dekstop navigation button */}
      <nav className="hidden md:block">
        <ul className="flex space-x-6">
          <li>
            <NavLink className="text-gray-300 hover:text-white">
              Linkdin
            </NavLink>
            <span className="ml-2 text-gray-300">/</span>
          </li>
          <li>
            <NavLink className="text-gray-300 hover:text-white">
              Dribble
            </NavLink>
            <span className="ml-2 text-gray-300">/</span>
          </li>
          <li>
            <NavLink className="text-gray-300 hover:text-white">
              Instagram
            </NavLink>
            <span className="ml-2 text-gray-300">/</span>
          </li>
        </ul>
      </nav>

      {/* mobile navigation menu */}
      <nav className={`fixed md:hidden top-0 right-0 h-screen w-64 bg-black/95 transform transition-transform duration-300 ease-in-out ${isMenuOpen ? "translate-x-0": "translate-x-full"} flex items-center justify-center z-40`}>
      <ul className="flex flex-col space-y-3 text-center">
        <li className="hover:bg-gray-900 py-3 px-16 rounded-full transition duration-200">
            <a onClick={() => setIsMenuOpen(false)} href="#" className="text-gray-300 hover:text-white text-xl">Linkedin</a>
        </li>
        <li className="hover:bg-gray-900 py-3 px-16 rounded-full transition duration-200">
            <a onClick={() => setIsMenuOpen(false)} href="#" className="text-gray-300 hover:text-white text-xl">Dribble</a>
        </li>
        <li  className="hover:bg-gray-900 py-3 px-16 rounded-full transition duration-200">
            <a onClick={() => setIsMenuOpen(false)} href="#" className="text-gray-300 hover:text-white text-xl">Instagram</a>
        </li>
      </ul>
      </nav>

      {/* overlay */}
      {
        isMenuOpen && (
            <div className="fixed md:hidden inset-0 bg-black/50 z-30" onClick={() => setIsMenuOpen(false)}>

            </div>
        )
      }
    </header>
  );
};
