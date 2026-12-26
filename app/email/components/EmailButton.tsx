type Props = {

    title: string;

    url: string;

};

export default function EmailButton({

    title,

    url,

}: Props){

    return(

        <a

            href={url}

            style={{

                display:"inline-block",

                marginTop:"32px",

                padding:"16px 32px",

                background:"#EC6F9D",

                color:"#fff",

                borderRadius:"18px",

                textDecoration:"none",

                fontWeight:700,

            }}

        >

            {title}

        </a>

    );

}