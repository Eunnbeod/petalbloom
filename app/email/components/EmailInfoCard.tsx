type Props = {

    label: string;

    value: string;

};

export default function EmailInfoCard({

    label,

    value,

}: Props){

    return(

        <div
            style={{

                display:"flex",

                justifyContent:"space-between",

                padding:"14px 0",

                borderBottom:"1px solid #F4E4EB",

            }}
        >

            <span>{label}</span>

            <strong>{value}</strong>

        </div>

    );

}