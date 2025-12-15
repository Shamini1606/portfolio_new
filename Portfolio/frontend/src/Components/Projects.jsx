import React from 'react';

const Projects = ({ projects }) => (
  <section id="projects" className="py-20 bg-gray-200">
    <div className="container mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8">My Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map(project => (
          <div key={project._id} className="bg-white p-6 rounded-lg shadow-lg">
            <img src={project.image} alt={project.title} className="w-full h-48 object-cover mb-4" />
            <h3 className="text-xl font-bold mb-2">{project.title}</h3>
            <p className="mb-4">{project.description}</p>
            <a href={project.link} className="text-blue-600 hover:underline">View Project</a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;