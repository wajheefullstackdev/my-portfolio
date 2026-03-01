"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass p-8 md:p-12 rounded-3xl border border-white/5 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -z-10 group-hover:bg-primary/20 transition-colors duration-500"></div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Build it right the <span className="text-primary text-glow">first time.</span>
          </h2>
          
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              I'm a Full Stack JavaScript Developer specializing in building scalable web applications using React, Next.js, Node.js, NestJS, and TypeScript. I work with startups and growing teams who need reliable systems that are clean, fast, and built to scale properly.
            </p>
            <p>
              I care about structure, performance, and long-term stability. That means clean architecture, maintainable code, and solutions that won't break when your product grows.
            </p>
            <p>
              Clients like working with me because I communicate clearly, understand requirements quickly, and take ownership of the entire process from planning to deployment. You won't need to micromanage me. I treat your project like it's my own.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 pt-12 border-t border-white/10">
            <div>
              <div className="text-4xl font-bold text-foreground mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Job Success</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-foreground mb-2">&lt;2h</div>
              <div className="text-sm text-muted-foreground">Response Time</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-foreground mb-2">3+</div>
              <div className="text-sm text-muted-foreground">Years Exp.</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-foreground mb-2">5.0</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
