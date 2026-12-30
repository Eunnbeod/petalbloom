export type TemplateData = {

  id: string;

  name: string;

  description: string;

  thumbnail: string;

  category: string;

  comingSoon: boolean;

};

export const templates: TemplateData[] = [

  {
    id: "heart-of-memories",
    name: "Heart of Memories",
    description: "A romantic bouquet filled with memories, gathered from timeless feelings.",
    thumbnail: "/templates/heart-of-memories/cover.png",
    category: "Love",
    comingSoon: false,
  },

  {
    id: "orbit-of-memories",
    name: "Orbit of Memories",
    description: "A space-themed memory bouquet.",
    thumbnail: "/templates/orbit-of-memories/cover.png",
    category: "Love",
    comingSoon: true,
  },

  {
    id: "little-museum",
    name: "The Little Museum",
    description: "A nostalgic museum of your memories.",
    thumbnail: "/templates/little-museum/cover.png",
    category: "Friendship",
    comingSoon: true,
  },

];