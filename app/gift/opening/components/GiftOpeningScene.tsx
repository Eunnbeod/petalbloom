"use client";

import { motion, AnimatePresence, easeOut } from "framer-motion";
import { useState } from "react";

  const petals = [
  "/flowers/rose_red.png",
  "/flowers/rose_pink.png",
  "/flowers/tulip_white.png",
  "/flowers/tulip_pink.png",
  "/flowers/peony_white.png",
  "/flowers/peony_pink.png",
   ];

type Props = {
  
  onComplete: () => void;
};

export default function GiftOpeningScene({ onComplete }: Props) {

  const [opened,setOpened] = useState(false);

  const [ending, setEnding] = useState(false);

    const burst = Array.from({ length: 55 }).map((_, i) => {

    const foreground = Math.random() > .75;

    return{

        id:i,

        src:petals[Math.floor(Math.random()*petals.length)],

        x:(Math.random()-.5)*1200,

        y:-(300+Math.random()*700),

        rotate:Math.random()*360,

        blur:foreground?3:0,

        scale:foreground?1.7:1,

        size:foreground
            ?95+Math.random()*70
            :50+Math.random()*45,

        delay:Math.random()*.25,

    };

    });

    const sparkles = Array.from({ length: 20 }).map((_, i) => ({

        id: i,

        x: (Math.random() - .5) * 900,

        y: -(200 + Math.random() * 500),

        size: 6 + Math.random() * 10,

        delay: Math.random() * .25,

    }));

    function handleOpen(){

        if(opened) return;

        setOpened(true);

        setTimeout(()=>{

            setEnding(true);

        },1200);

        setTimeout(()=>{

            onComplete();
        },1900);

    }

  return(

    <div className="giftOpeningScene">

        <AnimatePresence>

            <motion.img

            key={opened ? "open":"closed"}

            src={
                opened
                ? "/assets/core/gift-opened.png"
                : "/assets/core/gift-closed.png"
            }

            className="giftBox"

            onClick={handleOpen}

            animate={
                opened
                ? {
                    scale:[1,1.18,1],
                    y:[0,-15,-5],
                }
                :{
                    y:[0,-8,0],
                    scale:[1,1.03,1],
                    rotate:[0,-1.2,1.2,-1.2,0],
                }
            }

            transition={
                opened
                ?{
                    duration:.7,
                    ease : easeOut,
                }
                :{
                    duration:2.4,
                    repeat:Infinity,
                    ease:"easeInOut",
                }
            }

        />

        </AnimatePresence>

        {!opened && (

            <motion.p

                className="tapGift"

                animate={{
                    opacity:[.4,1,.4],
                    y:[0,-4,0],
                }}

                transition={{
                    duration:1.8,
                    repeat:Infinity,
                }}

            >

                Tap the gift to open

            </motion.p>

        )}

        {opened && (

            <motion.div

                className="giftGlow"

                initial={{
                    opacity:0,
                    scale:.2,
                }}

                animate={{
                    opacity:[0,1,.85,0],

                    scale:[.2,1.4,5],
                }}

                transition={{
                    duration:1,
                }}

            />

        )}

        {opened && (

            <motion.div

                className="giftFlash"

                initial={{

                    opacity:0,

                }}

                animate={{

                    opacity:[0,.9,0],

                }}

                transition={{

                    duration:1.1,

                }}

            />

        )}

        {opened &&
            burst.map((flower) => (

                <motion.img

                    key={flower.id}

                    src={flower.src}

                    className="giftParticle"

                    style={{

                        width:flower.size,

                        filter:`blur(${flower.blur}px)`,

                    }}

                    initial={{

                        x:0,

                        y:20,

                        opacity:0,

                        scale:.15,

                        rotate:flower.rotate,

                    }}

                    animate={{

                        x:flower.x,

                        y:flower.y,

                        opacity:[0,1,1,0],

                        scale:[.15,flower.scale,flower.scale*.85],

                        rotate:flower.rotate+280,

                    }}

                    transition={{

                        duration:2.1,

                        delay:flower.delay,

                        ease:[0.16,1,0.3,1],

                    }}

                />
            ))

            
        }

        {opened && (

            <motion.div

                className="giftFlash"

                initial={{

                    opacity:0,

                }}

                animate={{

                    opacity:[0,.95,0],

                }}

                transition={{

                    duration:1,

                }}

            />

        )}

        {opened &&

            sparkles.map((sparkle)=>(

                <motion.div

                    key={sparkle.id}

                    className="magicSparkle"

                    style={{

                    width:sparkle.size,

                    height:sparkle.size,

                    }}

                    initial={{

                    x:0,

                    y:20,

                    opacity:0,

                    scale:.2,

                    }}

                    animate={{

                    x:sparkle.x,

                    y:sparkle.y,

                    opacity:[0,1,.8,0],

                    scale:[.2,1.4,.2],

                    }}

                    transition={{

                    duration:1.6,

                    delay:sparkle.delay,

                    ease:"easeOut",

                    }}

                />

            ))
        }
        


    </div>



  );

}