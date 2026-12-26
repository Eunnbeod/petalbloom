"use client";

import { motion } from "framer-motion";

export default function HeartBouquet(){

    return(

        <section className="bouquetScene">

            <img src="/flowers/rose_pink.png" className="bFlower1"/>
            <img src="/flowers/peony_white.png" className="bFlower2"/>
            <img src="/flowers/tulip_pink.png" className="bFlower3"/>

            <motion.img

                src="/assets/heart/final-bouquet.png"

                className="finalBouquet"

                initial={{
                    opacity:0,
                    y:120,
                    scale:.85
                }}

                whileInView={{
                    opacity:1,
                    y:0,
                    scale:1
                }}

                viewport={{once:true}}

                transition={{
                    duration:1.4
                }}

            />

            <motion.h2

                initial={{opacity:0}}

                whileInView={{opacity:1}}

                transition={{delay:.6}}

            >

                For You.

            </motion.h2>

            <motion.p

                initial={{
                    opacity:0,
                    y:20
                }}

                whileInView={{
                    opacity:1,
                    y:0
                }}

                transition={{
                    delay:1
                }}

            >

                Thank you for walking through every memory.

                <br/><br/>

                I hope this bouquet reminds you

                that beautiful moments never truly fade.

            </motion.p>

            <motion.span

                className="madeBy"

                initial={{opacity:0}}

                whileInView={{opacity:1}}

                transition={{delay:1.5}}

            >

                Made with love ♡

            </motion.span>

        </section>

    );

}