"use client";

import { motion } from "framer-motion";
import { useState } from "react";import { useGiftEditor } from "@/app/gift/context/GiftEditorContext";
import "./envelope.css";
import type { GiftData } from "@/app/gift/context/GiftEditorContext";

type Props = {

    gift?: GiftData;

};


export default function HeartEnvelope(
    {
        gift: giftProp,
    }:Props
) {

    const [opened,setOpened]=useState(false);

    const { gift } = useGiftEditor();

    const currentGift = giftProp ?? gift;

    return(

        <section className="envelopeScene">

            <img src="/assets/heart/memory-garden-flower2.png" className="envFlower1"/>
            <img src="/assets/heart/memory-garden-flower5.png" className="envFlower2"/>
            <img src="/assets/heart/pressed-flower2.png" className="envFlower3"/>
            <img src="/assets/heart/pressed-flower7.png" className="envFlower4"/>
                
            <motion.img

                src="/assets/heart/envelope.png"

                className="envelope"

                initial={false}

                animate={

                    opened

                    ?{

                        opacity:0,

                        scale:.92,

                        y:40

                    }

                    :{

                        opacity:1,

                        scale:1,

                        y:[0,-8,0],

                        rotate:[0,.5,0,-.5,0]

                    }

                }

                transition={{

                    duration:.5

                }}

            />

            {!opened &&(

                <motion.img

                    src="/assets/heart/ribbon.png"

                    className="ribbon"

                    animate={{
                        y:[0,-3,0]
                    }}

                    transition={{
                        duration:3,
                        repeat:Infinity
                    }}

                />

            )}

            {!opened &&(

                <motion.img

                    src="/assets/heart/wax-seal.png"

                    className="seal"

                    whileHover={{
                        scale:1.08
                    }}

                    whileTap={{
                        scale:.9
                    }}

                    onClick={()=>setOpened(true)}

                />

            )}

            {!opened &&(

                <motion.p

                    className="tapSeal"

                    animate={{
                        opacity:[.4,1,.4]
                    }}

                    transition={{
                        duration:2,
                        repeat:Infinity
                    }}

                >

                    Tap the seal

                </motion.p>

            )}

            {opened &&(

                <motion.img

                    src="/assets/heart/ribbon.png"

                    className="ribbon"

                    initial={{
                        opacity:1,
                        y:0
                    }}

                    animate={{
                        opacity:0,
                        y:180,
                        rotate:25
                    }}

                    transition={{
                        duration:.9
                    }}

                />

            )}

            {opened && (

                <div className="letter">

                <motion.div

                className="letterPaper"

                initial={{
                opacity:0,
                y:60,
                scale:.92
                }}

                animate={{
                opacity:1,
                y:0,
                scale:1
                }}

                transition={{
                duration:.8,
                ease:"easeOut"
                }}

                >

                <h2>

                {currentGift.letter.title || `Dear ${currentGift.receiver},`}

                </h2>

                <p>
                    {currentGift.letter.message ||
                    `Some memories are never forgotten.

                    Some people leave flowers,
                    others leave entire gardens inside our hearts.

                    Every laugh,
                    every little moment,
                    every conversation,
                    became a memory I'll always treasure.

                    Thank you
                    for becoming one of
                    my favorite chapters.`}

                </p>

                <div className="signature">

                With love,

                <br/>

                {currentGift.sender}

                </div>

                </motion.div>

                </div>

                )}
        </section>

    );

}