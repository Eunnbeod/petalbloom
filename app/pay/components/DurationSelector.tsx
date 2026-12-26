"use client";

import { usePayment } from "../context/PaymentContext";

export default function DurationSelector(){

    const {payment,setPayment}=usePayment();

    const durations=[

        {

            id:"daily",

            title:"24 Hours",

            price:22000,

        },

        {

            id:"weekly",

            title:"7 Days",

            price:38000,

        },

        {

            id:"monthly",

            title:"30 Days",

            price:70000,

        }

    ];

    return(

        <div className="paymentCard">

            <h2>

                Access Duration

            </h2>

            <div className="durationGrid">

                {durations.map((item)=>(

                    <button

                        key={item.id}

                        className={`durationButton ${
                            payment.duration===item.id
                            ? "activeDuration"
                            : ""
                        }`}

                        onClick={()=>{

                            setPayment({

                                ...payment,

                                duration:item.id as any

                            });

                        }}

                    >

                        <h3>

                            {item.title}

                        </h3>

                        <span>

                            Rp {item.price.toLocaleString("id-ID")}

                        </span>

                    </button>

                ))}

            </div>

        </div>

    );

}