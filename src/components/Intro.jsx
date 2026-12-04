
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Intro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="intro-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: "easeInOut" }}
        >
          <div className="intro-glow intro-glow-one" />
          <div className="intro-glow intro-glow-two" />
          <div className="intro-orbit" />
          <div className="intro-orbit intro-orbit-two" />

          <motion.div
            className="intro-content"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          >
            <motion.div
              className="intro-logo-frame"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            >
              <img
                className="intro-official-logo"
                src="/images/medha-kruthi-intro.jpeg"
                alt="MEDHA KRUTHI INNOVATIONS"
              />

              <motion.div
                className="intro-light-sweep"
                initial={{ x: "-120%" }}
                animate={{ x: "120%" }}
                transition={{
                  delay: 1,
                  duration: 1.5,
                  ease: "easeInOut",
                }}
              />
            </motion.div>

            <motion.div
              className="intro-line"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 1.7, duration: 0.9 }}
            />

            <motion.p
              className="intro-tagline"
              initial={{ opacity: 0, letterSpacing: "7px" }}
              animate={{ opacity: 1, letterSpacing: "4px" }}
              transition={{ delay: 1.9, duration: 1 }}
            >
              DREAM • DEVELOP • TRANSFORM
            </motion.p>

            <motion.p
              className="intro-loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 2.6, duration: 0.8 }}
            >
              INNOVATION BEGINS HERE
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
