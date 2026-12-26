"use client";

import "./ImageUpload.css";

import { useGiftEditor } from "../../context/GiftEditorContext";

type Props={

title:string;

slot:string;

};

export default function ImageUpload({

title,

slot,

}:Props){

const {gift,setGift}=useGiftEditor();

const value=(gift.polaroids as any)[slot];

function handleUpload(

e:React.ChangeEvent<HTMLInputElement>

){

const file=e.target.files?.[0];

if(!file) return;

const reader=new FileReader();

reader.onload=()=>{

setGift({

...gift,

polaroids:{

...gift.polaroids,

[slot]:reader.result,

}

});

};

reader.readAsDataURL(file);

}

return(

<div className="imageUpload">

<label className="uploadBox">

<input

type="file"

accept="image/*"

onChange={handleUpload}

hidden

/>

{value ? (

    <>

        <img

            src={value}

            alt={title}

        />

        <div className="uploadOverlay">

            <span>

                ↻ Change Photo

            </span>

        </div>

    </>

) : (

    <div className="uploadPlaceholder">

        <div className="plus">

            +

        </div>

        <span>{title}</span>

    </div>

)}



</label>

</div>

);

}