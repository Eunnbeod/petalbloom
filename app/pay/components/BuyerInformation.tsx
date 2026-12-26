"use client";

import { usePayment } from "../context/PaymentContext";

export default function BuyerInformation(){

    const {payment,setPayment}=usePayment();

    return(

        <div className="paymentCard">

            <h2>

                Buyer Information

            </h2>

            <p className="paymentDescription">

                Your gift link will be sent here after payment.

            </p>

            <input

                className="paymentInput"

                placeholder="Full Name"

                value={payment.buyer.fullName}

                onChange={(e)=>

                    setPayment({

                        ...payment,

                        buyer:{

                            ...payment.buyer,

                            fullName:e.target.value

                        }

                    })

                }

            />

            <input

                className="paymentInput"

                placeholder="Email"

                value={payment.buyer.email}

                onChange={(e)=>

                    setPayment({

                        ...payment,

                        buyer:{

                            ...payment.buyer,

                            email:e.target.value

                        }

                    })

                }

            />

            <input

                className="paymentInput"

                placeholder="WhatsApp Number"

                value={payment.buyer.phone}

                onChange={(e)=>

                    setPayment({

                        ...payment,

                        buyer:{

                            ...payment.buyer,

                            phone:e.target.value

                        }

                    })

                }

            />

        </div>

    );

}