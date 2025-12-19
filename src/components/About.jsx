import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skills = [
    'React',
    'Next.js',
    'Angular',
    '.NET',
    'Node.js',
    'Django',
    'MongoDB',
    'PostgreSQL',
    'Docker',
    'Git',
  ];

  return (
    <section id="about" ref={ref} className="section-padding bg-white dark:bg-gray-900">
      <div className="container-max">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-900 dark:text-white"
        >
          About Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
            Dedicated Full Stack Developer with 1.5 years of experience at the Ministry of Defence,
            building secure enterprise systems like inventory tools and websites. Passionate about
            learning new technologies and excited by Artificial Intelligence — I believe this is
            AI's era and it's a true honor to contribute to Ethiopia's growth through innovative
            solutions at the Ethiopian Artificial Intelligence Institute. In my free time, I
            volunteer as a developer for a senior NGO, creating tools that support community
            impact. With a BSc in Computer Science from Ethiopian Defence University and hands-on
            skills in modern web stacks, I'm ready to deliver reliable, impactful applications.
          </p>

          {/* Skills Tags */}
          <div className="flex flex-wrap gap-3 justify-center">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
                className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full font-medium text-sm md:text-base"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

