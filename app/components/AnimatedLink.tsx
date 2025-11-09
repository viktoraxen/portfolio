"use client";

import { motion } from "motion/react"

interface AnimatedLinkProps {
  className?: string;
  href: string;
  text: string;
  hoverScale?: number;
}

const AnimatedLink: React.FC<AnimatedLinkProps> = ({ className, href, text, hoverScale }) => (
  <motion.a
    href={href}
    className={className}
    whileHover={hoverScale ? { scale: hoverScale } : { scale: 1.3 }}
    whileTap={{ scale: 0.7 }}
  >
    {text}
  </motion.a>
)

export default AnimatedLink;
