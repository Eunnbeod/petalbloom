"use client";

import EditorLayout from "./EditorLayout";
import BouquetCard from "./ui/BouquetCard";

import "./BouquetEditor.css";

import { useGiftEditor } from "../context/GiftEditorContext";

export default function BouquetEditor(){

    const {gift,setGift}=useGiftEditor();

    const bouquets=Array.from({length:12},(_,i)=>i+1);

    return(

        <EditorLayout

            title="Bouquet"

            description="Choose your favorite bouquet."

        >

            <div className="bouquetGrid">

                {bouquets.map((id)=>(

                    <BouquetCard

                        key={id}

                        id={id}

                        selected={gift.bouquet.id===id}

                        onClick={()=>{

                            setGift({

                                ...gift,

                                bouquet:{
                                    id,

                                    image:`/bouquets/bouquet${id}.png`
                                }

                            });

                        }}

                    />

                ))}

            </div>

        </EditorLayout>

    );

}