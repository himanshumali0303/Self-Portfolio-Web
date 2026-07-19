import Image from "../Assets/Himanshu.png";
// import Image1 from "../Assets/Himanshu 1.png";

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center px-5 sm:px-8 lg:px-20 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-14 lg:gap-16">
        {/* Left Side */}
        <div>
          {/* Small Badge */}
          {/* <div className="inline-block border border-gray-300 rounded-md px-4 py-2 mb-6">
            👋 Hello There!
          </div> */}

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111827] leading-tight">
            I'm{" "}
            <span className="text-[#F5B400] underline decoration-[#F5B400]">
              Himanshu Mali
            </span>
            <br />
            Frontend Developer
            <br />
          </h1>

          {/* Description */}
          <p className="text-gray-500 text-lg mt-8 max-w-xl leading-8">
            Learning, building and improving every day through real-world projects.
            I build responsive and user-friendly web applications using React,
            JavaScript and Tailwind CSS while continuously improving my backend
            skills with Node.js.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 mt-10">
            <a
              href="#projects"
              className="bg-[#254F22] text-white px-8 py-4 rounded-full hover:scale-105 transition inline-block"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border-2 border-black px-8 py-4 rounded-full hover:bg-[#F5B400] hover:text-black transition inline-block"
            >
              Hire Me
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="relative flex justify-center">
          {/* Yellow Circle */}
          <div className="absolute w-[260px]
h-[260px]
sm:w-[320px]
sm:h-[320px]
lg:w-[400px]
lg:h-[400px] bg-[#F5B400] rounded-full bottom-14"></div>
          {/* Image */}

          <div>
            <img
              src={Image}
              alt="Himanshu Mali"
              className="relative
z-10
w-[260px]
sm:w-[330px]
lg:w-[420px]
grayscale
hover:grayscale-0
transition-all
duration-700
hover:scale-105 "
            />
          </div>

          {/* Floating Tag */}
          <div className="absolute bottom-16 left-0 bg-[#254F22] text-white px-5 py-3 rounded-full z-20">
            Frontend Developer
          </div>
          <div className="absolute top-20 right-0  bg-[#F5B400] border-white  border-2   px-5 py-3 rounded-full z-20">
            React Developer
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
