"use client";

import "./BouquetCard.css";

type Props = {

    id:number;

    selected:boolean;

    onClick:()=>void;

};

export default function BouquetCard({

    id,

    selected,

    onClick,

}:Props){

    return(

        <div

            className={`bouquetCard ${selected ? "active" : ""}`}

            onClick={onClick}

        >

            <img

                src={`/bouquets/bouquet${id}.png`}

                alt={`Bouquet ${id}`}

            />

            <div className="bouquetLabel">

                Bouquet {id}

            </div>

            {selected && (

                <div className="selectedBadge">

                    ✓

                </div>

            )}

        </div>

    );

}