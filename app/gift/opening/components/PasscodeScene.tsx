"use client";

import { useState } from "react";


type PasscodeSceneProps = {
  requirePasscode: boolean;
  correctPasscode?: string;
  onSuccess: () => void;
};

export default function PasscodeScene({
  requirePasscode,
  correctPasscode,
  onSuccess,
}: PasscodeSceneProps) {

  const [pin, setPin] = useState("");

  if (!requirePasscode) {
    onSuccess();
    return null;
  }

  function pressNumber(number: string) {

        if (pin.length >= 4) return;

        const next = pin + number;

        setPin(next);

        if (next.length === 4) {

            if (next === correctPasscode) {

                setTimeout(() => {

                    onSuccess();

                }, 250);

            } else {

                setTimeout(() => {

                    setPin("");

                }, 350);

            }

        }

    }
  function removeNumber(){

    setPin(pin.slice(0,-1));

  }

  return(

    <div className="passcodeScene">

      <div className="passcodeCard">

        <div className="lockIcon">🔒</div>

        <h1>This Gift is Protected</h1>

        <p>
          Enter the PIN to continue
        </p>

        <div className="pinDots">

          {[0,1,2,3].map((i)=>(

            <div
              key={i}
              className={
                i < pin.length
                ? "pinDot active"
                : "pinDot"
              }
            />

          ))}

        </div>

        <div className="pinPad">

          {[1,2,3,4,5,6,7,8,9].map((n)=>(

            <button
              key={n}
              onClick={()=>pressNumber(String(n))}
            >
              {n}
            </button>

          ))}

          <div />

          <button
            onClick={()=>pressNumber("0")}
          >
            0
          </button>

          <button
            onClick={removeNumber}
          >
            ⌫
          </button>

        </div>

      </div>

    </div>

  );

}