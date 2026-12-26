"use client";

import "./HeartHeart.css";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function HeartHeart() {

    const [opened, setOpened] = useState(false);

    return (

        <section className="hh-scene">

            {/* Decorations */}

            <img
                src="/assets/heart/memory-garden-flower2.png"
                className="hh-flower hh-flower1"
            />

            <img
                src="/assets/heart/memory-garden-flower6.png"
                className="hh-flower hh-flower2"
            />

            <img
                src="/assets/heart/pressed-flower2.png"
                className="hh-flower hh-flower3"
            />

            <img
                src="/assets/heart/pressed-flower7.png"
                className="hh-flower hh-flower4"
            />

            <motion.h2

                className="hh-title"

                initial={{
                    opacity:0,
                    y:20
                }}

                whileInView={{
                    opacity:1,
                    y:0
                }}

                viewport={{
                    once:true
                }}

            >

                Every heartbeat remembers...

            </motion.h2>

            <div className="hh-center">

                <motion.img

                    src={
                        opened
                        ? "/assets/heart/heart-broken.png"
                        : "/assets/heart/heart-main.png"
                    }

                    className="hh-heart"

                    animate={
                        opened
                        ?{
                            scale:[1,1.18,.96,1],
                            rotate:[0,-8,8,-5,0]
                        }
                        :{
                            scale:[1,.97,1]
                        }
                    }

                    transition={{
                        duration:1.2,
                        repeat:opened?0:Infinity
                    }}

                    whileHover={
                        !opened
                        ?{
                            scale:1.05
                        }
                        :{}
                    }

                    whileTap={
                        !opened
                        ?{
                            scale:.95
                        }
                        :{}
                    }

                    onClick={()=>{
                        if(!opened){
                            setOpened(true);
                        }
                    }}

                />

                {!opened &&(

                    <motion.p

                        className="hh-tap"

                        animate={{
                            opacity:[.4,1,.4]
                        }}

                        transition={{
                            duration:2,
                            repeat:Infinity
                        }}

                    >

                        Tap the heart

                    </motion.p>

                )}

                <AnimatePresence>

                {opened &&(

                    <>
                                        {/* Golden Glow Particles */}

                        {[...Array(12)].map((_, i) => (

                            <motion.span

                                key={i}

                                className={`hh-particle hh-p${i}`}

                                initial={{
                                    opacity:0,
                                    scale:0
                                }}

                                animate={{
                                    opacity:[0,1,0],
                                    scale:[0,1.2,.3],
                                    x:[
                                        0,
                                        Math.cos(i*30*Math.PI/180)*120
                                    ],
                                    y:[
                                        0,
                                        Math.sin(i*30*Math.PI/180)*120
                                    ]
                                }}

                                transition={{
                                    duration:1.4,
                                    delay:.15
                                }}

                            />

                        ))}

                        {/* Message */}

                        <motion.div

                            className="hh-message"

                            initial={{
                                opacity:0,
                                y:25
                            }}

                            animate={{
                                opacity:1,
                                y:0
                            }}

                            transition={{
                                delay:.55,
                                duration:.7
                            }}

                        >

                            <motion.p

                                className="hh-line"

                                initial={{
                                    opacity:0
                                }}

                                animate={{
                                    opacity:1
                                }}

                                transition={{
                                    delay:.9
                                }}

                            >

                                Some memories never fade.

                            </motion.p>

                            <motion.p

                                className="hh-line"

                                initial={{
                                    opacity:0
                                }}

                                animate={{
                                    opacity:1
                                }}

                                transition={{
                                    delay:1.3
                                }}

                            >

                                They simply bloom inside our hearts.

                            </motion.p>

                        </motion.div>

                    </>

                )}

                </AnimatePresence>

            </div>

        </section>

    );

}