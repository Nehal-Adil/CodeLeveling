import { useEffect, useRef, useState } from "react";

function useInView(threshold = 0.25) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  //   IntersectionObserver is a built-in browser tool. Before this existed, developers had to write messy code that calculated scroll pixels manually.

  // The Callback ([entry]) => { ... }: This function runs whenever the element crosses the "visibility" line.

  // entry.isIntersecting: This is a boolean provided by the browser. It is true if the element is inside the screen and false if it’s outside.

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return [ref, inView];
}

export default useInView;

// Summary of the Flow
// 1. Component Mounts: The observer starts watching the ref.

// 2. User Scrolls: The browser constantly checks if the ref is 25% visible.

// 3. Collision: The moment 25% of the card is visible, the browser tells the hook: "It's intersecting!"

// 4. State Update: setInView becomes true.

// 5. Re-render: React sees inView is true and applies the CSS styles: opacity: 1 and transform: translateX(0)
