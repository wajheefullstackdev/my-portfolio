"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    title: "MERN Stack Developer",
    company: "Tech Ciao",
    period: "Dec 2025 - Present",
    description: "Built scalable backend APIs using Node.js, NestJS, SQL & NoSQL. Integrated features with Next.js frontends and mentored team members remotely.",
  },
  {
    title: "Full-Stack MERN Developer",
    company: "Upwork Client",
    description: "Delivered a complete SaaS platform MVP focusing on identity management, workflow automation, RBAC, and Stripe integration.",
  },
  {
    title: "Javascript Developer",
    company: "Blue Raven Inc.",
    period: "Jul 2024 - Dec 2024",
    description: "Developed full-stack web applications using React.js, Node.js, Express.js, and MongoDB. Improved app performance and handled client-facing features.",
  }
];

export default function Experience() {
  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Work <span className="text-primary text-glow">History</span></h2>
          <p className="text-muted-foreground text-lg">Real-world experience building solid products.</p>
        </motion.div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-black shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 glass">
                <div className="w-2 h-2 rounded-full bg-primary primary-glow"></div>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-2">
                  <h3 className="font-bold text-foreground text-lg">{exp.title}</h3>
                  {exp.period && <span className="text-sm text-primary">{exp.period}</span>}
                </div>
                <div className="text-sm font-medium text-muted-foreground mb-4">{exp.company}</div>
                <p className="text-muted-foreground text-sm leading-relaxed">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
