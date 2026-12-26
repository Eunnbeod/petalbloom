"use client";

import { useState } from "react";

const effects = [

  {
    id: "sparkles",
    icon: "✨",
    title: "Sparkles",
  },

  {
    id: "hearts",
    icon: "💖",
    title: "Hearts",
  },

  {
    id: "flowers",
    icon: "🌸",
    title: "Flowers",
  },

  {
    id: "stars",
    icon: "⭐",
    title: "Stars",
  },

];

export default function EffectsCard() {

  const [selectedEffect, setSelectedEffect] = useState("sparkles");

  return (

    <div className="customCard">

      <h2>Animations</h2>

      <p className="cardDescription">

        Choose the atmosphere of your bouquet.

      </p>

      <div className="effectsGrid">

        {effects.map((effect) => (

          <button

            key={effect.id}

            className={`effectButton ${
              selectedEffect === effect.id
                ? "activeEffect"
                : ""
            }`}

            onClick={() =>

              setSelectedEffect(effect.id)

            }

          >

            <div>

              {effect.icon}

            </div>

            <span>

              {effect.title}

            </span>

          </button>

        ))}

      </div>

    </div>

  );

}