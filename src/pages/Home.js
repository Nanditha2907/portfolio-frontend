import Skills from "../components/Skills";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <div className="relative min-h-[85vh] flex flex-col justify-center items-center text-center overflow-hidden px-6">

        {/* 🔥 Animated background blobs */}
        <motion.div
          className="absolute w-96 h-96 bg-blue-300 rounded-full blur-3xl opacity-20 top-10 left-10"
          animate={{ x: [0, 80, 0], y: [0, 60, 0] }}
          transition={{ repeat: Infinity, duration: 12 }}
        />

        <motion.div
          className="absolute w-96 h-96 bg-purple-300 rounded-full blur-3xl opacity-20 bottom-10 right-10"
          animate={{ x: [0, -80, 0], y: [0, -60, 0] }}
          transition={{ repeat: Infinity, duration: 12 }}
        />

        {/* 👋 NAME */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold z-10"
        >
          Hi, I'm <span className="text-blue-500">Nanditha</span> 👋
        </motion.h1>

        {/* ✨ ROLE ANIMATION */}
        <div className="mt-4 text-lg md:text-xl text-gray-700 font-medium z-10">
          <TypeAnimation
            sequence={[
              "Full Stack Developer 💻",
              1500,
              "IoT Enthusiast 🌐",
              1500,
              "Backend Developer ⚙️",
              1500,
              "Problem Solver 🚀",
              1500,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </div>

        {/* 📄 DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-gray-600 max-w-xl z-10"
        >
          I build scalable web applications and real-world systems combining
          software and hardware solutions.
        </motion.p>

        {/* 🔘 BUTTONS */}
        <div className="mt-6 flex gap-4 z-10">
          <Link
            to="/projects"
            className="bg-blue-500 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-600 transition"
          >
            View Projects
          </Link>

          <Link
            to="/contact"
            className="border px-6 py-2 rounded-lg hover:bg-gray-100 transition"
          >
            Contact Me
          </Link>
        </div>
      </div>

      {/* 🚀 STATS SECTION (VERY IMPORTANT) */}
      <div className="py-16 text-center">
        <h2 className="text-2xl font-semibold mb-8">Quick Highlights</h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white/60 backdrop-blur-lg border shadow rounded-xl"
          >
            <h3 className="text-3xl font-bold text-blue-500">5+</h3>
            <p className="text-gray-600 mt-2">Projects Built</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white/60 backdrop-blur-lg border shadow rounded-xl"
          >
            <h3 className="text-3xl font-bold text-blue-500">3+</h3>
            <p className="text-gray-600 mt-2">Technologies</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white/60 backdrop-blur-lg border shadow rounded-xl"
          >
            <h3 className="text-3xl font-bold text-blue-500">100%</h3>
            <p className="text-gray-600 mt-2">Dedication</p>
          </motion.div>

        </div>
      </div>

      {/* 💡 SKILLS */}
      <Skills />
    </>
  );
}

export default Home;