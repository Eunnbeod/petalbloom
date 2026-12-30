"use client";

import { createContext, useContext, useEffect, useState } from "react";


export type GiftData = {

    template: string;

    passcode: {
        code:string,
        hint:string;
    }

    sender: string;

    receiver: string;

    welcome: {

        title: string;
        subtitle: string;

    };

    letter: {

        title: string;
        message: string;

    };

    polaroids:{

        image1:string;
        image2:string;
        image3:string;


    };

    heart:{

        names:string;
        message:string;

    };

    spotify:{

        title:string;
        artist:string;
        link:string;
        cover:string;

    };

    bouquet:{

        id:number;
        image:string;

    };

};

const defaultGift: GiftData = {

    template:"heart-of-memories",

    passcode:{
        code:"1234",
        hint:"",
    },

    sender:"Emma",

    receiver:"Bryan",

    welcome:{

        title:"Some memories are meant to stay forever.",

        subtitle:"Keep scrolling, every page hides another memory."

    },

    letter:{

        title:"For You",

        message:"Thank you for being part of my happiest memories."

    },

    polaroids:{

        image1:"",

        image2:"",

        image3:"",


    },

    heart:{

        names:"Emma & Bryan",

        message:"Some hearts meet only once, but remember forever."

    },

    spotify:{

        title:"Blue",

        artist:"Yung Kai",

        link:"",

        cover:"",

    },

    bouquet:{

        id:1,

        image:"/bouquets/bouquet1.png",

    }

};

const STORAGE_KEY = "petalbloom-editor";

type GiftContextType={

    gift:GiftData;

    setGift:React.Dispatch<React.SetStateAction<GiftData>>;

    updateGift:(data:any)=>void;

};

const GiftContext=createContext<GiftContextType | null>(null);

export function GiftEditorProvider({

    children,

}:{

    children:React.ReactNode;

}){

    const [gift, setGift] = useState<GiftData>(defaultGift);

    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {

    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {

        try {

            setGift(JSON.parse(saved));

        } catch {

            localStorage.removeItem(STORAGE_KEY);

        }

    }

}, []);

    useEffect(() => {

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(gift)

    );

}, [gift]);

    const updateGift = (data:any)=>{

    setGift((prev)=>({

        ...prev,

        ...data

    }));

    };

    return(

        <GiftContext.Provider value={{gift,setGift,updateGift}}>

            {children}

        </GiftContext.Provider>

    );

}

export function useGiftEditor(){

    const context=useContext(GiftContext);

    if(!context){

        throw new Error("GiftEditorProvider missing");

    }

    return context;

}