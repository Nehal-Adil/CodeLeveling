import React from "react";
import Feature from "../../components/ui/Feature";
import {
  features_1,
  features_2,
  features_3,
  features_4,
  features_5,
} from "../../assets/assets";
import { motion } from "motion/react";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Time between each child
      // delayChildren: 0.3, // Initial delay before first child starts
    },
  },
};

function Features() {
  return (
    <section
      id="features"
      className="relative w-full flex flex-col items-center gap-5"
    >
      {/* HEADING */}
      <motion.div
        className="mt-10 flex flex-col items-center gap-4"
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.5 }}
        viewport={{ once: true, amount: 1 }}
        variants={{
          hidden: { opacity: 0, y: -50 },
          visible: { opacity: 1, y: 0 },
        }}
      >
        <h1 className="font-orbitron text-white font-bold text-5xl">
          Features
        </h1>
        <p className="font-jetbrains-mono text-lg text-white/70 w-3/4 text-center">
          Powerful tools designed to accelerate your DSA learning journey and
          prepare you for technical interviews.
        </p>
      </motion.div>

      {/* FEATURES */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={container}
        className="group/list flex gap-6 p-10"
      >
        <Feature
          featureTitle={"Personalized Problem Sets"}
          featureDescription={
            "Personalized problem collections tailored to your skill level and learning goals."
          }
          featureImage={features_1}
        />
        <Feature
          featureTitle={"Structured Roadmaps"}
          featureDescription={
            "Personalized problem collections tailored to your skill level and learning goals."
          }
          featureImage={features_3}
        />
        <Feature
          featureTitle={"Cluter Free Editor"}
          featureDescription={
            "Personalized problem collections tailored to your skill level and learning goals."
          }
          featureImage={features_2}
        />
        <Feature
          featureTitle={"Progress Tracking"}
          featureDescription={
            "Personalized problem collections tailored to your skill level and learning goals."
          }
          featureImage={features_4}
        />
      </motion.div>
    </section>
  );
}

export default Features;
