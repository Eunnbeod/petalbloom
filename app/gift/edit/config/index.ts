import heartConfig from "./heart";
import orbitConfig from "./orbit";
import museumConfig from "./museum";

export const templateConfigs = {

    "heart-of-memories": heartConfig,

    "orbit-of-memories": orbitConfig,

    "little-museum": museumConfig,

};

export function getTemplateConfig(template: string) {

    return (

        templateConfigs[template as keyof typeof templateConfigs] ||

        heartConfig

    );

}