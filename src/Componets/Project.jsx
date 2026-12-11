// import React, { useState } from "react"
// import Project1 from "../Assets/Project-1.png";
// import Project2 from "../Assets/Project-2.webp";
// import Project3 from "../Assets/Project-3.jpg";
// import Project4 from "../Assets/Project-4.jpg";
// import Project5 from "../Assets/Project-5.jpg";

// const Project = () => {
//  const [active,setActive]=useState(0)

//   const project = [
//     {
//       id: 1,
//       title: "E-Commerce web",
//       link: "https://store-web-ochre-mu.vercel.app/",
//       description: "A simple Store app that fetches data from an API.",
//       image: Project1,
//     },
//     {
//       id: 2,
//       title: "Movie Search Web",
//       link: "https://movie-search-app-xi-flame.vercel.app/",
//       description: "Search movies with real-time API data.",
//       image: Project2,
//     },

//     {
//       id: 3,
//       title: "Shoe Brand Page",
//       link: "#",
//       description: " work in progess",
//       image: Project3,
//     },
//     {
//       id: 4,
//       title: "Grocerry App UI",
//       link: "https://www.behance.net/gallery/235965291/Pocket-Mart-Grocery-App",
//       description: "Simple grocerry app with easy UI ",
//       image: Project4,
//     },
//     {
//       id: 5,
//       title: "Coffee Web UI",
//       link: "https://www.behance.net/gallery/243696645/Bean-Brew-Coffee-web",
//       description: "Modern coffee web UI landing page.",
//       image: Project5,
//     },
//   ];
//   return (
//     <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
//       <h1 className="text-5xl font-bold mb-12">Projects</h1>

//       <div
//         className=" flex
//   flex-col
//   lg:flex-row
//   gap-6
//   items-center
//   justify-center"
//       >
//         {project.map((project, index) => (
//           <a
//             href={project.link}
//             target="_blank"
//             rel="noopener noreferrer"
//             onMouseEnter={() => setActive(index)}
//             onMouseLeave={() => setActive(null)}
//             className={`
//               relative h-[320px] sm:h-[380px] lg:h-[420px] rounded-3xl overflow-hidden cursor-pointer
//               transition-all duration-500 ease-in-out flex-shrink-0
//               ${
//                 active === index ? "w-full lg:w-[450px]" : "w-full lg:w-[140px]"
//               }
//             `}
//           >
           
//             <div
//               className="absolute inset-0 bg-cover bg-center transition-all duration-500  bg-gradient-to-t from-black/90 via-black/40 to-transparent"
//               style={{
//                 backgroundImage: `url(${project.image})`,
              
//                 filter:
//                   active === index
//                     ? "brightness(0.65)"
//                     : "blur(4px) brightness(0.45)",
               
//               }}
//             />

//             {/* Dark Overlay */}
//             <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20"></div>

//             {/* Content */}
//             <div className="relative z-10 h-full flex flex-col justify-between p-6">
//               {/* Top Number */}
//               <span className="text-white text-xl font-bold">0{index + 1}</span>

//               {/* Bottom Content */}
//               <div className="bg-black/50 backdrop-blur-md p-4 rounded-2xl">
//                 <h2
//                   className={`
//       text-white font-bold drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)] absolute 
// transition-opacity duration-1100 ease-[cubic-bezier(0.22,1,0.36,1)]
//       ${
//         active === index
//           ? "bottom-8 left-6 text-2xl md:text-3xl lg:text-4xl rotate-0"
//           : "bottom-20 left-2 text-2xl md:text-xl lg:text-1xl -rotate-0  origin-left"
//       }
//     `}
//                 >
//                   {project.title}
//                 </h2>

//                 {active === index && (
//                   <p className="text-gray-100 text-sm leading-6 ">
//                     {project.description}
//                   </p>
//                 )}
//               </div>
//             </div>
//           </a>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Project;

import React, { useState } from "react";
import Project1 from "../Assets/Project-1.png";
import Project2 from "../Assets/Project-2.jpg";
import Project3 from "../Assets/Project-3.jpg";
import Project4 from "../Assets/Project-4.jpg";
import Project5 from "../Assets/Project-5.jpg";

const Project = () => {
  const [active, setActive] = useState(0);

  const project = [
    {
      id: 1,
      title: "Pahadi-Rovers",
      link: "https://pahadi-rovers.vercel.app/home/",
      description: "Himachal Pradesh pahadi rovers cafe.",
      image: Project1,
    },
    {
      id: 2,
      title: "Job-Tracker",
      link: "https://job-tracker-three-plum.vercel.app/",
      description: "Job tracker system",
      image: Project2,
    },
    {
      id: 3,
      title: "Movie-search-app",
      link: "https://movie-search-app-xi-flame.vercel.app/",
      description: "Search movies with real-time API data.",
      image: Project3,
    },
    {
      id: 4,
      title: "Pocket-Mart",
      link: "https://www.behance.net/gallery/235965291/Pocket-Mart-Grocery-App",
      description: "Simple grocery app with easy UI.",
      image: Project4,
    },
    {
      id: 5,
      title: "Bean-Brew ",
      link: "https://www.behance.net/gallery/243696645/Bean-Brew-Coffee-web",
      description: "Modern coffee web UI landing page.",
      image: Project5,
    },
  ];

  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-20"
    >
      {/* Heading */}
      <h1 className="text-4xl sm:text-5xl font-bold mb-10 sm:mb-12">
        Projects
      </h1>

      {/* Project Cards */}
      <div className="flex flex-col lg:flex-row gap-5 lg:gap-6 items-center justify-center">
        {project.map((project, index) => (
          <a
            key={project.id}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setActive(index)}
            onMouseLeave={() => setActive(null)}
            className={`
              relative
              h-[320px]
              sm:h-[380px]
              lg:h-[420px]

              w-full
              sm:w-[90%]
              lg:w-[140px]

              rounded-3xl
              overflow-hidden
              cursor-pointer
              flex-shrink-0

              transition-all
              duration-500
              ease-in-out

              ${
                active === index
                  ? "lg:w-[450px]"
                  : "lg:w-[140px]"
              }
            `}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-all duration-500"
              style={{
                backgroundImage: `url(${project.image})`,
                filter:
                  active === index
                    ? "brightness(0.65)"
                    : "blur(4px) brightness(0.45)",
              }}
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-6">

              {/* Number */}
              <span className="text-white text-lg sm:text-xl font-bold">
                0{index + 1}
              </span>

              {/* Bottom Content */}
              <div className="bg-black/50 backdrop-blur-md p-4 rounded-2xl">

                <h2
                  className={`
                    text-white
                    font-bold
                    drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)]

                    transition-all
                    duration-500
                    ease-out

                    ${
                      active === index
                        ? "text-2xl sm:text-3xl lg:text-4xl mb-2"
                        : "text-xl lg:text-xl"
                    }
                  `}
                >
                  {project.title}
                </h2>

                {/* Description */}
                {active === index && (
                  <p className="text-gray-100 text-sm sm:text-base leading-6">
                    {project.description}
                  </p>
                )}

              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Project;