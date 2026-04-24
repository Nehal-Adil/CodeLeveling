import { ChevronUpIcon } from "lucide-react";
import { motion } from "motion/react";
import React from "react";

function FAQItem({ faq, index, isOpen, onToggle }) {
  return (
    <motion.div
      className="relative border transition-all duration-300 rounded-sm overflow-hidden"
      style={{
        borderColor: isOpen ? "rgba(0,245,255,0.3)" : "rgba(0,245,255,0.08)",
        background: isOpen ? "rgba(0,245,255,0.03)" : "rgba(0,0,0,0.25)",
        boxShadow: isOpen ? "0 0 24px rgba(0,245,255,0.06)" : "none",
      }}
    >
      <button
        className="w-full flex items-center justify-between gap-4 px-7 py-5 text-left group"
        onClick={onToggle}
      >
        <div className="flex items-center gap-4">
          <span
            className="font-orbitron font-bold text-sm md:text-base tracking-wide transition-colors duration-300"
            style={{ color: isOpen ? "#e8f4ff" : "rgba(200,220,240,0.6)" }}
          >
            {faq.q}
          </span>
        </div>
        <span
          className="transition-all duration-300"
          style={{
            color: isOpen ? "#00f5ff" : "rgba(0,245,255,0.3)",
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          <ChevronUpIcon />
        </span>
      </button>
      <div
        className="overflow-hidden transition-all duration-400 ease-in-out"
        style={{ maxHeight: isOpen ? "300px" : "0px" }}
      >
        <div className="px-7 pb-6">
          {/* Divider line */}
          <div
            className="w-full h-px mb-4"
            style={{
              background:
                "linear-gradient(90deg, rgba(0,245,255,0.2), transparent)",
            }}
          />
          <p className="font-mono text-sm leading-relaxed text-slate-400">
            {faq.a}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default FAQItem;
