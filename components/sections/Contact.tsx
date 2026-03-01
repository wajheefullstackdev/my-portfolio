"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="pt-32 pb-16 relative z-10 w-full overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass p-12 md:p-20 mb-12 rounded-[3rem] border border-white/5 relative overflow-hidden"
        >
          {/* Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -z-10"></div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Ready to build <span className="text-primary text-glow">something great?</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Whether you need someone to build from scratch, improve what you already have, or join your existing team, I'm ready to contribute immediately.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="https://www.upwork.com/freelancers/wajheefullstackdev"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-blue-600 transition-all primary-glow hover:scale-105 active:scale-95 text-lg w-full sm:w-auto justify-center"
            >
              Hire me on Upwork
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="mailto:wajheewajhee@gmail.com"
              className="flex items-center gap-2 px-8 py-4 bg-transparent border border-white/20 text-foreground font-semibold rounded-full hover:bg-white/5 transition-all text-lg w-full sm:w-auto justify-center"
            >
              <Mail className="w-5 h-5" />
              Get in touch
            </a>
          </div>
        </motion.div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-muted-foreground text-sm">
          <p>© 2026 Wajhee Ul Hassan. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="https://github.com/wajheefullstackdev" className="hover:text-primary transition-colors">GitHub</a>
            <a href="https://www.upwork.com/freelancers/wajheefullstackdev" className="hover:text-primary transition-colors">Upwork</a>
          </div>
        </div>
      </div>
    </section>
  );
}
