"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function HeartJournal() {

    const [opened,setOpened]=useState(false);

    return(

        <section className="journalScene">

            <img src="/assets/heart/memory-garden-flower1.png" className="jFlower1"/>
            <img src="/assets/heart/memory-garden-flower4.png" className="jFlower2"/>
            <img src="/assets/heart/pressed-flower6.png" className="jFlower3"/>

            <AnimatePresence mode="wait">

                {!opened ? (

                    <motion.div

                        key="closed"

                        className="journalHolder"

                        initial={{opacity:0,y:60}}

                        whileInView={{opacity:1,y:0}}

                        viewport={{once:true}}

                    >

                        <motion.img

                            src="/assets/heart/journal-closed.png"

                            className="journalClosed"

                            animate={{
                                y:[0,-8,0],
                                rotate:[0,.5,0,-.5,0]
                            }}

                            transition={{
                                duration:5,
                                repeat:Infinity
                            }}

                            whileHover={{
                                scale:1.03
                            }}

                            whileTap={{
                                scale:.98
                            }}

                            onClick={()=>setOpened(true)}

                        />

                        <motion.p

                            className="tapJournal"

                            animate={{
                                opacity:[.35,1,.35]
                            }}

                            transition={{
                                duration:2,
                                repeat:Infinity
                            }}

                        >

                            Tap the journal

                        </motion.p>

                    </motion.div>

                ):(

                    <motion.div

                        key="opened"

                        className="journalOpenedWrapper"

                        initial={{
                            opacity:0,
                            scale:.92
                        }}

                        animate={{
                            opacity:1,
                            scale:1
                        }}

                    >

                        <img
                            src="/assets/heart/journal-open.png"
                            className="journalOpen"
                        />

                        <motion.div

                            className="journalWriting"

                            initial={{opacity:0}}

                            animate={{opacity:1}}

                            transition={{
                                delay:.8
                            }}

                        >

                            {"Every memory with you became\none of my favorite chapters."
                                .split("")
                                .map((letter,index)=>(

                                    <motion.span

                                        key={index}

                                        initial={{
                                            opacity:0
                                        }}

                                        animate={{
                                            opacity:1
                                        }}

                                        transition={{
                                            delay:index*.03
                                        }}

                                    >

                                        {letter=="\n"?<br/>:letter}

                                    </motion.span>

                            ))}

                        </motion.div>

                    </motion.div>

                )}

            </AnimatePresence>

        </section>

    );

}