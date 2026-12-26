"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useGiftEditor } from "@/app/gift/context/GiftEditorContext";

import type { GiftData } from "@/app/gift/context/GiftEditorContext";

type Props = {

    gift?: GiftData;

};



const photos = [
    "/assets/heart/photo-placeholder.png",
    "/assets/heart/photo-placeholder.png",
    "/assets/heart/photo-placeholder.png",
];

export default function HeartPolaroid({

    gift: giftProp,

}:Props) {

    const [selected,setSelected]=useState<number|null>(null);

    const { gift } = useGiftEditor();

    const currentGift = giftProp ?? gift;

    return(

        <section className="polaroidScene">

            <img src="/assets/heart/memory-garden-flower2.png" className="pFlower1"/>
            <img src="/assets/heart/memory-garden-flower7.png" className="pFlower2"/>
            <img src="/assets/heart/pressed-flower2.png" className="pFlower3"/>

            <motion.div

                className="polaroidTitle"

                initial={{opacity:0,y:40}}

                whileInView={{opacity:1,y:0}}

                viewport={{once:true}}

                transition={{duration:1}}

            >

                <p>captured memories</p>

                <h2>

                    Some smiles deserve

                    <br/>

                    to be remembered forever.

                </h2>

            </motion.div>

            <div className="photoStack">

                {photos.map((photo,index)=>(

                    <motion.div

                        key={index}

                        className={`polaroidCard card${index}`}

                        initial={{
                            opacity:0,
                            y:80,
                            rotate:index===0?-7:index===1?5:-4
                        }}

                        whileInView={{
                            opacity:1,
                            y:0
                        }}

                        viewport={{once:true}}

                        transition={{
                            delay:index*.25,
                            duration:.8
                        }}

                        whileHover={{
                            scale:1.05,
                            rotate:0,
                            y:-10
                        }}

                        onClick={()=>setSelected(index)}

                    >

                        <img
                            src="/assets/heart/tape.png"
                            className="photoTape"
                        />

                        <img
                            src={
                                currentGift.polaroids?.[`image${index + 1}` as keyof typeof currentGift.polaroids] ||
                                "/assets/heart/photo-placeholder.png"
                            }
                            className="photoImage"
                        />

                        

                        <p className="photoCaption">

                            Beautiful Memory

                        </p>

                    </motion.div>

                ))}

            </div>

            {selected!==null &&(

                <motion.div

                    className="photoViewer"

                    initial={{opacity:0}}

                    animate={{opacity:1}}

                    exit={{opacity:0}}

                    onClick={()=>setSelected(null)}

                >

                    <motion.img

                        src={
                            currentGift.polaroids?.[`image${selected + 1}` as keyof typeof currentGift.polaroids] ||
                            "/assets/heart/photo-placeholder.png"
                        }

                        className="viewerImage"

                        initial={{
                            scale:.7,
                            opacity:0
                        }}

                        animate={{
                            scale:1,
                            opacity:1
                        }}

                    />

                </motion.div>

            )}

        </section>

    );

}