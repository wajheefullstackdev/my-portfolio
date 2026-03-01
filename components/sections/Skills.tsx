"use client";

import { motion } from "framer-motion";
import { 
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiReact,
  SiNextdotjs,
  SiPostgresql,
  SiSupabase,
  SiMongodb,
  SiMysql,
  SiFirebase,
  SiStripe
} from "@icons-pack/react-simple-icons";

// The full descriptive skills to show as text
const skillCategories = [
  {
    category: "Languages",
    items: "JavaScript (ES6+), TypeScript, HTML5, CSS3"
  },
  {
    category: "Databases",
    items: "PostgreSQL (Supabase), MongoDB, MySQL, Firebase Firestore"
  },
  {
    category: "Backend & APIs",
    items: "Node.js, NestJS, Express.js, REST APIs, Scalable Backend Architecture"
  },
  {
    category: "Frontend",
    items: "React.js, Next.js (App Router, Server Components), Tailwind CSS, Responsive & Modern UI"
  },
  {
    category: "Cloud & Services",
    items: "Firebase, Stripe, Twilio, Vercel, Railway, Render"
  },
  {
    category: "Dev Tools & Others",
    items: "Git & GitHub, Docker, Postman, Swagger (API Documentation), Agile Collaboration, Code Reviews"
  }
];

// Duplicate the array to create a seamless infinite scroll loop
const skills = [
  { name: "JavaScript", icon: SiJavascript, color: "text-[#F7DF1E]" },
  { name: "TypeScript", icon: SiTypescript, color: "text-[#3178C6]" },
  { name: "Node.js", icon: SiNodedotjs, color: "text-[#339933]" },
  { name: "Express.js", icon: SiExpress, color: "text-white" },
  { name: "NestJS", icon: SiNestjs, color: "text-[#E0234E]" },
  { name: "React", icon: SiReact, color: "text-[#61DAFB]" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "text-[#4169E1]" },
  { name: "Supabase", icon: SiSupabase, color: "text-[#3ECF8E]" },
  { name: "MongoDB", icon: SiMongodb, color: "text-[#47A248]" },
  { name: "MySQL", icon: SiMysql, color: "text-[#4479A1]" },
  { name: "Firebase", icon: SiFirebase, color: "text-[#FFCA28]" },
  { name: "Stripe", icon: SiStripe, color: "text-[#008CDD]" },
];

export default function Skills() {
  // We duplicate the array to ensure the scroll is perfectly seamless
  const duplicatedSkills = [...skills, ...skills, ...skills];

  return (
    <section id="skills" className="py-24 relative z-10 w-full overflow-hidden flex flex-col items-center">
      <div className="max-w-5xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical <span className="text-primary text-glow">Skills</span></h2>
          <p className="text-muted-foreground text-lg mb-12">Everything needed to build and scale your application.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 text-left w-full">
            {skillCategories.map((category, index) => (
              <div key={index} className="glass p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors">
                <h3 className="text-primary font-bold mb-2 text-lg">{category.category}</h3>
                <p className="text-muted-foreground leading-relaxed">{category.items}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="w-full relative flex overflow-hidden group mask-image-fade mt-8">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10"></div>
        
        <motion.div
          className="flex gap-10 py-8 whitespace-nowrap items-center"
          animate={{
            x: ["0%", "-50%"]
          }}
          transition={{
            duration: 80,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {duplicatedSkills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div 
                key={index}
                className="flex items-center justify-center w-24 h-24 glass rounded-full border border-white/5 shadow-lg shrink-0"
                title={skill.name}
              >
                <Icon className={`w-10 h-10 transition-transform hover:scale-110 duration-300 ${skill.color}`} />
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
