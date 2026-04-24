import React from "react";
import { motion } from "motion/react";

const childVariant = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

function Feature({ featureTitle, featureDescription, featureImage }) {
  return (
    <motion.div
      variants={childVariant}
      className="group/card relative transition-all duration-300 ease-in-out hover:z-10 hover:scale-105"
    >
      <div className="card bg-base-100 w-80 shadow-sm transition-all duration-300 group-hover/list:opacity-50 hover:opacity-100! hover:shadow-2xl">
        <figure className="overflow-hidden">
          <img
            src={featureImage}
            alt="Shoes"
            className="rounded-tr-box transition-transform duration-500 group-hover/card:scale-110 object-cover"
          />
        </figure>

        <motion.div
          className="card-body items-start text-white"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
          variants={{
            hidden: { opacity: 0, x: -50 },
            visible: { opacity: 1, x: 0 },
          }}
        >
          <h2 className="card-title text-lg font-bold text-cyan-500">
            {featureTitle}
          </h2>
          <p className="text-slate-100 text-md">{featureDescription}</p>
          <div className="card-actions">
            <button className="btn btn-info mt-5 hover:btn-accent transition-colors">
              Learn More
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default Feature;
