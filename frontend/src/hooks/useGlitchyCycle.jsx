import { useEffect, useState } from "react";

const GLITCH_CHARS = "!@#$%^&*<>?/|\\~XΔΩ01";

function useGlitchCycle(words = ["HARD", "INTERESTING"], holdMs = 2500) {
  const [display, setDisplay] = useState(words[0]);
  const [phase, setPhase] = useState("hold"); // hold | glitching
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    let timeout;

    const glitchReveal = (target, onDone) => {
      const totalSteps = 22;
      let step = 0;
      const interval = setInterval(() => {
        step++;
        const revealed = Math.floor((step / totalSteps) * target.length);
        let text = target.slice(0, revealed);
        for (let i = revealed; i < Math.max(target.length, 4); i++) {
          text += GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
        }
        setDisplay(text.slice(0, target.length));
        if (step >= totalSteps) {
          clearInterval(interval);
          setDisplay(target);
          setPhase("hold");
          onDone?.();
        }
      }, 55);
    };

    if (phase === "hold") {
      timeout = setTimeout(() => {
        const nextIdx = (wordIdx + 1) % words.length;
        setPhase("glitching");
        glitchReveal(words[nextIdx], () => {
          setWordIdx(nextIdx);
        });
      }, holdMs);
    }

    return () => clearTimeout(timeout);
  }, [phase, wordIdx, words, holdMs]);

  const isHard = words[wordIdx] === "HARD" && phase === "hold";
  const isFinal = words[wordIdx] !== "HARD" && phase === "hold";

  return { display, isHard, isFinal, isGlitching: phase === "glitching" };
}

export default useGlitchCycle;
