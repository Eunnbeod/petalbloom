"use client";

import { useState } from "react";

import LoadingScene from "./LoadingScene";
import FlowerCurtain from "./FlowerCurtain";
import PasscodeScene from "./PasscodeScene";
import IntroScene from "./IntroScene";
import GiftOpeningScene from "./GiftOpeningScene";
import "../opening.css";

import type { GiftData } from "@/app/gift/context/GiftEditorContext";

type OpeningFlowProps = {

    gift: GiftData;

    onComplete: () => void;

};

export default function OpeningFlow({

    gift,

    onComplete,

}: OpeningFlowProps) {

    const [scene, setScene] = useState<
        "loading"
        | "curtain"
        | "passcode"
        | "intro"
        | "gift"
    >("loading");

    return (

        <>

            {scene === "loading" && (

                <LoadingScene

                    onComplete={() =>
                        setScene("curtain")
                    }

                />

            )}

            {scene === "curtain" && (

                <FlowerCurtain

                    onComplete={() =>
                        setScene("passcode")
                    }

                />

            )}

            {scene === "passcode" && (

                <PasscodeScene

                    requirePasscode={true}

                    correctPasscode={
                        gift.passcode.code
                    }

                    onSuccess={() =>
                        setScene("intro")
                    }

                />

            )}

            {scene === "intro" && (

                <IntroScene

                    receiver={gift.receiver}

                    sender={gift.sender}

                    onContinue={() =>
                        setScene("gift")
                    }

                />

            )}

            {scene === "gift" && (

                <GiftOpeningScene

                    onComplete={onComplete}

                />

            )}

        </>

    );

}