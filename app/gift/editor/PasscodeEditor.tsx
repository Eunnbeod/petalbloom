"use client";

import EditorLayout from "./EditorLayout";
import TextInput from "./ui/TextInput";
import { useState } from "react";
import "./PasscodeEditor.css";

import { useGiftEditor } from "../context/GiftEditorContext";

export default function PasscodeEditor() {

    const { gift, setGift } = useGiftEditor();

    const [showPassword,setShowPassword]=useState(false);

    return (

        <EditorLayout

            title="Passcode"

            description="Protect your gift with a secret code."

        >

            <div className="passcodeField">

                <label>

                    Passcode

                </label>

                <div className="passcodeInput">

                    <input

                        type={showPassword ? "text" : "password"}

                        placeholder="1234"

                        maxLength={4}

                        value={gift.passcode.code}

                        onChange={(e)=>{

                            const value=e.target.value.replace(/\D/g,"");

                            setGift({

                                ...gift,

                                passcode:{
                                    ...gift.passcode,
                                    code:value,
                                },

                            });

                        }}

                    />

                    <button

                        type="button"

                        onClick={()=>setShowPassword(!showPassword)}

                    >

                        {showPassword ? "🙈" : "👁"}

                    </button>

                </div>

                <p>

                    Only 4 digits are allowed.

                </p>

            </div>
        </EditorLayout>

    );

}