import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";

function getDivineStrikeDescription(
  damageTyeDescription: string,
  lang: "en" | "fr" = "en",
) {
  if (lang === "en") {
    return `At 8th level, you gain the ability to infuse your weapon strikes with divine energy. Once on each of your turns when you hit a creature with a weapon attack, you can cause the attack to deal an extra 1d8 ${damageTyeDescription} to the target. When you reach 14th level, the extra damage increases to 2d8.`;
  }
  return `Au niveau 8, vous gagnez la capacité d'imprégner vos coups d'armes d'énergie divine. Une fois par tour, lorsque vous touchez une créature avec une attaque d'arme, vous pouvez infliger 1d8 dégâts ${damageTyeDescription} à la cible. Au niveau 14, ces dégâts supplémentaires passent à 2d8.`;
}

export function getDivineStrikeFeature(
  damageTextEn: string,
  damageTextFr: string,
) {
  return {
    name: SubClassFeatureName.DIVINE_STRIKE,
    levels: [8],
    descriptionEn: {
      paragraphs: [
        {
          content: [getDivineStrikeDescription(damageTextEn)],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [getDivineStrikeDescription(damageTextFr, "fr")],
        },
      ],
    },
  };
}

export function getPotentSpellCastingFeature() {
  return {
    name: SubClassFeatureName.POTENT_SPELLCASTING,
    levels: [8],
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "Starting at 8th level, you add your Wisdom modifier to the damage you deal with any cleric cantrip.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "À partir du niveau 8, vous ajoutez votre modificateur de Sagesse aux dégâts que vous infligez avec n'importe quel tour de magie de Clerc.",
          ],
        },
      ],
    },
  };
}
