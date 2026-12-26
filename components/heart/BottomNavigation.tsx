"use client";

import { useRouter } from "next/navigation";
import {useGift} from "@/context/GiftContext";
import { saveGiftToStorage } from "@/lib/storage";

export default function BottomNavigation() {

    const router = useRouter();

    const {gift} = useGift();

    return (

        <div className="bottomNavigation">

            <button
                className="previewGiftButton"
                onClick={() => {
                    saveGiftToStorage(gift);
                    router.push("/gift/preview");
                }}
            >
                ✨ Preview Experience
            </button>

            <div className="bottomDivider"></div>

            <div className="bottomPrice">

                <span>FREE</span>

            </div>

            <button
                className="continueButton"
                onClick={() => router.push("/donate")}
            >
                Continue →
            </button> 

        </div>

    );

}