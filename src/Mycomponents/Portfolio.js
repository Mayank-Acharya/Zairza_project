import React, { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Weather App",
    summary: "React app that shows weather",
    details: "This is a full-fledged weather app using OpenWeatherMap API.",
  },
  {
    id: 2,
    title: "Todo App",
    summary: "Task manager with CRUD",
    details: "Built using React Hooks and Local Storage.",
  },
  {
    id: 3,
    title: "Movie Finder",
    summary: "Search movies using OMDb API",
    details: "Uses Axios and conditional rendering to fetch movie data.",
  },
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="p">
      
      <div className="p1">
        {projects.map((project) => (
          <div
            key={project.id}
            className="p2"
            onClick={() => setSelectedProject(project)}
          >
            <h2 className="p3">{project.title}</h2>
            <p className="p4">{project.summary}</p>
          </div>
        ))}
      </div>

      
      {selectedProject && (
        <div className="p5">
          <div className="p6">
            <h2 className="p7">
              {selectedProject.title}
            </h2>
            <p className="p8">{selectedProject.details}</p>
            <button
              className="p9"
              onClick={() => setSelectedProject(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
