"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useGiftEditor } from "@/app/gift/context/GiftEditorContext";


const templates = [

  {
    id:"heart-of-memories",
    title:"Heart of Memories",
    category:"Love",
    premium:true,
    available:true,
    image:"/templates/heart.jpg",
    description:"Open heartfelt letters before discovering your bouquet.",
    preview:"/gift/templates/heart-of-memories",
    editor:"/gift/edit",
  },

  {
    id:"free",
    title:"Simple Bouquet",
    category:"Free",
    premium:false,
    available:true,
    image:"/templates/free.jpg",
    description:"A simple free digital bouquet.",
    preview:"/gift/preview",
    editor:"/create/free",
  },

  {
    id:"orbit-of-memories",
    title:"Orbit of Memories",
    category:"Love",
    premium:true,
    available:false,
    image:"/templates/orbit.jpg",
    description:"Memories revolve beautifully before blooming.",
    preview:"",
    editor:"/gift/edit",
  }

];

export default function TemplatesPage(){

    const router = useRouter();

    const [search,setSearch]=useState("");

    const [category, setCategory] = useState("All");

    const { gift, setGift } = useGiftEditor();

    const filteredTemplates = templates.filter((template) => {

        const matchSearch =
            template.title
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchCategory =
            category === "All" ||
            template.category === category;

        return matchSearch && matchCategory;

    });

    return(

        <main className="templatesPage">

            <div className="templatesHero">

                <h1>Choose Your Template</h1>

                <p>
                    Find the perfect experience for someone special.
                </p>

                <input

                    placeholder="Search templates..."

                    value={search}

                    onChange={(e)=>setSearch(e.target.value)}

                />

                <div className="categoryButtons">

                    <button onClick={() => setCategory("All")}>
                        All
                    </button>

                    <button onClick={() => setCategory("Love")}>
                        Love
                    </button>

                    <button onClick={() => setCategory("Free")}>
                        Free
                    </button>

                </div>

            </div>

            <div className="templatesGrid">

                {filteredTemplates.map(template=>(

                    <div
                        className="templateCard"
                        key={template.id}
                    >

                        <img src={template.image}/>

                        <span>

                            {template.available

                            ? template.premium

                            ? "Premium"

                            : "Free"

                            : "Coming Soon"}

                        </span>

                        <h2>{template.title}</h2>

                        <p>{template.description}</p>

                        <div className="templateButtons">

                            {template.available && template.preview && (
                                <button
                                    className="previewButton"
                                    onClick={() => router.push(template.preview)}
                                >
                                    Preview
                                </button>
                            )}

                            <button
                                className="useButton"
                                 disabled={!template.available}
                                 onClick={() => {

                                    if (!template.available) return;

                                    if (template.id === "free") {

                                        router.push("/create/free");

                                        return;

                                    }

                                    setGift({

                                        ...gift,

                                        template: template.id,

                                    });

                                    router.push(template.editor);

                                }}
                            >
                                {template.available
                                    ? "Use Template"
                                    : "Coming Soon"}
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </main>

    );

}