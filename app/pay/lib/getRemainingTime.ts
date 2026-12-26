export function getRemainingTime(

    expiresAt:Date

){

    const now=new Date();

    const diff=

        expiresAt.getTime()

        -

        now.getTime();

    if(diff<=0){

        return "Expired";

    }

    const days=Math.floor(

        diff/

        (1000*60*60*24)

    );

    const hours=Math.floor(

        (

            diff%

            (1000*60*60*24)

        )

        /

        (1000*60*60)

    );

    if(days>0){

        return `${days} day ${hours} hour`;

    }

    return `${hours} hour`;

}