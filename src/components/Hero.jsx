import portFolioImg from "../assets/portfoliooo.jpg";
import { motion } from "motion/react";
import { fadeInUp, nameTagAnimation, transitions } from "../utils/animation";

export const Hero = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      {/* img and name animation */}
      <div>
        <div className="relative mb-8">
          {/* gradient effect */}
          <div className="absolute inset-0 bg-linear-to-b from-white/10 to-transparent rounded-full blur-xl"></div>

          {/* static portfolio img */}
          <div className="relative">
            <img
              src={portFolioImg}
              alt="Profile"
              className="w-32 h-32 rounded-full relative z-10"
            />
          </div>

          {/* animated name tag */}
          <motion.div 
          initial={nameTagAnimation.initial}
          animate={nameTagAnimation.animate}
          transition={nameTagAnimation.transition}
          style={{transformOrigin: "center center"}}
          className="absolute -rotate-3 top-0 -right-28 z-30 bg-white text-black px-4 py-2 rounded-full shadow-lg">
            <p className="text-sm font-medium">Mehedi Hasan ✋🏿</p>
          </motion.div>
        </div>
      </div>

      {/* heading or title */}
      <motion.h1
      variants={fadeInUp}
      initial="initial"
      animate="animate"
      transition={{...transitions.default, delay: 0.4}}
      className="md:text-5xl text-3xl px-2 md:px-0 font-medium mb-4 max-w-xl">
        <span className="bg-linear-to-r from-white via-gray-300 to-gray-500 bg-clip-text">Building digital</span> <br />
        <span className="bg-linear-to-r from-gray-300 via-gray-400 to-gray-500 text-transparent bg-clip-text">products, brands, and</span> <br />
        <span className="bg-linear-to-r from-gray-500 via-gray-600 to-gray-700 text-transparent bg-clip-text">experience.</span>
      </motion.h1>
    

      {/* btn */}
      <motion.button
      variants={fadeInUp}
      initial="initial"
      animate="animate"
      transition={{...transitions.default, delay: 0.6}}
      className="mt-8 py-4 px-8 border border-gray-600 text-gray-600 hover:text-white transition-colors rounded-full cursor-pointer">Latest Shorts</motion.button>
    </div>
  );
};
