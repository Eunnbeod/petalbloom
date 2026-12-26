"use client";

import EditorLayout from "./EditorLayout";
import ImageUpload from "./ui/ImageUpload";

import { useGiftEditor } from "../context/GiftEditorContext";

export default function PhotoEditor() {

    const { gift, setGift } = useGiftEditor();

    const slots = [
    "image1",
    "image2",
    "image3",
    ];

    return (

        <EditorLayout

            title="Photos"

            description="Upload your favorite memories."

        >

            <div className="photoGrid">

                {slots.map((slot,index)=>(

                    <ImageUpload

                        key={slot}

                        title={`Photo ${index+1}`}

                        slot={slot}

                    />

                ))}

            </div>
        </EditorLayout>

    );

}