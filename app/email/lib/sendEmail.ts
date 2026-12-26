import { EmailPayload } from "../types";

import { emailFactory } from "./emailFactory";

export async function sendEmail(

    payload: EmailPayload

){

    const html = emailFactory(payload);

    console.log(html);

}