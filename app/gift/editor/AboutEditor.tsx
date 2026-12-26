"use client";

import "./AboutEditor.css";
import EditorLayout from "./EditorLayout";
import TextInput from "./ui/TextInput";

import { useGiftEditor } from "../context/GiftEditorContext";

export default function AboutEditor() {

    const { gift, setGift } = useGiftEditor();

    return (

        <EditorLayout

            title="About"

            description="Tell us who this gift is for."

            >

            <TextInput

            label="Receiver"

            placeholder="Jessica"

            value={gift.receiver}

            onChange={(v)=>

            setGift({

            ...gift,

            receiver:v,

            })

            }

            />

            <TextInput

            label="Sender"

            placeholder="Bryan"

            value={gift.sender}

            onChange={(v)=>

            setGift({

            ...gift,

            sender:v,

            })

            }

            />

            </EditorLayout>
    );

}