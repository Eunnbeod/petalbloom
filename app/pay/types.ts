export type AccessDuration =

    | "daily"

    | "weekly"

    | "monthly";

export type QRStyle =

    | "classic"

    | "heart";

export interface PaymentData {

    template: string;

    duration: AccessDuration;

    voucher: string;

    discount: number;

    buyer: {

        fullName: string;

        email: string;

        phone: string;

    };

    qr: {

        style: QRStyle;

        color: string;

    };

}

export interface PriceSummary {

    subtotal: number;

    discount: number;

    qrFee: number;

    total: number;

}

export interface Order {

    id: string;

    gift: any;

    payment: PaymentData;

    price: PriceSummary;

    status:

        | "pending"

        | "paid"

        | "expired"

        | "cancelled";

    createdAt: string;

    expiresAt: string;

    giftToken: string;

    giftLink: string;

    opened: boolean;

}