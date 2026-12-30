"use client";

import { useRouter } from "next/navigation";
import { templates } from "@/app/gift/templates/templates";
import { useGiftEditor } from "@/app/gift/context/GiftEditorContext";

export default function TemplateSection() {
  const router = useRouter();
  
  const { gift, setGift } = useGiftEditor();

  return (
    <section className="templateSection">

      <h2>Popular Templates</h2>

      <p className="sectionSubtitle">
        Choose a beautiful experience for someone special.
      </p>

      <div className="templateGrid">

        <div
          className="templateCard"
          onClick={() => router.push("/create/free")}
        >

          <img src="/templates/free.jpg" alt="Free Templates" />

          <span className="premiumBadge">FREE</span>

          <h3>Simple Bouquet</h3>

          <p>
            A beautiful digital bouquet with a heartfelt message, completely free. 🌸
          </p>

          <button className="useTemplateBtn">
            Use Template →
          </button>

        </div>

        {templates
          .filter((item) => item.id !== "free")
          .slice(0, 2)
          .map((item) => (

            <div
              key={item.id}
              className="templateCard"
              onClick={() => {

                if (item.comingSoon) return;

                setGift({

                  ...gift,

                  template: item.id,

                });

                router.push("/gift/edit");

              }}
            >

              <img
                src={item.thumbnail}
                alt={item.name}
              />

              {item.comingSoon && (

                <span className="comingSoonBadge">

                  Coming Soon

                </span>

              )}

              {!item.comingSoon && (

                <span className="comingSoonBadge">

                  Premium

                </span>

              )}

              <h3>{item.name}</h3>

              <p>{item.description}</p>

              {!item.comingSoon && (

                
                

                <button className="useTemplateBtn">

                  Use Template →

                </button>

              )}

            </div>

        ))}

      </div>

    </section>
  );
}