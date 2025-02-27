import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";

const BlurTransition = (OgComponent) => {
  const controls = useAnimation();

  useEffect(() => {
    const handleExitComplete = () => {
      controls.set({ scaleY: 0, backdropFilter: "blur(0px)" });
    };

    controls.start({ scaleY: 1, backdropFilter: "blur(10px)" });

    return () => {
      handleExitComplete();
    };
  }, [controls]);

  return () => (
    <>
      <OgComponent />
      <motion.div
        className="slide-il"
        initial={{ scaleY: 0, backdropFilter: "blur(0px)" }}
        animate={{ scaleY: 1, backdropFilter: "blur(10px)" }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="slide-ol"
        initial={{ scaleY: 1, backdropFilter: "blur(10px)" }}
        animate={controls}
        exit={{ scaleY: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />
    </>
  );
};

export default BlurTransition;
