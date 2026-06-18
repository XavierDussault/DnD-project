import SkillAdvantage from "~dtos/types/skill-advantage";

 export const getSkillModifierText = (lang:string, skillModifier?: SkillAdvantage) => {
        if (!skillModifier) {
            return null;
        }
        else if (lang === "en") {
            return skillModifier.en;
        } else {
            return skillModifier.fr;
        }
    }
