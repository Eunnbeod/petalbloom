"use client";

import "./heart.css";

import HeartWelcome from "./components/HeartWelcome";
import HeartPolaroid from "./components/HeartPolaroid";
import HeartHeart from "./components/HeartHeart";
import HeartMusic from "./components/HeartMusic";
import HeartEnding from "./components/HeartEnding";
import HeartEnvelope from "./components/HeartEnvelope";

import type { GiftData } from "@/app/gift/context/GiftEditorContext";

type Props = {

    gift?: GiftData;

};

export default function HeartOfMemories({

    gift,

}: Props){

    return(

        <main className="heartContainer">

            <HeartWelcome />

            <HeartEnvelope gift={gift}/>

            <HeartPolaroid gift={gift}/>

            <HeartHeart />

            <HeartMusic gift={gift}/>

            <HeartEnding />

        </main>

    );

}