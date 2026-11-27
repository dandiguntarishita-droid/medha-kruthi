
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Intro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 3200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="intro-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.9 }}
        >
          <div className="intro-particles" />

          <motion.div className="intro-content">
            <motion.img
              className="intro-official-logo"
              src="/images/medha-kruthi-logo.webp"
              alt="MEDHA KRUTHI INNOVATIONS — Dream Develop Transform"
              initial={{ opacity: 0, scale: 0.85, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2 }}
            />

            <motion.div
              className="intro-line"
              initial={{ width: 0 }}
              animate={{ width: 180 }}
              transition={{ delay: 1.2, duration: 1 }}
            />
          </motion.div>

          <motion.div
            className="intro-loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
          >
            ENTERING THE MEDHA KRUTHI UNIVERSE
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
