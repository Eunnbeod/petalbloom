"use client";

import { motion } from "framer-motion";

export default function HeartMessage(){

    return(

        <section className="heartSection">

            <motion.div

                className="messageCard"

                initial={{
                    opacity:0,
                    y:40,
                }}

                whileInView={{
                    opacity:1,
                    y:0,
                }}

                viewport={{
                    once:true,
                    amount:.4,
                }}

                transition={{
                    duration:.8,
                }}

            >

                <span className="sectionTitle">

                    A Letter For You

                </span>

                <p className="messageText">

                    Lorem ipsum dolor sit amet.

                    This message will later come from the editor.

                    Thank you for always being part of my memories.

                </p>

            </motion.div>

        </section>

    );

}