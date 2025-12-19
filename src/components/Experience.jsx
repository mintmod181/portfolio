import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experiences = [
    {
      title: 'Full Stack Developer',
      company: 'Ministry of Defence',
      location: 'Addis Ababa, Ethiopia',
      period: 'October 2024 – Present',
      responsibilities: [
        'Developed Inventory Management System using Angular, .NET, and SQL Server',
        'Built official office website with MERN stack',
        'Member of ERP System Committee',
      ],
    },
    {
      title: 'Frontend Developer Intern',
      company: 'Information Network Security Agency (INSA)',
      location: 'Addis Ababa, Ethiopia',
      period: 'October 2023 – January 2024',
      responsibilities: [
        'Built responsive web pages using HTML, CSS, JavaScript, and React',
        'Supported development tasks, fixed bugs, and contributed to real-world projects',
        'Gained hands-on experience in secure government web development',
      ],
    },
    {
      title: 'Volunteer Developer',
      company: 'Senior NGO',
      location: 'Remote',
      period: 'Ongoing',
      responsibilities: [
        'Built ERP system for senior NGO (MERN stack)',
        'Developed e-commerce & inventory platform and staff management apps',
      ],
    },
  ];

  return (
    <section
      id="experience"
      ref={ref}
      className="section-padding bg-gray-50 dark:bg-gray-800"
    >
      <div className="container-max">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-900 dark:text-white"
        >
          Experience
        </motion.h2>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 md:p-8 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                  <FaBriefcase className="text-primary-600 dark:text-primary-400" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {exp.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-gray-600 dark:text-gray-400 mb-3">
                    <div className="flex items-center gap-2">
                      <FaBriefcase size={14} />
                      <span className="font-medium">{exp.company}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt size={14} />
                      <span>{exp.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaCalendarAlt size={14} />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>
              </div>
              <ul className="space-y-2 ml-12">
                {exp.responsibilities.map((resp, i) => (
                  <li
                    key={i}
                    className="text-gray-700 dark:text-gray-300 flex items-start gap-2"
                  >
                    <span className="text-primary-600 dark:text-primary-400 mt-1.5">•</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

