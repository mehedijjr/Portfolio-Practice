import { motion } from "motion/react";
import { fadeInUp, transitions } from "../utils/animation";

export const Footer = () => {
  return (
    <footer className="py-8 px-4 md:px-6 border-t border-gray-800/50 bg-black">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
        <p>©️ 2026 All rights reserved</p>

        <motion.div
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          transition={{...transitions.default, delay: 0.4}}
          className="flex gap-4 md:mt-0"
        >
          <a href="#" className="hover:text-white transition-colors">
            Linkedin
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Dribble
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Instagram
          </a>
        </motion.div>
      </div>
    </footer>
  );
};
