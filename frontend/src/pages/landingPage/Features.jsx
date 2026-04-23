import React from "react";
import Feature from "../../components/ui/Feature";
import {
  features_1,
  features_2,
  features_3,
  features_4,
  features_5,
} from "../../assets/assets";

function Features() {
  return (
    <section className="min-h-screen w-full flex flex-col items-center gap-5">
      {/* HEADING */}
      <div className="my-10 flex flex-col items-center gap-4">
        <h1 className="font-orbitron text-white font-bold text-5xl">
          Features
        </h1>
        <p className="font-jetbrains-mono text-lg text-white/70 w-3/4 text-center">
          Powerful tools designed to accelerate your DSA learning journey and
          prepare you for technical interviews.
        </p>
      </div>

      {/* FEATURES */}
      <div className="group/list flex gap-6 p-10">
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
      </div>
    </section>
  );
}

export default Features;
