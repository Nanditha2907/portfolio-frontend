/*function About() {
  return (
    <div className="py-20 text-center px-6">
      <h1 className="text-3xl font-bold mb-6">About Me</h1>

      <p className="max-w-3xl mx-auto text-gray-600">
        I am a Full Stack Developer interested in building scalable applications.
        I have worked on IoT and backend systems.
      </p>

      <a
        href="/resume.pdf"
        className="inline-block mt-6 bg-blue-500 text-white px-6 py-3 rounded"
        download
      >
        Download Resume
      </a>
    </div>
  );
}

export default About;*/
import { motion } from "framer-motion";

function About() {
  return (
    <div className="py-20 px-6 text-center">

      {/* TITLE */}
      <h1 className="text-3xl font-bold mb-6">About Me</h1>

      {/* INTRO */}
      <p className="max-w-3xl mx-auto text-gray-600 leading-relaxed">
        I'm a passionate Full Stack Developer focused on building scalable web
        applications and real-world solutions. I enjoy combining software and
        hardware concepts, especially through IoT-based projects.
      </p>

      {/* HIGHLIGHT CARDS */}
      <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-5xl mx-auto">

        {/* CARD 1 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="p-6 bg-white/60 backdrop-blur-lg border shadow rounded-xl"
        >
          <h2 className="font-semibold text-lg">💻 Development</h2>
          <p className="text-gray-600 mt-2 text-sm">
            Building full-stack apps using React, Node.js and MongoDB.
          </p>
        </motion.div>

        {/* CARD 2 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="p-6 bg-white/60 backdrop-blur-lg border shadow rounded-xl"
        >
          <h2 className="font-semibold text-lg">🌐 IoT Projects</h2>
          <p className="text-gray-600 mt-2 text-sm">
            Worked on real-world hardware + software integration systems.
          </p>
        </motion.div>

        {/* CARD 3 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="p-6 bg-white/60 backdrop-blur-lg border shadow rounded-xl"
        >
          <h2 className="font-semibold text-lg">🚀 Career Goal</h2>
          <p className="text-gray-600 mt-2 text-sm">
            Aiming to work in top tech companies and build impactful products.
          </p>
        </motion.div>

      </div>

      {/* RESUME BUTTON */}
      <div className="mt-12">
        <a
          href="/resume.pdf"
          download
          className="bg-blue-500 text-white px-8 py-3 rounded-lg shadow hover:bg-blue-600 transition"
        >
          Download Resume
        </a>
      </div>

    </div>
  );
}

export default About;