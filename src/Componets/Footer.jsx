// import React from "react";
// import About from "./About";
// import Project from "./Project";

// const Footer = () => {
//   return (
//     <div>
//       <footer className="bg-[#254F22] rounded-base shadow-xs border border-default m-4">
//         <div className="w-full max-w-screen-full mx-auto p-4 md:py-8">
//           <div className="sm:flex sm:items-center sm:justify-between">
//             <a
//               href=""
//               className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse"
//             >
//               <img
//                 src="https://flowbite.com/docs/images/logo.svg"
//                 className="h-7"
//                 alt="Flowbite Logo"
//               />
//               <span className="text-heading self-center text-2xl font-semibold whitespace-nowrap">
//                 Flowbite
//               </span>
//             </a>
//             <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-white sm:mb-0">
//               <li>
//                 <a href={<About />} className="hover:underline me-4 md:me-6">
//                   Home
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:underline me-4 md:me-6">
//                   about
//                 </a>
//               </li>
//               <li>
//                 <a href={<Project />} className="hover:underline me-4 md:me-6">
//                   Licensing
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:underline">
//                   Contact
//                 </a>
//               </li>
//             </ul>
//           </div>
//           <hr className="my-6 border-default sm:mx-auto lg:my-8" />
//           <span className="block text-sm text-white sm:text-center">
//             © 2026
//             <a href="" className="hover:underline">
//               Hiamsnhu mali
//             </a>
//             All Rights Reserved.
//           </span>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Footer;

import React from "react";
import logo from "../Assets/image.png";
import email from "../Assets/Email.png";
import behance from "../Assets/behance.jpg";
import git from "../Assets/git.png";
import link from "../Assets/link.png";
import insta from "../Assets/insta.jpg";

const Footer = () => {
  return (
    <footer className="w-full bg-[#254F22] border-t border-white/10 mt-15">
      <div className="max-w-7xl mx-auto px-8 py-10">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Logo */}
          <div>
            <h2 className="text-3xl font-bold text-white flex gap-4 items-center">
              {" "}
              <img
                src={logo}
                alt="Logo"
                className="w-12 h-12 rounded-full object-cover"
              />
              Himanshu Mali
            </h2>

            <p className="text-gray-300 mt-2 text-sm max-w-sm"></p>
          </div>

          {/* Links */}
          <ul className="flex gap-8 text-gray-300 font-medium">
            <li>
              <a
                href="#hero"
                className="hover:text-white transition duration-300"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="#about"
                className="hover:text-white transition duration-300"
              >
                About
              </a>
            </li>

            <li>
              <a
                href="#projects"
                className="hover:text-white transition duration-300"
              >
                Projects
              </a>
            </li>

            <li>
              <a
                href="#contact"
                className="hover:text-white transition duration-300"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-white/10 my-4"></div>

        <div className="flex  justify-between items-center ">
          <div className="flex  justify-center items-center gap-3">
            <a href="himanshumali0303@gmail.com">
              {" "}
              <img
                src={email}
                alt="Logo"
                className="w-12 h-12 rounded-full object-cover"
              />
            </a>
            <a href="https://www.linkedin.com/in/himanshu-mali-web/">
              <img
                src={link}
                alt="Logo"
                className="w-12 h-12 rounded-full object-cover"
              />
            </a>
            <a href="  https://www.instagram.com/himanshu_mali_art/?hl=enmusic">
              {" "}
              <img
                src={insta}
                alt="Logo"
                className="w-12 h-12 rounded-full object-cover"
              />
            </a>
            <a href="https://www.behance.net/himanshumali5">
              <img
                src={behance}
                alt="Logo"
                className="w-12 h-12 rounded-full object-cover"
              />
            </a>

            <a href="https://github.com/himanshumali0303">
              {" "}
              <img
                src={git}
                alt="Logo"
                className="w-12 h-12 rounded-full object-cover"
              />
            </a>
          </div>

          <p className="text-white">
            © 2026 Himanshu Mali. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
