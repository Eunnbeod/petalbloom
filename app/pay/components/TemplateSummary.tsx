"use client";

import { useGiftEditor } from "@/app/gift/context/GiftEditorContext";

export default function TemplateSummary() {

    const { gift } = useGiftEditor();

    return (

        <div className="paymentCard">

            <div className="paymentTemplate">

                <img

                    src={`/templates/${gift.template}.jpg`}

                    alt={gift.template}

                />

                <div>

                    <span className="paymentLabel">

                        Selected Template

                    </span>

                    <h2>

                        {gift.template
                            .replaceAll("-", " ")
                            .replace(/\b\w/g, c => c.toUpperCase())}

                    </h2>

                    <p>

                        Premium Digital Experience

                    </p>

                </div>

            </div>

        </div>

    );

}