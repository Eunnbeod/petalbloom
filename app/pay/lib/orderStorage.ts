import { Order } from "../types";

const KEY="petalbloom_orders";

export function saveOrder(order:Order){

    const data=getOrders();

    data.push(order);

    localStorage.setItem(

        KEY,

        JSON.stringify(data)

    );

}

export function getOrders():Order[]{

    if(typeof window==="undefined")

        return[];

    const raw=

        localStorage.getItem(KEY);

    if(!raw)

        return[];

    return JSON.parse(raw);

}

export function getOrderById(

    id:string

){

    return getOrders()

        .find(

            o=>o.id===id

        );

}

export function updateOrder(

    order:Order

){

    const data=getOrders();

    const index=data.findIndex(

        o=>o.id===order.id

    );

    if(index!==-1){

        data[index]=order;

        localStorage.setItem(

            KEY,

            JSON.stringify(data)

        );

    }

}

export function getOrderByToken(token: string) {

    return getOrders().find(

        order => order.giftToken === token

    );

}