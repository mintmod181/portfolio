import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      title: 'University Management System',
      description:
        'Final Year Project: Comprehensive system for managing staff, tasks, and timetables in a university setting.',
      tech: ['React', 'Node.js', 'MongoDB', 'Express'],
      github: '#',
      demo: '#',
      image: '/project-university.jpg',
    },
    {
      title: 'NGO ERP System',
      description:
        'Enterprise Resource Planning system built for a senior NGO to manage operations, resources, and staff.',
      tech: ['MERN Stack', 'MongoDB', 'Express', 'React', 'Node.js'],
      github: '#',
      demo: '#',
      image: '/project-ngo.jpg',
    },
    {
      title: 'E-Commerce Platform with Inventory Control',
      description:
        'Full-featured e-commerce platform with integrated inventory management and staff management capabilities.',
      tech: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
      github: '#',
      demo: '#',
      image: '/project-ecommerce.jpg',
    },
    {
      title: 'Ministry Inventory System',
      description:
        'Secure inventory management system developed for the Ministry of Defence using Angular and .NET.',
      tech: ['Angular', '.NET', 'SQL Server'],
      github: '#',
      demo: '#',
      image: '/project-inventory.jpg',
    },
  ];

  return (
    <section id="projects" ref={ref} className="section-padding bg-white dark:bg-gray-900">
      <div className="container-max">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-900 dark:text-white"
        >
          Projects
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-50 dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow group"
            >
              <div className="h-48 bg-gradient-to-br from-primary-400 to-accent-400 relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/600x300/2563eb/ffffff?text=${encodeURIComponent(project.title)}`;
                  }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <FaGithub />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <FaExternalLinkAlt />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

