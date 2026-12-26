"use client";

import "./Bouquet.css";
import { motion } from "framer-motion";
import { useGiftEditor } from "@/app/gift/context/GiftEditorContext";
import { useRouter } from "next/navigation";

export default function BouquetPage(){

const { gift } = useGiftEditor();

const router = useRouter();

return(

<section className="bouquetPage">

<img
src="/assets/heart/memory-garden-flower2.png"
className="bouquetFlower1"
/>

<img
src="/assets/heart/memory-garden-flower6.png"
className="bouquetFlower2"
/>

<img
src="/assets/heart/pressed-flower2.png"
className="bouquetFlower3"
/>

<img
src="/assets/heart/pressed-flower7.png"
className="bouquetFlower4"
/>

<motion.img

    src={gift.bouquet.image}

    className="bouquetImage"

    initial={{
        opacity:0,
        scale:.9
    }}

    animate={{
        opacity:1,
        scale:1
    }}

    transition={{
        duration:.8
    }}

/>

<motion.div

className="bouquetCard"

initial={{
opacity:0,
y:20
}}

animate={{
opacity:1,
y:0
}}

transition={{
delay:.3
}}

>

<h2>

A Bouquet of Memories

</h2>

<p>

Some flowers bloom only once,

yet their beauty stays forever.

<br/><br/>

Thank you for becoming

one of the most beautiful

chapters of my story.

</p>

<button

onClick={()=>router.push("/gift/templates/heart-of-memories")}

>

↺ Start Again

</button>

</motion.div>

</section>

);

}