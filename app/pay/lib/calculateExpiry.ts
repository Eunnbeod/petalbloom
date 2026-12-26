import { PaymentData } from "../types";

export type ExpiryResult={

    createdAt:Date;

    expiresAt:Date;

};

export function calculateExpiry(payment:PaymentData):ExpiryResult{

    const createdAt=new Date();

    const expiresAt=new Date(createdAt);

    switch(payment.duration){

        case "daily":

            expiresAt.setDate(

                expiresAt.getDate()+1

            );

            break;

        case "weekly":

            expiresAt.setDate(

                expiresAt.getDate()+7

            );

            break;

        case "monthly":

            expiresAt.setMonth(

                expiresAt.getMonth()+1

            );

            break;

    }

    return{

        createdAt,

        expiresAt,

    };

}