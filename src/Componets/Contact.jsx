const Contact = () => {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 py-24">
   
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold">
          Let's Work Together 🚀
        </h1>

        <p className="text-gray-500 mt-4">
          Open to Frontend Internships and exciting projects.
        </p>
      </div>

    
      <div className="grid md:grid-cols-2 gap-16 mt-16">
      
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
            className="w-full border border-gray-300 p-4 rounded-xl mb-5 outline-none focus:border-[#254F22] focus:ring-2 
             [#254F22]/20 transition"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-gray-300 p-4 rounded-xl mb-5 outline-none focus:border-[#254F22] focus:ring-2  [#254F22]/20 transition"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
            className="w-full border border-gray-300 p-4 rounded-xl mb-5 outline-none focus:border-[#254F22] focus:ring-2 [#254F22]/20 transition"
          />

          <button className="w-full border border-gray-300 p-4 rounded-xl mb-5 outline-none focus:border-[#254F22] focus:ring-2 F22]/20 transition">
            Send Message
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
