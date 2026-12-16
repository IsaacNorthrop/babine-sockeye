"use client";

import { motion } from "framer-motion";

export default function FadeIn({text} : {text: string}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {text}
    </motion.div>
  );
}   