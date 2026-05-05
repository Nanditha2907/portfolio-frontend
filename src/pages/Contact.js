/*function Contact() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-3xl font-bold mb-6">Contact</h1>

      <p>Email: nanditha2907@gmail.com</p>

      <div className="mt-4 space-x-4">
        <a href="https://www.linkedin.com/in/nanditha-s-80770832b/">LinkedIn</a>
        <a href="https://github.com/Nanditha2907">GitHub</a>
      </div>
    </div>
  );
}

export default Contact;*/
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

function Contact() {
  return (
    <div className="py-20 px-6 text-center">

      {/* TITLE */}
      <h1 className="text-3xl font-bold mb-6">Contact Me</h1>

      <p className="text-gray-600 mb-10">
        Feel free to reach out for opportunities, collaborations, or just a chat 👋
      </p>

      {/* CONTACT CARDS */}
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">

        {/* EMAIL */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="p-6 bg-white/60 backdrop-blur-lg border shadow rounded-xl"
        >
          <FaEnvelope className="text-3xl text-blue-500 mx-auto" />
          <h2 className="mt-3 font-semibold">Email</h2>
          <p className="text-gray-600 text-sm mt-1">
            nanditha2907@gmail.com
          </p>
        </motion.div>

        {/* LINKEDIN */}
        <motion.a
          href="https://www.linkedin.com/in/nanditha-s-80770832b/"
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.05 }}
          className="p-6 bg-white/60 backdrop-blur-lg border shadow rounded-xl block"
        >
          <FaLinkedin className="text-3xl text-blue-600 mx-auto" />
          <h2 className="mt-3 font-semibold">LinkedIn</h2>
          <p className="text-gray-600 text-sm mt-1">
            Connect professionally
          </p>
        </motion.a>

        {/* GITHUB */}
        <motion.a
          href="https://github.com/Nanditha2907"
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.05 }}
          className="p-6 bg-white/60 backdrop-blur-lg border shadow rounded-xl block"
        >
          <FaGithub className="text-3xl text-gray-800 mx-auto" />
          <h2 className="mt-3 font-semibold">GitHub</h2>
          <p className="text-gray-600 text-sm mt-1">
            View my projects
          </p>
        </motion.a>

      </div>

      {/* OPTIONAL CONTACT FORM UI */}
      <div className="mt-16 max-w-xl mx-auto bg-white/60 backdrop-blur-lg border shadow p-6 rounded-xl">
        <h2 className="text-xl font-semibold mb-4">Send a Message</h2>

        <input
          type="text"
          placeholder="Your Name"
          className="w-full mb-3 p-2 border rounded"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full mb-3 p-2 border rounded"
        />

        <textarea
          placeholder="Your Message"
          className="w-full mb-3 p-2 border rounded"
        />

        <button className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition">
          Send Message
        </button>
      </div>

    </div>
  );
}

export default Contact;