"use client";

import "./SpotifyEditor.css";

import EditorLayout from "./EditorLayout";
import TextInput from "./ui/TextInput";

import { useGiftEditor } from "../context/GiftEditorContext";

export default function SpotifyEditor(){

    const {gift,setGift}=useGiftEditor();

    return(

        <EditorLayout

            title="Spotify"

            description="Share a meaningful song."

        >

            <TextInput

                label="Spotify Link"

                placeholder="https://open.spotify.com/track/..."

                value={gift.spotify.link}

                onChange={(v)=>{

                    setGift({

                        ...gift,

                        spotify:{

                            ...gift.spotify,

                            link:v,

                        }

                    });

                }}

            />

            <TextInput

                label="Song Title"

                placeholder="Until I Found You"

                value={gift.spotify.title}

                onChange={(v)=>{

                    setGift({

                        ...gift,

                        spotify:{

                            ...gift.spotify,

                            title:v,

                        }

                    });

                }}

            />

            <TextInput

                label="Artist"

                placeholder="Stephen Sanchez"

                value={gift.spotify.artist}

                onChange={(v) => {

                    let embedLink = v.trim();

                    if (
                        embedLink.includes("open.spotify.com/track/")
                    ) {

                        const id = embedLink
                            .split("/track/")[1]
                            ?.split("?")[0];

                        embedLink =
                            `https://open.spotify.com/embed/track/${id}`;

                    }

                    setGift({

                        ...gift,

                        spotify:{

                            ...gift.spotify,

                            link:embedLink,

                        }

                    });

                }}
            />

            <div className="spotifyPreview">

                <div className="spotifyCover">

                    {gift.spotify.cover ? (

                        <img

                            src={gift.spotify.cover}

                            alt="cover"

                        />

                    ) : (

                        "♪"

                    )}

                </div>

                <div className="spotifyInfo">

                    <h3>

                        {gift.spotify.title || "Song Title"}

                    </h3>

                    <p>

                        {gift.spotify.artist || "Artist"}

                    </p>

                </div>

            </div>

        </EditorLayout>

    );

}