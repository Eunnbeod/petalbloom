"use client";

import { motion } from "framer-motion";
import { useGiftEditor } from "@/app/gift/context/GiftEditorContext";
import "./HeartMusic.css";

import type { GiftData } from "@/app/gift/context/GiftEditorContext";

type Props = {

    gift?: GiftData;

};

export default function HeartMusic({
    gift: giftProp,
}:Props){

    const { gift } = useGiftEditor();

    const currentGift = giftProp ?? gift;

    return(

        <section className="musicScene">

            <img src="/assets/heart/memory-garden-flower2.png" className="musicFlower1"/>
            <img src="/assets/heart/memory-garden-flower6.png" className="musicFlower2"/>

            <motion.p

                className="musicSmall"

                initial={{opacity:0}}

                whileInView={{opacity:1}}

                viewport={{once:true}}

            >

                every memory has its own melody...

            </motion.p>

            <div className="vinylWrapper">

                <motion.img

                    src="/assets/heart/vinyl.png"

                    className="vinyl"

                    animate={{

                        rotate:360

                    }}

                    transition={{

                        duration:12,

                        repeat:Infinity,

                        ease:"linear"

                    }}

                />

                <motion.div

                    className="spotifyCard"

                    initial={{
                        opacity:0,
                        y:40
                    }}

                    whileInView={{
                        opacity:1,
                        y:0
                    }}

                    viewport={{once:true}}

                    transition={{
                        delay:.3,
                        duration:.8
                    }}

                >

                    <div className="spotifyTop">

                        <div className="spotifyIcon">

                            ♫

                        </div>

                        <div>

                            <h3>

                                {currentGift.spotify.title || "Song Title"}

                            </h3>

                            <p>

                                {currentGift.spotify.artist || "Artist"}

                            </p>

                        </div>

                    </div>

                    <div className="spotifyDivider"></div>

                    <button

                        className="spotifyPlay"

                        onClick={() => {

                            if(currentGift.spotify.link){

                                window.open(currentGift.spotify.link,"_blank");

                            }

                        }}

                    >

                        ▶ Play on Spotify

                    </button>

                </motion.div>

            </div>

            <motion.p

                className="playSong"

                animate={{

                    opacity:[.35,1,.35]

                }}

                transition={{

                    duration:2,

                    repeat:Infinity

                }}

            >

                Press play and relive every memory.

            </motion.p>

        </section>

    );

}