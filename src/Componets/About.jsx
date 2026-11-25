// import React, { useState } from "react";

// const About = () => {
//   const [activeTab, setActiveTab] = useState("");

//   return (
//     <section
//       id="about"
//       className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start"
//     >
//       <div>
//         <div>
//           <h1 className="text-4xl md:text-5xl font-bold">About me</h1>

//           <p className="text-gray-500  bg-white mt-3 text-xl shadow-lg rounded-2xl p-5">
//             Frontend Developer || React Developer || UI Developer
//           </p>
//         </div>

//         <div className="flex flex-wrapjustify-center lg:justify-start gap-4 mb-8 mt-5 bg-red-50 shadow-lg rounded-2xl p-5">
//           <button
//             onClick={() => setActiveTab("Education")}
//             className={`px-5 py-3 text-sm md:text-base rounded-full transition-all duration-300 ${
//               activeTab === "Education"
//                 ? "bg-[#F5B400] text-black"
//                 : "bg-[#254F22] text-white border"
//             }`}
//           >
//             Education
//           </button>

//           <button
//             onClick={() => setActiveTab("Skills")}
//             className={`px-6 py-3 rounded-full transition-all duration-300 ${
//               activeTab === "Skills"
//                 ? "bg-[#F5B400] text-black"
//                 : "bg-[#254F22] text-white border"
//             }`}
//           >
//             Skills
//           </button>
//           <button
//             onClick={() => setActiveTab("Experience")}
//             className={`px-6 py-3 rounded-full transition-all duration-300 ${
//               activeTab === "Experience"
//                 ? "bg-[#F5B400] text-black"
//                 : "bg-[#254F22] text-white border"
//             }`}
//           >
//             Exprience
//           </button>
//           <button
//             onClick={() => setActiveTab("Goal")}
//             className={`px-6 py-3 rounded-full transition-all duration-300 ${
//               activeTab === "Goal"
//                 ? "bg-[#F5B400] text-black"
//                 : "bg-[#254F22] text-white border"
//             }`}
//           >
//             Goal
//           </button>
//         </div>
//       </div>

//       <div className="">
//         {activeTab === "Education" && (
//           <div className="bg-white shadow-lg rounded-2xl p-8 w-full ">
//             <h2 className=" text-xl font-bold">🎓Education</h2>

//             <p className="font-semibold text-xl m-3">
//               {" "}
//               Completed Diploma in Fine Arts from Ahmedabad, Gujarat (2019 –
//               2024). Alongside my studies, I developed a strong interest in web
//               development and dedicated my time to learning modern frontend
//               technologies through self-learning and real-world projects.
//             </p>
//           </div>
//         )}

//         {activeTab === "Skills" && (
//           <div className="bg-white shadow-lg rounded-2xl p-8 w-full  ">
//             <h2 className=" text-base md:text-lg space-y-5 font-bold">
//               💻Skills
//             </h2>
//             <div className="flex gap-8 mt-3 ">
//               <ul
//                 className="space-y-4 text-base
// md:text-lg
// leading-8 font-semibold list-disc pl-4 "
//               >
//                 <li>
//                   <span className="font-bold">Frontend:</span> HTML5, CSS3,
//                   JavaScript, React.js, Tailwind CSS, Bootstrap
//                 </li>
//                 <li>
//                   <span className="font-bold">Backend:</span>{" "}
//                   Node.js(Learning){" "}
//                 </li>
//                 <li>
//                   <span className="font-bold">Tools:</span>Figma, Adobe
//                   illustaror, Canva, AI{" "}
//                 </li>
//                 <li>
//                   <span className="font-bold">Other:</span> Git, Responsive
//                   Design, Problem-Solving,Team work{" "}
//                 </li>
//               </ul>
//             </div>
//           </div>
//         )}

//         {activeTab === "Experience" && (
//           <div className="bg-white shadow-lg rounded-2xl p-8 w-full">
//             <h2 className="  text-xl font-bold">🚀Experience</h2>

//             <p className="font-semibold text-base md:text-lg leading-8 m-3">
//               Frontend Developer Fresher with hands-on experience building
//               responsive websites and React applications. Developed multiple
//               personal projects using modern technologies and currently seeking
//               an internship where I can contribute, learn, and grow as a
//               professional developer.
//             </p>
//           </div>
//         )}
//         {activeTab === "Goal" && (
//           <div className="bg-white shadow-lg rounded-2xl p-8 w-full">
//             <h2 className=" text-xl font-bold">🎯Goal</h2>

//             <p className="font-semibold text-base md:text-lg leading-8 m-3">
//               My goal is to become a skilled Full Stack Developer by building
//               scalable, user-friendly, and high-performance web applications. I
//               am passionate about continuous learning, solving real-world
//               problems, and creating products that deliver meaningful user
//               experiences.
//             </p>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// };

// export default About;

import React, { useState } from "react";

