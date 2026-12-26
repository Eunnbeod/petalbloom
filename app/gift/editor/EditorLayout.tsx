"use client";

import "./EditorLayout.css";

type Props = {

    title: string;

    description?: string;

    children: React.ReactNode;

};

export default function EditorLayout({

    title,

    description,

    children,

}: Props) {

    return (

        <div className="editorCard">

            <div className="editorHeader">

                <h2>{title}</h2>

                {description && (

                    <p>{description}</p>

                )}

            </div>

            <div className="editorBody">

                {children}

            </div>

        </div>

    );

}