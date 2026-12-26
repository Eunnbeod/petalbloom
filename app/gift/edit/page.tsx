"use client";

import "./test-editor.css";

import { useGiftEditor } from "../context/GiftEditorContext";
import { getTemplateConfig } from "./config";
import { editorRegistry } from "./registry";

import ActionButtons from "../editor/ActionButtons";

export default function EditPage() {

    const { gift } = useGiftEditor();

    const config = getTemplateConfig(gift.template);

    return (
        <main className="editorPage">

            <div className="editorContainer">

                {config.cards.map((card) => {

                    const Component =
                        editorRegistry[
                            card as keyof typeof editorRegistry
                        ];

                    if (!Component) return null;

                    return <Component key={card} />;

                })}

                <ActionButtons/>

            </div>

        </main>

    );

}