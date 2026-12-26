"use client";

import { motion } from "framer-motion";

type IntroSceneProps = {
  receiver: string;
  sender: string;
  onContinue: () => void;
};

export default function IntroScene({

  receiver,

  sender,

  onContinue,

}: IntroSceneProps) {

  return (

    <motion.div

      className="introScene"

      initial={{ opacity:0 }}

      animate={{ opacity:1 }}

      exit={{ opacity:0 }}

    >

      <motion.div

        className="introCard"

        initial={{ y:30, opacity:0 }}

        animate={{ y:0, opacity:1 }}

        transition={{ duration:.6 }}

      >

        <span className="introBadge">
          ✨ A Gift Awaits
        </span>

        <h1>
          Someone prepared
          <br />
          something special.
        </h1>

        <p>
          Take your time and enjoy every little moment.
        </p>

        <div className="introNames">

          <div>

            <small>For</small>

            <h3>{receiver}</h3>

          </div>

          <div>

            <small>From</small>

            <h3>{sender}</h3>

          </div>

        </div>

        <button
          onClick={onContinue}
        >
          Begin Journey →
        </button>

      </motion.div>

    </motion.div>

  );

}