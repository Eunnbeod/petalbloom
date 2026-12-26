type Props = {

    children: React.ReactNode;

};

export default function EmailLayout({

    children,

}: Props){

    return(

        <div
            style={{

                background:"#FFF7FA",

                padding:"40px",

                fontFamily:"Arial, sans-serif",

            }}
        >

            <div
                style={{

                    maxWidth:"640px",

                    margin:"0 auto",

                    background:"#fff",

                    borderRadius:"28px",

                    padding:"40px",

                }}
            >

                {children}

            </div>

        </div>

    );

}