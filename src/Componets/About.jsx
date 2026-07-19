import React, { useState } from "react";

const About = () => {
  const [activeTab, setActiveTab] = useState("");

  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start" 
    >
      <div>
        <div>
          <h1 className="text-4xl md:text-5xl font-bold">About me</h1>

          <p className="text-gray-500  bg-white mt-3 text-xl shadow-lg rounded-2xl p-5">
            Frontend Developer || React Developer || UI Developer
          </p>
        </div>

        <div className="flex
flex-wrap
justify-center
lg:justify-start
gap-4
mb-8
mt-5
bg-red-50
shadow-lg
rounded-2xl
p-5">
          <button
            onClick={() => setActiveTab("Education")}
            className={`px-5 py-3 text-sm md:text-base rounded-full transition-all duration-300 ${
              activeTab === "Education"
                ? "bg-[#F5B400] text-black"
                : "bg-[#254F22] text-white border"
            }`}
          >
            Education
          </button>

          <button
            onClick={() => setActiveTab("Skills")}
            className={`px-6 py-3 rounded-full transition-all duration-300 ${
              activeTab === "Skills"
                ? "bg-[#F5B400] text-black"
                : "bg-[#254F22] text-white border"
            }`}
          >
            Skills
          </button>
          <button
            onClick={() => setActiveTab("Experience")}
            className={`px-6 py-3 rounded-full transition-all duration-300 ${
              activeTab === "Experience"
                ? "bg-[#F5B400] text-black"
                : "bg-[#254F22] text-white border"
            }`}
          >
            Exprience
          </button>
          <button
            onClick={() => setActiveTab("Goal")}
            className={`px-6 py-3 rounded-full transition-all duration-300 ${
              activeTab === "Goal"
                ? "bg-[#F5B400] text-black"
                : "bg-[#254F22] text-white border"
            }`}
          >
            Goal
          </button>
        </div>
      </div>

      <div className="">
        {activeTab === "Education" && (
          <div className="bg-white shadow-lg rounded-2xl p-8 w-full ">
            <h2 className=" text-xl font-bold">🎓Education</h2>

<p className="font-semibold text-xl m-3"> Completed Diploma in Fine Arts from Ahmedabad, Gujarat (2019 – 2024). Alongside my studies, I developed a strong interest in web development and dedicated my time to learning modern frontend technologies through self-learning and real-world projects.</p>
            {/* <ul className="  mt-3  text-xl font-semibold">
              <li>Diploma Of Fine arts</li>
              <li>Ahmedabad, Gujarat</li>
              <li>2019 - 2024</li>
            </ul> */}
          </div>
        )}

        {activeTab === "Skills" && (
          <div className="bg-white shadow-lg rounded-2xl p-8 w-full  ">
            <h2 className=" text-base md:text-lg space-y-5 font-bold">💻Skills</h2>
            <div className="flex gap-8 mt-3 ">
              <ul className="space-y-4 text-base
md:text-lg
leading-8 font-semibold list-disc pl-4 ">
                <li>
                  <span className="font-bold">Frontend:</span> HTML5, CSS3,
                  JavaScript, React.js, Tailwind CSS, Bootstrap
                </li>
                <li>
                  <span className="font-bold">Backend:</span>{" "}
                  Node.js(Learning){" "}
                </li>
                <li>
                  <span className="font-bold">Tools:</span>Figma, Adobe
                  illustaror, Canva, AI{" "}
                </li>
                <li>
                  <span className="font-bold">Other:</span> Git, Responsive
                  Design, Problem-Solving,Team work{" "}
                </li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === "Experience" && (
          <div className="bg-white shadow-lg rounded-2xl p-8 w-full">
            <h2 className="  text-xl font-bold">🚀Experience</h2>

            <p className="font-semibold text-base
md:text-lg
leading-8 m-3">Frontend Developer Fresher with hands-on experience building responsive websites and React applications. Developed multiple personal projects using modern technologies and currently seeking an internship where I can contribute, learn, and grow as a professional developer.</p>
            {/* <p>Currently looking for internship opportunities.</p> */}
          </div>
        )}
        {activeTab === "Goal" && (
          <div className="bg-white shadow-lg rounded-2xl p-8 w-full">
            <h2 className=" text-xl font-bold">🎯Goal</h2>

            <p className="font-semibold text-base
md:text-lg
leading-8 m-3">My goal is to become a skilled Full Stack Developer by building scalable, user-friendly, and high-performance web applications. I am passionate about continuous learning, solving real-world problems, and creating products that deliver meaningful user experiences.</p>
            {/* <p>Build real world applications.</p> */}
          </div>
        )}
      </div>
    </section>
  );
};

export default About;
