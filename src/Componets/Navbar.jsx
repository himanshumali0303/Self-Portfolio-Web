// import React, { useState } from "react";
// import Image from "../Assets/image.png";
// import { HiMenu, HiX } from "react-icons/hi";

// const Navbar = () => {
//   const [open, setOpen] = useState(false);
//   return (
//     < div className="sticky top-0 z-50">
//     <nav className=" flex justify-between items-center max-w-7xl mx-auto mt-4 md:mt-6 px-4 md:px-6 py-3 bg-[#254F22] rounded-full shadow-lg ">
//       <div className="  w-25 h-14  rounded-full flex items-center justify-center">
//         <img
//           src={Image}
//           alt="Logo"
//           className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover"
//         />
//       </div>

//       <ul className="hidden md:flex gap-10 text-white ">
//         <li className="hover:text-[#F5B400]  transition">
//           <a href="#hero">Home</a>
//         </li>
//         <li className="hover:text-[#F5B400] transition">
//           <a href="#about">About</a>
//         </li>
//         <li className="hover:text-[#F5B400] transition">
//           <a href="#projects">Projects</a>
//         </li>
//         <li className="hover:text-[#F5B400] transition">
//           <a href="#contact" className="transition duration-300">
//             Contact
//           </a>
//         </li>
//       </ul>

//       <a
//         href="/Himanshu Mali CV.pdf"
//         open
//         className="hidden md:block bg-white text-black hover:bg-[#F5B400] px-6 py-3 rounded-full hover:scale-105 transition text-lg font-semibold"
//       >
//         Download CV
//       </a>

//       <button
//         onClick={() => setOpen(!open)}
//         className="md:hidden text-white text-3xl "
//       >
//         {open ? <HiX /> : <HiMenu />}
//       </button>


     
//     </nav>

//      {open && (
//   <div className="md:hidden max-w-7xl mx-auto mt-3 bg-[#254F22] rounded-3xl p-6 shadow-xl">
//     <ul className="flex flex-col gap-6 text-white text-lg">

//       <li>
//         <a href="#hero" onClick={() => setOpen(false)}>
//           Home
//         </a>
//       </li>

//       <li>
//         <a href="#about" onClick={() => setOpen(false)}>
//           About
//         </a>
//       </li>

//       <li>
//         <a href="#projects" onClick={() => setOpen(false)}>
//           Projects
//         </a>
//       </li>

//       <li>
//         <a href="#contact" onClick={() => setOpen(false)}>
//           Contact
//         </a>
//       </li>

//       <a
//         href="/Himanshu Mali CV.pdf"
//        className="w-full bg-white text-black py-3 rounded-full text-center font-semibold hover:bg-[#F5B400] transition"
//       >
//         Download CV
//       </a>

//     </ul>
//   </div>
// )}
// </div>
//   );
// };

// export default Navbar;

import React, { useState } from "react";
import Image from "../Assets/image.png";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50 px-3 sm:px-5">
      <nav className="flex justify-between items-center max-w-7xl mx-auto mt-4 md:mt-6 px-4 md:px-6 py-2 md:py-3 bg-[#254F22] rounded-full shadow-lg">
        
        {/* Logo */}
        <div className="flex items-center justify-center">
          <img
            src={Image}
            alt="Logo"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
          />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 lg:gap-10 text-white">
          <li className="hover:text-[#F5B400] transition">
            <a href="#hero">Home</a>
          </li>

          <li className="hover:text-[#F5B400] transition">
            <a href="#about">About</a>
          </li>

          <li className="hover:text-[#F5B400] transition">
            <a href="#projects">Projects</a>
          </li>

          <li className="hover:text-[#F5B400] transition">
            <a href="#contact">Contact</a>
          </li>
        </ul>

        {/* Desktop CV */}
        <a
          href="/Full Stack Intern-CV.pdf"
          className="hidden md:block bg-white text-black hover:bg-[#F5B400] px-4 lg:px-6 py-2 lg:py-3 rounded-full hover:scale-105 transition text-sm lg:text-lg font-semibold"
        >
          Download CV
        </a>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-3xl"
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden max-w-7xl mx-auto mt-3 bg-[#254F22] rounded-3xl p-6 shadow-xl">
          <ul className="flex flex-col gap-5 text-white text-lg">
            <li>
              <a href="#hero" onClick={() => setOpen(false)}>
                Home
              </a>
            </li>

            <li>
              <a href="#about" onClick={() => setOpen(false)}>
                About
              </a>
            </li>

            <li>
              <a href="#projects" onClick={() => setOpen(false)}>
                Projects
              </a>
            </li>

            <li>
              <a href="#contact" onClick={() => setOpen(false)}>
                Contact
              </a>
            </li>

            <li>
              <a
                href="/Full Stack Intern-CV.pdf"
                className="block w-full bg-white text-black py-3 rounded-full text-center font-semibold hover:bg-[#F5B400] transition"
              >
                Download CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;