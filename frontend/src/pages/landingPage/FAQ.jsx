import React, { useState } from "react";
import FAQItem from "../../components/ui/FAQItem";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

const FAQS = [
  {
    q: "Is CODE//LEVELING beginner friendly?",
    a: "Absolutely. The platform is built for all skill levels. Problems are tagged by difficulty and topic — start from Arrays and Two Pointers, work your way up to Dynamic Programming and Graph algorithms. Your dashboard tracks every step.",
  },
  {
    q: "Do I need an account to start?",
    a: "You can browse problems without an account. But to execute code, track progress, and unlock streaks you'll need to sign up — it's free and takes 30 seconds.",
  },
  {
    q: "Is CODE//LEVELING free to use?",
    a: "Core features — code execution, problem library, progress tracking — are completely free. Premium tiers unlock curated learning paths, interview simulations, and detailed complexity analysis.",
  },
  {
    q: "What programming languages are supported?",
    a: "We support C, C++, Java, Python 3, JavaScript, TypeScript, Go, and Rust via Judge0. More languages are being added. Each problem clearly lists supported runtimes.",
  },
  {
    q: "How does the code execution work?",
    a: "Your code is sent to a Judge0 sandbox — an isolated execution environment. It runs against hidden test cases, measures runtime and memory, and returns verdict + stdout in real time. Nothing runs on your machine.",
  },
  {
    q: "Can I use this to prep for FAANG interviews?",
    a: "Yes. Problems are mapped to real interview patterns — sliding window, BFS/DFS, divide & conquer, greedy, etc. The structured paths mirror what top companies actually test.",
  },
];

function FAQ() {
  const navigate = useNavigate();

  const [openIndex, setOpenIndex] = useState(false);

  const toggleOpen = (index) =>
    setOpenIndex(index === openIndex ? null : index);
  return (
    <section className="relative w-full overflow-hidden px-6 py-10">
      <div className="relative z-10 max-w-3xl mx-auto">
        {/* HEADER */}
        <div className="text-center mb-14">
          <p className="font-mono text-xs tracking-[4px] text-cyan-500/40 uppercase mb-4">
            // Query Bank
          </p>
          <h2 className="font-orbitron font-black text-3xl md:text-4xl text-slate-100 mb-4">
            Frequently Asked{" "}
            <span
              className="text-cyan-400"
              style={{ textShadow: "0 0 24px rgba(0,245,255,0.4)" }}
            >
              Questions
            </span>
          </h2>
          <p className="font-mono text-md text-slate-500 max-w-xl mx-auto leading-relaxed">
            Find answers to common questions about{" "}
            <span className="text-cyan-500/70">CODE//LEVELING</span> and
            discover how the platform accelerates your algorithm mastery.
          </p>
        </div>

        {/* FAQ list */}
        <motion.div
          className="flex flex-col gap-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          variants={{
            hidden: { opacity: 0, y: 100 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          {FAQS.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => toggleOpen(i)}
            />
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <p className="font-mono text-xs text-slate-500">
            Still have questions?{" "}
            <button
              className="text-cyan-500/70 hover:text-cyan-400 transition-colors duration-200 underline underline-offset-4"
              onClick={() => navigate("/contactus")}
            >
              Contact Us
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
