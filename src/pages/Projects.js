import { useEffect, useState } from "react";

function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch(process.env.REACT_APP_API_URL + "/api/projects")
      .then(res => res.json())
      .then(data => {
        if (data.length === 0) {
          // 🔥 fallback (your projects)
          setProjects([
            {
              title: "Smart Alcohol Detection System",
              desc: "IoT system to detect alcohol in drivers and prevent accidents.",
              tech: "IoT, Embedded Systems"
            },
            {
              title: "Attendance System Backend",
              desc: "Backend API for managing attendance with authentication and database.",
              tech: "Node.js, Express, MongoDB"
            }
          ]);
        } else {
          setProjects(data);
        }
      })
      .catch(() => {
        // 🔥 if backend fails
        setProjects([
          {
            title: "Smart Alcohol Detection System",
            desc: "IoT system to detect alcohol in drivers and prevent accidents.",
            tech: "IoT, Embedded Systems"
          },
          {
            title: "Attendance System Backend",
            desc: "Backend API for managing attendance with authentication and database.",
            tech: "Node.js, Express, MongoDB"
          }
        ]);
      });
  }, []);

  return (
    <div className="py-20 px-6 text-center">
      <h1 className="text-3xl font-bold mb-10">Projects</h1>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {projects.map((p, i) => (
          <div
            key={i}
            className="p-6 bg-white/60 backdrop-blur-lg border border-white/30 shadow-lg rounded-xl hover:shadow-2xl hover:-translate-y-2 transition duration-300"
          >
            <h2 className="text-xl font-bold text-gray-800">{p.title}</h2>

            <p className="text-gray-600 mt-3">{p.desc}</p>

            <p className="mt-4 text-blue-500 text-sm font-medium">
              {p.tech}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;