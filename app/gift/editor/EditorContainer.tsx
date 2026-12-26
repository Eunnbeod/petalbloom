"use client";

import "./EditorContainer.css";

type Props = {
    children: React.ReactNode;
};

export default function EditorContainer({ children }: Props) {

    return (

        <div className="editorContainer">

            {children}

        </div>

    );

}