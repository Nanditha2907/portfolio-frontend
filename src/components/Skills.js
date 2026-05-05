import { FaReact, FaNodeJs, FaPython, FaHtml5 } from "react-icons/fa";
import { SiMongodb, SiJavascript } from "react-icons/si";

function Skills() {
  const skills = [
    { name: "React", icon: <FaReact /> },
    { name: "Node.js", icon: <FaNodeJs /> },
    { name: "MongoDB", icon: <SiMongodb /> },
    { name: "JavaScript", icon: <SiJavascript /> },
    { name: "Python", icon: <FaPython /> },
    { name: "HTML/CSS", icon: <FaHtml5 /> },
  ];

  return (
    <div className="py-20 text-center">
      <h1 className="text-3xl font-bold mb-10">Skills</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {skills.map((skill, i) => (
          <div
            key={i}
            className="p-6 bg-white/60 backdrop-blur-lg border border-white/30 shadow rounded hover:shadow-xl hover:-translate-y-1 transition"
          >
            <div className="text-3xl text-blue-500">{skill.icon}</div>
            <p className="mt-2">{skill.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;