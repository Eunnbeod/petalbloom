"use client";

import { useRouter } from "next/navigation";
import { getTemplate } from "../templates/registry";

import OpeningFlow from "./components/OpeningFlow";

import { useGiftEditor } from "@/app/gift/context/GiftEditorContext";

export default function OpeningPage() {

    const { gift } = useGiftEditor();

    const router = useRouter();

    const template = getTemplate(gift.template);

    return (

        <OpeningFlow

            gift={gift}

            onComplete={() => {

                router.push(template.route);

            }}

        />

    );

}