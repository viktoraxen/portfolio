"use client";

import { motion } from "motion/react"

interface AnimatedButtonProps {
  href: string;
  text: string;
}

const AnimatedButton: React.FC<AnimatedButtonProps> = ({ href, text }) => (
  <motion.a
    href={href}
    className="inline-block px-6 py-3 mt-4 text-white bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    {text}
  </motion.a>
)

export default AnimatedButton;
