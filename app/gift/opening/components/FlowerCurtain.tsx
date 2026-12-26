"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo } from "react";

type Props = {
  onComplete: () => void;
};

const images = [
  "/assets/core/flower-curtain1.png",
  "/assets/core/flower-curtain2.png",
  "/assets/core/flower-curtain3.png",
  "/assets/core/flower-curtain4.png",
  "/assets/core/flower-curtain5.png",
  "/assets/core/flower-curtain6.png",
  "/assets/core/flower-curtain7.png",
  "/assets/core/flower-curtain8.png",
];

export default function FlowerCurtain({ onComplete }: Props) {

const flowers = useMemo(() => {

  const rows = window.innerWidth > 768 ? 12 : 16;
  const cols = window.innerWidth > 768 ? 16 : 8;

  const list = [];

  for (let row = 0; row < rows; row++) {

    for (let col = 0; col < cols; col++) {

      list.push({

        id: `${row}-${col}`,

        src: images[Math.floor(Math.random() * images.length)],

        left: col * 8 + (Math.random() * 4 - 2),

        top: row * 10 + (Math.random() * 4 - 2),

        size: 260 + Math.random() * 120,

        delay: Math.random() * 1.2,

      });

    }

  }

  return list;

}, []);

  useEffect(() => {

    const timer = setTimeout(() => {

      onComplete();

    }, 5200);

    return () => clearTimeout(timer);

  }, [onComplete]);

  return (

    <motion.div

      className="flowerCurtain"

      animate={{

        y: [0, 0, "120%"]

      }}

      transition={{

        duration: 5.2,

        times: [0, 0.78, 1],

        ease: "easeInOut",

      }}

    >

      {flowers.map((flower) => (

        <motion.img

          key={flower.id}

          src={flower.src}

          className="flowerCluster"

          style={{

            left: `${flower.left}%`,

            top: `${flower.top}%`,

            width: flower.size,

          }}

          initial={{

            y: -800,

            opacity: 0,

            rotate: 0,

            scale: .9,

          }}

          animate={{

            y: 0,

            opacity: 1,

            scale: 1,

            rotate: 0,

          }}

          transition={{

            delay: flower.delay,

            duration: 2,

            ease: "easeOut",

          }}

        />

      ))}

    </motion.div>

  );

}