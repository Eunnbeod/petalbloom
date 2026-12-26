"use client";

import { motion } from "framer-motion";


export default function HeartWelcome() {

    

    return (

        <section className="memoryEntrance">

            {/* Decorations */}

            <img src="/assets/heart/corner-decoration.png" className="cornerTop"/>

            <img src="/assets/heart/memory-garden-flower3.png" className="flowerTop"/>

            <img src="/assets/heart/memory-garden-flower6.png" className="flowerLeft"/>

            <img src="/assets/heart/pressed-flower7.png" className="flowerRight"/>

            <img src="/assets/heart/memory-garden-flower8.png" className="flowerBottom"/>

            <motion.div

                className="hero"

                initial={{

                    opacity:0,

                    scale:.88,

                    y:20,

                }}

                whileInView={{

                    opacity:1,

                    scale:1,

                    y:0,

                }}

                viewport={{

                    amount:.8,

                }}

                transition={{

                    duration:1.2,

                }}

            >

                <motion.p

                    className="remember"

                    animate={{

                        y:[0,-5,0],

                    }}

                    transition={{

                        duration:5,

                        repeat:Infinity,

                    }}

                >

                    with love,

                </motion.p>

                <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: .5 }}
                >

                    {[
                        "Some moments",
                        "stay with us",
                        "forever."
                    ].map((line, lineIndex) => (

                        <motion.div

                            key={lineIndex}

                            initial={{
                                opacity:0,
                                y:20,
                            }}

                            animate={{
                                opacity:1,
                                y:0,
                            }}

                            transition={{
                                delay: lineIndex * .55,
                                duration:.6,
                            }}

                            className="heroLine"

                        >

                            {line}

                        </motion.div>

                    ))}

                </motion.h1>
                <motion.p

                    className="memoryQuote"

                    initial={{
                        opacity:0
                    }}

                    animate={{
                        opacity:1
                    }}

                    transition={{
                        delay:2.8
                    }}

                >

                    Every page hides another beautiful memory.

                </motion.p>

            </motion.div>

            <motion.div

                className="scrollDown"

                animate={{

                    y:[0,-4,0],

                }}

                transition={{

                    duration:5,

                    repeat:Infinity,

                }}

            >

                ↓

            </motion.div>

        </section>

    );

}