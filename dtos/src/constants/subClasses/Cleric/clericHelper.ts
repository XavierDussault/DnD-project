import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";
import { DamageType } from "~dtos/enums/damage-type";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { getClassLevel } from "~dtos/constants/utils/classes-utils";
import { ClassFeature } from "~dtos/types/character-class.type";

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
  damageType: DamageType,
  damageTextEn: string,
  damageTextFr: string,
): ClassFeature {
  return {
    name: SubClassFeatureName.DIVINE_STRIKE,
    levels: [8],
    actionGrants: [
      {
        kind: "attack-modifier",
        nameEn: "Divine Strike",
        nameFr: "Frappe divine",
        appliesToAttackKind: "any",
        bonusDamage(character) {
          return {
            type: damageType,
            value: {
              amount: getClassLevel(character, ClassName.CLERIC) >= 14 ? 2 : 1,
              dieValue: 8,
            },
          };
        },
        oncePerTurn: true,
        actionTime: TimeUnit.ACTION,
        shortDescriptionEn: `You can use your Divine Strike to deal ${damageTextEn} damage.`,
        shortDescriptionFr: `Vous pouvez utiliser votre Frappe divine pour infliger des dégâts de ${damageTextFr}.`,
        isGranted: true,
      },
    ],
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

export function getPotentSpellCastingFeature(): ClassFeature {
  return {
    name: SubClassFeatureName.POTENT_SPELLCASTING,
    levels: [8],
    spellModifiers: [
      {
        className: ClassName.CLERIC,
        spellLevel: 0,
        damageAbility: Ability.WISDOM,
      },
    ],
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
