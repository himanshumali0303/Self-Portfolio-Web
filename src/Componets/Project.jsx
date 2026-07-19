import React, { useState } from "react";
import Image from "../Assets/Himanshu.png";
import Project1 from "../Assets/Project-1.png";
import Project2 from "../Assets/Project-2.webp";
import Project3 from "../Assets/Project-3.jpg";
import Project4 from "../Assets/Project-4.jpg";
import Project5 from "../Assets/Project-5.jpg";

const Project = () => {
 const [active,setActive]=useState(0)

  const project = [
    {
      id: 1,
      title: "E-Commerce-web-UI",
      link: "https://www.linkedin.com/in/piyush0719/",
      description: "A simple weather app that fetches data from an API.",
      image: Project1,
    },
    {
      id: 2,
      title: "Movie-Search-Web-UI",
      link: "http://localhost:3001/",
      description: "Search movies with real-time API data.",
      image: Project2,
    },

    {
      id: 3,
      title: "Shoe-Brand-UI",
      link: "#",
      description: "A simple weather app that fetches data from an API.",
      image: Project3,
    },
    {
      id: 4,
      title: "Grocerry-App-UI",
      link: "https://www.behance.net/gallery/235965291/Pocket-Mart-Grocery-App",
      description: "Search movies with real-time API data.",
      image: Project4,
    },
    {
      id: 5,
      title: "Coffee-Web-UI",
      link: "https://www.behance.net/gallery/243696645/Bean-Brew-Coffee-web",
      description: "Search movies with real-time API data.",
      image: Project5,
    },
  ];
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold mb-12">Projects</h1>

      <div
        className=" flex
  flex-col
  lg:flex-row
  gap-6
  items-center
  justify-center"
      >
        {project.map((project, index) => (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setActive(index)}
            onMouseLeave={() => setActive(null)}
            className={`
              relative h-[320px] sm:h-[380px] lg:h-[420px] rounded-3xl overflow-hidden cursor-pointer
              transition-all duration-500 ease-in-out flex-shrink-0
              ${
                active === index ? "w-full lg:w-[450px]" : "w-full lg:w-[140px]"
              }
            `}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-all duration-500  bg-gradient-to-t from-black/90 via-black/40 to-transparent"
              style={{
                backgroundImage: `url(${project.image})`,
              
                filter:
                  active === index
                    ? "brightness(0.65)"
                    : "blur(4px) brightness(0.45)",
                // transform: active === index ? "scale(1)" : "scale(1.1)",
              }}
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20"></div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-between p-6">
              {/* Top Number */}
              <span className="text-white text-xl font-bold">0{index + 1}</span>

              {/* Bottom Content */}
              <div className="bg-black/50 backdrop-blur-md p-4 rounded-2xl">
                <h2
                  className={`
      text-white font-bold drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)] absolute 
transition-opacity duration-1100 ease-[cubic-bezier(0.22,1,0.36,1)]
      ${
        active === index
          ? "bottom-8 left-6 text-2xl md:text-3xl lg:text-4xl rotate-0"
          : "bottom-20 left-5 text-2xl md:text-3xl lg:text-4xl -rotate-90 origin-left"
      }
    `}
                >
                  {project.title}
                </h2>

                {active === index && (
                  <p className="text-gray-100 text-sm leading-6">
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
