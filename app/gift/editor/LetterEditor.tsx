"use client";

import EditorLayout from "./EditorLayout";
import TextInput from "./ui/TextInput";
import TextArea from "./ui/TextArea";

import { useGiftEditor } from "../context/GiftEditorContext";

export default function LetterEditor() {

    const { gift, setGift } = useGiftEditor();

    const maxTitle = 40;
    const maxMessage = 350;

    return (

        <EditorLayout
            title="Letter"
            description="Write a heartfelt message."
        >

            <TextInput
                label="Letter Title"
                placeholder="To My Favorite Person"
                value={gift.letter.title}
                maxLength={maxTitle}
                onChange={(v)=>

                    setGift({

                        ...gift,

                        letter:{

                            ...gift.letter,

                            title:v,

                        }

                    })

                }

            />

            <p className="characterCount">

                {gift.letter.title.length}/{maxTitle}

            </p>

            <TextArea
                label="Letter"
                placeholder="Write your message..."
                rows={8}
                maxLength={maxMessage}
                value={gift.letter.message}
                onChange={(v)=>

                    setGift({

                        ...gift,

                        letter:{

                            ...gift.letter,

                            message:v,

                        }

                    })

                }

            />

            <p
                className={`characterCount ${
                    gift.letter.message.length > 300
                        ? "warning"
                        : ""
                }`}
            >

                {gift.letter.message.length}/{maxMessage}

            </p>

        </EditorLayout>

    );

}