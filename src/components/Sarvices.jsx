import { BiPencil } from "react-icons/bi";
import { BsPhone } from "react-icons/bs";
import { MdOutlineDesignServices } from "react-icons/md";
import { TbCode } from "react-icons/tb";

import { motion } from "motion/react"
import { fadeInUp, transitions } from "../utils/animation";

export const Sarvices = () => {
  const services = [
    {
      icon: <BiPencil className="text-2xl" />,
      title: "UX & UI",
      description:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit, ullam!",
    },
    {
      icon: <BsPhone className="text-2xl" />,
      title: "Web & Mobile App",
      description:
        "ipsum, dolor sit amet consectetur adipisicing elit. Nesciunt, maxime?",
    },
    {
      icon: <MdOutlineDesignServices className="text-2xl" />,
      title: "Device and Creative",
      description:
        "dolor sit amet consectetur adipisicing elit. Nesciunt, maxime?",
    },
    {
      icon: <TbCode className="text-2xl" />,
      title: "Development",
      description:
        "dolorsdd sitcd amebvgft sdeconsectetur elit. Nesciunt, maxime?",
    },
  ];
  return (
    <section className="py-20 px-4 md:px-6 bg-[#0D0D0D]">
      <motion.div 
      variants={fadeInUp}
      initial="initial"
      animate="animate"
      className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-2xl md:text-3xl mb-1">
          <span className="bg-linear-to-r from-white via-gray-300 to-gray-500 text-transparent bg-clip-text">
            Collabrator with brands
          </span>
          <span className="bg-linear-to-r from-white via-gray-300 to-gray-500 text-transparent bg-clip-text">
            and agentics
          </span>
        </h2>
        <p>
          <span className="text-2xl text-gray-600">Lorem ipsum dolor sit.</span>
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {
            services.map((service, i) => {
                return (
                    <motion.div
                    variants={fadeInUp}
                    initial="initial"
                    animate="animate"
                    transition={{...transitions.default, delay: i * 0.2}}
                    key={i} 
                    className="bg-black/30 backdrop-blur-sm border border-gray-800 rounded-lg p-6 hover:border-gray-700 transition-colors">
                        <div className="mb-4 inline-block p-3 bg-gray-800/50 rounded-lg">{service.icon}</div>
                        <h3 className="text-lg font-medium mb-2 text-white">{service.title}
                        </h3>
                        <p className="text-gray-400 text-sm">{service.description}</p>
                    </motion.div>
                )
            })
        }
      </div>
    </section>
  );
};
