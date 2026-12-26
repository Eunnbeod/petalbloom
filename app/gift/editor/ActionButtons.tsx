"use client";

import { templates } from "@/data/template";
import "./ActionButtons.css";
import { useGiftEditor } from "../context/GiftEditorContext";

import { useRouter } from "next/navigation";



export default function ActionButtons(){

    const { gift } = useGiftEditor();

    const router=useRouter();

    return(

        <div className="actionButtons">

            <div

                className="actionCard"

                onClick={()=>router.push("/gift/opening")}

            >

                <div>

                    <h3>

                        Preview Your Gift

                    </h3>

                    <p>

                        See exactly how your bouquet looks.

                    </p>

                </div>

                <span>

                    →

                </span>

            </div>

            <div

                className="actionCard payment"

                onClick={()=>router.push("/pay")}

            >

                <div>

                    <h3>

                        Continue to Payment

                    </h3>

                    <p>

                        Secure checkout and generate your gift.

                    </p>

                </div>

                <span>

                    →

                </span>

            </div>

        </div>

    );

}