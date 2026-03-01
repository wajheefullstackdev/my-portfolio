"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import dynamic from 'next/dynamic';

const TypeAnimation = dynamic(
  () => import('react-type-animation').then((mod) => mod.TypeAnimation),
  { ssr: false }
);

export default function Hero() {
  return (
    <section className="relative z-10 flex min-h-screen items-center justify-center px-6 pt-12">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center justify-items-center lg:justify-items-start">
        
        {/* Text Content */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/30 glass"
          >
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-4xl md:text-6xl lg:text-5xl xl:text-6xl font-bold tracking-tight mb-6 min-h-[120px] md:min-h-[144px]"
          >
            Full Stack <br className="hidden lg:block" />
            <span className="text-primary text-glow inline-block mt-2">
              <TypeAnimation
                sequence={[
                  'TypeScript',
                  2000,
                  'JavaScript',
                  2000,
                  'React & Next.js',
                  2000,
                  'Node & NestJS',
                  2000,
                  'MERN',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </span> Engineer
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed"
          >
            I build scalable SaaS platforms, secure APIs, and premium web apps using the MERN stack, Next.js, and NestJS. I focus on clean architecture and solutions that won't break when your product grows.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="https://www.upwork.com/freelancers/wajheefullstackdev"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-blue-600 transition-all primary-glow hover:scale-105 active:scale-95 text-center"
            >
              View Upwork Profile
            </a>
            <a
              href="#projects"
              className="w-full sm:w-auto px-8 py-4 bg-secondary text-secondary-foreground font-semibold rounded-full hover:bg-zinc-800 transition-all border border-zinc-800 hover:border-zinc-700 text-center"
            >
              See My Work
            </a>
          </motion.div>
        </div>

        {/* Avatar */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end w-full">
          <motion.div
             initial={{ opacity: 0, scale: 0.8 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.8, ease: "easeOut" }}
             className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] rounded-full border-4 border-primary/20 overflow-hidden shadow-[0_0_80px_rgba(59,130,246,0.3)] bg-zinc-900 flex-shrink-0"
          >
            <Image
              src="/myimg.jpeg"
              alt="Wajhee Ul Hassan"
              fill
              className="object-cover object-top rounded-full"
              sizes="(max-width: 768px) 256px, (max-width: 1024px) 320px, 400px"
              priority
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
