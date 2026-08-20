// const Contact = () => {
//   return (
//     <section id="contact" className="max-w-7xl mx-auto px-6 py-24">
   
//       <div className="text-center">
//         <h1 className="text-4xl md:text-5xl font-bold">
//           Let's Work Together 🚀
//         </h1>

//         <p className="text-gray-500 mt-4">
//           Open to Frontend Internships and exciting projects.
//         </p>
//       </div>

    
//       <div className="grid md:grid-cols-2 gap-16 mt-16">
      
//         <div>
//           <h2 className="text-3xl font-bold text-[#254F22]">Get In Touch</h2>

//           <p className="text-gray-600 mt-6 leading-8">
//             I am currently looking for Frontend Developer internship
//             opportunities and real-world projects.
//           </p>

//           <div className="mt-10 space-y-6">
//             <div>
//               <h3 className="font-semibold"> Contact</h3>
//               <p className="text-gray-500">+91 9327121572</p>
//             </div>

//             <div>
//               <h3 className="font-semibold">Email</h3>
//               <p className="text-gray-500">
//                 <a href="himanshumali0303@gmail.com">
//                   {" "}
//                   himanshumali0303@gmail.com
//                 </a>
//               </p>
//             </div>

//             <div>
//               <h3 className="font-semibold">Location</h3>
//               <p className="text-gray-500">Ahmedabad, Gujarat</p>
//             </div>

//             <div>
//               <h3 className="font-semibold">Github</h3>
//               <p className="text-gray-500">
//                 <a
//                   href="mailto:himanshumali0303@gmail.com"
//                   className="hover:text-[#254F22] transition"
//                 >
//                   himanshumali0303@gmail.com
//                 </a>
//               </p>
//             </div>

//             <div>
//               <h3 className="font-semibold">LinkedIn</h3>
//               <p className="text-gray-500">
//                 <a href="https://www.linkedin.com/in/himanshu-mali-web/">
//                   https://www.linkedin.com/in/himanshu-mali-web/
//                 </a>
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Right Side */}
//         <div className="bg-white shadow-lg rounded-3xl p-8 border">
//           <input
//             type="text"
//             placeholder="Your Name"
//             className="w-full border border-gray-300 p-4 rounded-xl mb-5 outline-none focus:border-[#254F22] focus:ring-2 
//              [#254F22]/20 transition"
//           />

//           <input
//             type="email"
//             placeholder="Your Email"
//             className="w-full border border-gray-300 p-4 rounded-xl mb-5 outline-none focus:border-[#254F22] focus:ring-2  [#254F22]/20 transition"
//           />

//           <textarea
//             rows="6"
//             placeholder="Your Message"
//             className="w-full border border-gray-300 p-4 rounded-xl mb-5 outline-none focus:border-[#254F22] focus:ring-2 [#254F22]/20 transition"
//           />

//           <button className="w-full border border-gray-300 p-4 rounded-xl mb-5 outline-none focus:border-[#254F22] focus:ring-2 F22]/20 transition">
//             Send Message
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;

const Contact = () => {
  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24"
    >
      {/* Heading */}
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
          Let's Work Together 🚀
        </h1>

        <p className="text-gray-500 mt-4 text-sm sm:text-base">
          Open to Frontend Internships and exciting projects.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mt-12 lg:mt-16">

        {/* Left Side */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#254F22]">
            Get In Touch
          </h2>

          <p className="text-gray-600 mt-5 sm:mt-6 leading-7 sm:leading-8 max-w-xl">
            I am currently looking for Frontend Developer internship
            opportunities and real-world projects.
          </p>

          {/* Contact Information */}
          <div className="mt-8 sm:mt-10 space-y-5 sm:space-y-6">

            {/* Phone */}
            <div>
              <h3 className="font-semibold">
                Contact
              </h3>

              <a
                href="tel:+919327121572"
                className="text-gray-500 hover:text-[#254F22] transition break-words"
              >
                +91 9327121572
              </a>
            </div>

            {/* Email */}
            <div>
              <h3 className="font-semibold">
                Email
              </h3>

              <a
                href="mailto:himanshumali0303@gmail.com"
                className="text-gray-500 hover:text-[#254F22] transition break-all"
              >
                himanshumali0303@gmail.com
              </a>
            </div>

            {/* Location */}
            <div>
              <h3 className="font-semibold">
                Location
              </h3>

              <p className="text-gray-500">
                Ahmedabad, Gujarat
              </p>
            </div>

            {/* GitHub */}
            <div>
              <h3 className="font-semibold">
                GitHub
              </h3>

              <a
                href="https://github.com/himanshumali0303"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-[#254F22] transition break-all"
              >
                github.com/himanshumali0303
              </a>
            </div>

            {/* LinkedIn */}
            <div>
              <h3 className="font-semibold">
                LinkedIn
              </h3>

              <a
                href="https://www.linkedin.com/in/himanshu-mali-web/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-[#254F22] transition break-all"
              >
                linkedin.com/in/himanshu-mali-web
              </a>
            </div>

          </div>
        </div>

        {/* Right Side Form */}
        <div className="bg-white shadow-lg rounded-3xl p-5 sm:p-8 border">

          <input
            type="text"
            placeholder="Your Name"
            className="
              w-full
              border border-gray-300
              p-3 sm:p-4
              rounded-xl
              mb-5
              outline-none
              focus:border-[#254F22]
              focus:ring-2
              focus:ring-[#254F22]/20
              transition
            "
          />

          <input
            type="email"
            placeholder="Your Email"
            className="
              w-full
              border border-gray-300
              p-3 sm:p-4
              rounded-xl
              mb-5
              outline-none
              focus:border-[#254F22]
              focus:ring-2
              focus:ring-[#254F22]/20
              transition
            "
          />

          <textarea
            rows="6"
            placeholder="Your Message"
            className="
              w-full
              border border-gray-300
              p-3 sm:p-4
              rounded-xl
              mb-5
              outline-none
              resize-none
              focus:border-[#254F22]
              focus:ring-2
              focus:ring-[#254F22]/20
              transition
            "
          />

          <button
            type="button"
            className="
              w-full
              bg-[#254F22]
              text-white
              px-8
              py-3 sm:py-4
              rounded-full
              hover:bg-[#1d3d1a]
              hover:scale-[1.02]
              transition
            "
          >
            Send Message
          </button>

        </div>
      </div>
    </section>
  );
};

export default Contact;