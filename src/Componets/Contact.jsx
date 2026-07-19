// import React from "react";
// // import styled from 'styled-components';
// // import styled from 'StyledWrapper';

// const Contact = () => {
//   return (
//   //  <StyledWrapper>
//       <form className="form">
//         <p className="title">Register </p>
//         <p className="message">Signup now and get full access to our app. </p>
//         <div className="flex">
//           <label>
//             <input className="input" type="text" placeholder required />
//             <span>Firstname</span>
//           </label>
//           <label>
//             <input className="input" type="text" placeholder required />
//             <span>Lastname</span>
//           </label>
//         </div>
//         <label>
//           <input className="input" type="email" placeholder required />
//           <span>Email</span>
//         </label>
//         <label>
//           <input className="input" type="password" placeholder required />
//           <span>Password</span>
//         </label>
//         <label>
//           <input className="input" type="password" placeholder required />
//           <span>Confirm password</span>
//         </label>
//         <button className="submit">Submit</button>
//         <p className="signin">Already have an acount ? <a href="#">Signin</a> </p>
//       </form>
//     // </StyledWrapper>
//   );
// };

// export default Contact;

// import React, { useState } from "react";

// const Contact = () => {
//   // const [islogin, setIsLogin] = useState(true);
//   return (
//     <div>
{
  /* <div className="container"> */
}
{
  /* <div className="form-container">
          <div className="form-toggle ">
            <button
              className={islogin ? "active" : ""}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>

            <button
              className={!islogin ? "active" : ""}
              onClick={() => setIsLogin(false)}
            >
              SignUp
            </button>
          </div>

          {islogin ? (
            <>
              <div className="form">
                <h2>Login Form</h2>
                <input type="email" placeholder="Email" />
                <input type="paasword" placeholder="Password" />
                <a href="#">Forgot Password</a>
                <button>Login</button>
                <p>
                  Not a member?{" "}
                  <a href="#" onClick={() => setIsLogin(false)}>
                    SignUp
                  </a>
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="form">
                <h2>Signup Form</h2>
                <input type="email" placeholder="Email" />
                <input type="paasword" placeholder="Password" />
                <input type="Confirm paasword" placeholder="Confirm Password" />
                <button>Sign Up</button>
              </div>
            </>
          )}
        </div>
      </div> */
}

const Contact = () => {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 py-24">
      {/* Heading */}
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold">
          Let's Work Together 🚀
        </h1>

        <p className="text-gray-500 mt-4">
          Open to Frontend Internships and exciting projects.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid md:grid-cols-2 gap-16 mt-16">
        {/* Left Side */}
        <div>
          <h2 className="text-3xl font-bold text-[#254F22]">Get In Touch</h2>

          <p className="text-gray-600 mt-6 leading-8">
            I am currently looking for Frontend Developer internship
            opportunities and real-world projects.
          </p>

          <div className="mt-10 space-y-6">
            <div>
              <h3 className="font-semibold"> Contact</h3>
              <p className="text-gray-500">+91 9327121572</p>
            </div>

            <div>
              <h3 className="font-semibold">Email</h3>
              <p className="text-gray-500">
                <a href="himanshumali0303@gmail.com">
                  {" "}
                  himanshumali0303@gmail.com
                </a>
              </p>
            </div>

            <div>
              <h3 className="font-semibold">Location</h3>
              <p className="text-gray-500">Ahmedabad, Gujarat</p>
            </div>

            <div>
              <h3 className="font-semibold">Github</h3>
              <p className="text-gray-500">
                <a
                  href="mailto:himanshumali0303@gmail.com"
                  className="hover:text-[#254F22] transition"
                >
                  himanshumali0303@gmail.com
                </a>
              </p>
            </div>

            <div>
              <h3 className="font-semibold">LinkedIn</h3>
              <p className="text-gray-500">
                <a href="https://www.linkedin.com/in/himanshu-mali-web/">
                  https://www.linkedin.com/in/himanshu-mali-web/
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="bg-white shadow-lg rounded-3xl p-8 border">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full
border
border-gray-300
p-4
rounded-xl
mb-5
outline-none
focus:border-[#254F22]
focus:ring-2
focus:ring-[#254F22]/20
transition"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full
border
border-gray-300
p-4
rounded-xl
mb-5
outline-none
focus:border-[#254F22]
focus:ring-2
focus:ring-[#254F22]/20
transition"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
            className="w-full
border
border-gray-300
p-4
rounded-xl
mb-5
outline-none
focus:border-[#254F22]
focus:ring-2
focus:ring-[#254F22]/20
transition"
          />

          <button className="w-full
border
border-gray-300
p-4
rounded-xl
mb-5
outline-none
focus:border-[#254F22]
focus:ring-2
focus:ring-[#254F22]/20
transition">
            Send Message
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
