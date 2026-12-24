"use client";
import { motion } from "motion/react";

export default function Reveal({ title, children }) {
  return (
    <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="py-10">
      <h2 className="mb-6 text-3xl font-black">{title}</h2>
      {children}
    </motion.section>
  );
}