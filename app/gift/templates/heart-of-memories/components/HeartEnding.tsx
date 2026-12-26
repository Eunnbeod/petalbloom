"use client";

import "./HeartEnding.css";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function HeartEnding(){

const router = useRouter();

return(

<section className="endingScene">

<img src="/assets/heart/memory-garden-flower2.png" className="endFlower1"/>
<img src="/assets/heart/memory-garden-flower6.png" className="endFlower2"/>
<img src="/assets/heart/pressed-flower2.png" className="endFlower3"/>
<img src="/assets/heart/pressed-flower7.png" className="endFlower4"/>
<img src="/assets/heart/corner-decoration.png" className="endCorner"/>

<motion.h2

className="endingTitle"

initial={{opacity:0,y:20}}

whileInView={{opacity:1,y:0}}

viewport={{once:true}}

>

Every memory deserves
<br/>
a beautiful ending.

</motion.h2>

<motion.button

className="viewBouquetBtn"

whileHover={{
scale:1.05,
y:-4
}}

whileTap={{
scale:.97
}}

onClick={()=>router.push("/gift/templates/heart-of-memories/bouquet")}

>

View Bouquet

</motion.button>

</section>

);

}