const About = () => {
  const [activeTab, setActiveTab] = useState("");

  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start"
    >
      {/* Left */}
      <div>
        <h1 className="text-4xl md:text-5xl font-bold">
          About me
        </h1>

        <p className="text-gray-500 bg-white mt-3 text-base sm:text-xl shadow-lg rounded-2xl p-5">
          Full stack Developer || React Developer || Python/Django Developer
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-5 mb-8 mt-5 bg-red-50 shadow-lg rounded-2xl p-4 sm:p-5">

          <button
            onClick={() => setActiveTab("Education")}
            className={`px-4 sm:px-5 py-3 text-sm sm:text-base rounded-full transition ${
              activeTab === "Education"
                ? "bg-[#F5B400] text-black"
                : "bg-[#254F22] text-white"
            }`}
          >
            Education
          </button>

          <button
            onClick={() => setActiveTab("Skills")}
            className={`px-4 sm:px-5 py-3 text-sm sm:text-base rounded-full transition ${
              activeTab === "Skills"
                ? "bg-[#F5B400] text-black"
                : "bg-[#254F22] text-white"
            }`}
          >
            Skills
          </button>

          <button
            onClick={() => setActiveTab("Experience")}
            className={`px-4 sm:px-5 py-3 text-sm sm:text-base rounded-full transition ${
              activeTab === "Experience"
                ? "bg-[#F5B400] text-black"
                : "bg-[#254F22] text-white"
            }`}
          >
            Experience
          </button>

          <button
            onClick={() => setActiveTab("Goal")}
            className={`px-4 sm:px-5 py-3 text-sm sm:text-base rounded-full transition ${
              activeTab === "Goal"
                ? "bg-[#F5B400] text-black"
                : "bg-[#254F22] text-white"
            }`}
          >
            Goal
          </button>
        </div>
      </div>

      {/* Right Content */}
      <div className="w-full">

        {activeTab === "Education" && (
          <div className="bg-white shadow-lg rounded-2xl p-6 sm:p-8 w-full">
            <h2 className="text-xl font-bold">
              🎓 Education
            </h2>

            <p className="font-semibold text-base sm:text-lg leading-7 sm:leading-8 mt-4">
              Completed Diploma in Fine Arts from Ahmedabad, Gujarat
              (2019–2024). Alongside my studies, I developed a strong
              interest in web development and dedicated my time to
              learning modern frontend technologies through self-learning
              and real-world projects.
            </p>
          </div>
        )}

        {activeTab === "Skills" && (
          <div className="bg-white shadow-lg rounded-2xl p-6 sm:p-8 w-full">
            <h2 className="text-xl font-bold">
              💻 Skills
            </h2>

            <ul className="space-y-4 text-base sm:text-lg leading-7 sm:leading-8 font-semibold list-disc pl-5 mt-4">
              <li>
                <span className="font-bold">Frontend:</span>{" "}
                HTML5, CSS3, JavaScript, React.js, Tailwind CSS, Bootstrap
              </li>

              <li>
                <span className="font-bold">Backend:</span>{" "}
                Python , Django , Django Rest Framework
              </li>

              <li>
                <span className="font-bold">Databse:</span>{" "}
                Postgresql , SQLite, SQL 
              </li>

              <li>
                <span className="font-bold">UI/UX:</span>{" "}
                Responsive Web Design, Figma, Adobe Illustrator
              </li>

              <li>
                <span className="font-bold">Tools:</span>{" "}
                Git version control, GitHub , Postman , VS Code
              </li>
            </ul>
          </div>
        )}

        {activeTab === "Experience" && (
          <div className="bg-white shadow-lg rounded-2xl p-6 sm:p-8 w-full">
            <h2 className="text-xl font-bold">
              🚀 Experience
            </h2>

            <p className="font-semibold text-base sm:text-lg leading-7 sm:leading-8 mt-4">
            [ Saharan techverse - internship ] 
            </p>
            <p>[ Frontend Developer ]  | [Haryana ( Remote ) ]
            </p> <p>[AUG 2026 – Nov 2026]</p>
            {/* <p> Designed and developed responsive, user-friendly interfaces for E-commerce, Travel, and Jewelry web applications using modern frontend technologies.
Integrated backend RESTful APIs to fetch and render dynamic product and booking data; built and tested custom APIs using Django and Postman.
Gained hands-on backend development experience with Python and Django, understanding end-to-end data flow and database connectivity.
 Performed cross-browser testing, resolved UI/API bugs, and improved overall application performance and responsiveness.
Managed source code using Git and GitHub, collaborating closely with backend developers to align frontend features with server-side logic.
Explored AI models and modern development workflows to assist in faster coding, debugging, and feature implementation..</p> */}
          </div>
        )}

        {activeTab === "Goal" && (
          <div className="bg-white shadow-lg rounded-2xl p-6 sm:p-8 w-full">
            <h2 className="text-xl font-bold">
              🎯 Goal
            </h2>

            <p className="font-semibold text-base sm:text-lg leading-7 sm:leading-8 mt-4">
              My goal is to become a skilled Full Stack Developer by
              building scalable, user-friendly, and high-performance web
              applications. I am passionate about continuous learning,
              solving real-world problems, and creating products that
              deliver meaningful user experiences.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default About;