export const templateRegistry = {

    "heart-of-memories": {
        route: "/gift/templates/heart-of-memories",
        title: "Heart of Memories",
    },

    "orbit-of-memories": {
        route: "/gift/templates/orbit-of-memories",
        title: "Orbit of Memories",
    },

    "little-museum": {
        route: "/gift/templates/little-museum",
        title: "The Little Museum",
    },

};

export function getTemplate(template: string){

    return (

        templateRegistry[
            template as keyof typeof templateRegistry
        ] ||

        templateRegistry["heart-of-memories"]

    );

}