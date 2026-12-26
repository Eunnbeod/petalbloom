"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Props = {
  onComplete: () => void;
};

const frames = [
  "/assets/core/loading-frame1.png",
  "/assets/core/loading-frame2.png",
  "/assets/core/loading-frame3.png",
  "/assets/core/loading-frame4.png",
  "/assets/core/loading-frame5.png",
];

export default function LoadingScene({ onComplete }: Props) {

  const [frame, setFrame] = useState(0);

  useEffect(() => {

    const timers = [

      setTimeout(() => setFrame(1), 600),

      setTimeout(() => setFrame(2), 1200),

      setTimeout(() => setFrame(3), 1800),

      setTimeout(() => setFrame(4), 2400),

      setTimeout(() => onComplete(), 3600),

    ];

    return () => timers.forEach(clearTimeout);

  }, [onComplete]);

  return (

    <motion.div
      className="loadingScene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >

      <div className="loadingLogo">

        {frames.map((src, index) => (

          <motion.img

            key={index}

            src={src}

            className="loadingFrame"

            initial={false}

            animate={{

              opacity: frame >= index ? 1 : 0,

              scale: frame === index ? [0.96, 1.03, 1] : 1,

            }}

            transition={{

              opacity: {

                duration: 0.55,

                ease: "easeInOut",

              },

              scale: {

                duration: 0.6,

              },

            }}

          />

        ))}

      </div>

      <motion.h1

        initial={{ opacity: 0, y: 8 }}

        animate={{ opacity: 1, y: 0 }}

        transition={{ delay: 0.2 }}

      >

        PetalBloom

      </motion.h1>

      <motion.p

        initial={{ opacity: 0 }}

        animate={{ opacity: 1 }}

        transition={{ delay: 0.4 }}

      >

        Preparing your bouquet...

      </motion.p>

    </motion.div>

  );

}