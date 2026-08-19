import {
  BREWER_SUPPLIES,
  MASON_TOOLS,
  SMITH_TOOLS,
} from "~dtos/constants/equipment/tool";
import { Character } from "~dtos/dto/character-dto";
import { Damage } from "~dtos/dto/damage";
import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassName } from "~dtos/enums/class-name";
import { Condition } from "~dtos/enums/conditions";
import { DamageType } from "~dtos/enums/damage-type";
import { DRACONIC_ANCESTRIES } from "~dtos/enums/draconic-ancestry/draconicAncestry";
import { WeaponGroupName } from "~dtos/enums/equipment/weapon-classification";
import { CHOOSABLE_LANGUAGES } from "~dtos/enums/languages/languages";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { ActionGrant } from "~dtos/types/action-grant";
import { SpeciesFeature } from "~dtos/types/species.type";
import {
  getActionGrantsForChosenOptions,
  getChosenOptions,
} from "~dtos/utils/commonUtils";
import {
  createDescriptionTable,
  createUnorderedListDescription,
} from "~dtos/utils/descriptionsUtils";
import {
  filterPreciseLevelsSpells,
  filterSpellClass,
} from "~dtos/utils/spellsUtils";
import { FEATS_2014 } from "../feats-2014";
import { SKILLS as ALL_SKILLS, INTIMIDATION, PERCEPTION } from "../skills";
import { SpellName } from "../spells/basic-rules-2014/spell-name";
import { ALL_SPELLS } from "../spells/spell";
import { getFeatOptions } from "../utils/common-choice-utils";

const getDamageDiceByLevel = (
  characterLevel: number,
  damageType: DamageType,
): Damage => {
  let damageDie = "";
  if (characterLevel >= 16) {
    damageDie = "6d6";
  } else if (characterLevel >= 11) {
    damageDie = "5d6";
  } else if (characterLevel >= 6) {
    damageDie = "3d6";
  } else {
    damageDie = "2d6";
  }
  const [amount, dieValue] = damageDie.split("d");
  return {
    type: damageType,
    value: {
      amount: Number.parseInt(amount, 10),
      dieValue: Number.parseInt(dieValue, 10),
    },
  };
};

const getDraconicAncestryActionGrants = (): ActionGrant[] =>
  DRACONIC_ANCESTRIES.map((ancestry) => ({
    kind: "save-effect" as const,
    actionTime: TimeUnit.ACTION,
    nameEn: `Breath Weapon (${ancestry.color})`,
    nameFr: `Souffle (${ancestry.colorFr})`,
    shortDescriptionEn: `You exhale destructive energy in a ${ancestry.breathWeapon.type} of ${ancestry.breathWeapon.distance} feet. Each creature in that area makes a ${ancestry.breathWeapon.save} saving throw, taking ${ancestry.damageType} damage on a failed save, or half as much on a success.`,
    shortDescriptionFr: `Vous exhalez une énergie destructrice dans un(e) ${ancestry.breathWeapon.shapeNameFr} de ${ancestry.breathWeapon.distance} pieds. Chaque créature dans la zone effectue un jet de sauvegarde de ${ancestry.breathWeapon.saveFr}, subissant des dégâts ${ancestry.damageTypeFr} en cas d'échec, ou la moitié en cas de réussite.`,
    saveEffect: {
      saveAbility: ancestry.breathWeapon.save,
      damageDice: (level: number) =>
        getDamageDiceByLevel(level, ancestry.damageType),
      areaShape: ancestry.breathWeapon.type,
      areaSize: ancestry.breathWeapon.distance,
      halfDamageOnSave: true,
    },
    isGranted: (character: Character) =>
      getChosenOptions(character, SpeciesFeatureName.DRACONIC_ANCESTRY).has(
        ancestry.color,
      ),
  }));

export const DWARVEN_RESILIENCE: SpeciesFeature = {
  name: SpeciesFeatureName.DWARVEN_RESILIENCE,
  conditionAdvantage: [
    {
      name: Condition.POISONED,
      en: "against being poisoned",
      fr: "contre le poison",
    },
  ],
  damageResistance: [{ type: DamageType.POISON }],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have advantage on saving throws against poison, and you have resistance against poison damage.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous bénéficiez d'un avantage aux jets de sauvegarde contre le poison et d'une résistance aux dégâts de poison.",
        ],
      },
    ],
  },
};

export const DWARVEN_COMBAT_TRAINING: SpeciesFeature = {
  name: SpeciesFeatureName.DWARVEN_COMBAT_TRAINING,
  weapons: {
    proficiencie: [
      WeaponGroupName.BATTLEAXE,
      WeaponGroupName.HANDAXE,
      WeaponGroupName.LIGHT_HAMMER,
      WeaponGroupName.WARHAMMER,
    ],
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have proficiency with the battleaxe, handaxe, light hammer, and warhammer.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous maîtrisez la hache d'armes, la hachette, le marteau léger et le marteau de guerre.",
        ],
      },
    ],
  },
};

export const TOOL_PROFICIENCY: SpeciesFeature = {
  name: SpeciesFeatureName.TOOL_PROFICIENCY,
  tools: {
    proficiencie: [],
    options: {
      isInfinite: false,
      section: "species",
      options: [SMITH_TOOLS, BREWER_SUPPLIES, MASON_TOOLS].map((tool) => ({
        text: tool.name,
        value: tool.name,
      })),
      type: "tools",
      upgrades: { times: 1 },
    },
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You gain proficiency with the artisan's tools of your choice: smith's tools, brewer's supplies, or mason's tools.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous maîtrisez les outils d'artisan de votre choix : outils de forgeron, de brasseur ou de maçon.",
        ],
      },
    ],
  },
};

export const STONECUNNING: SpeciesFeature = {
  name: SpeciesFeatureName.STONECUNNING,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Whenever you make an Intelligence (History) check related to the origin of stonework, you are considered proficient in the History skill and add double your proficiency bonus to the check, instead of your normal proficiency bonus.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Chaque fois que vous effectuez un test d'Intelligence (Histoire) lié à l'origine du travail de la pierre, vous êtes considéré comme maîtrisant dans l'habileté Histoire et ajoutez le double de votre bonus de maîtrise à ce test, au lieu de votre bonus de maîtrise normal.",
        ],
      },
    ],
  },
};

export const DWARVEN_TOUGHNESS: SpeciesFeature = {
  name: SpeciesFeatureName.DWARVEN_TOUGHNESS,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Your hit point maximum increases by 1, and it increases by 1 every time you gain a level.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Votre maximum de points de vie augmente de 1, et ce, à chaque niveau gagné.",
        ],
      },
    ],
  },
};

export const DWARVEN_ARMOR_TRAINING: SpeciesFeature = {
  name: SpeciesFeatureName.DWARVEN_ARMOR_TRAINING,
  armor: { proficiencie: [ArmorType.LIGHT, ArmorType.MEDIUM] },
  descriptionEn: {
    paragraphs: [
      {
        content: ["You have proficiency with light and medium armor."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: ["Vous maîtrisez les armures légères et moyenne."],
      },
    ],
  },
};

export const FEY_ANCESTRY: SpeciesFeature = {
  name: SpeciesFeatureName.FEY_ANCESTRY,
  conditionAdvantage: [
    {
      name: Condition.CHARMED,
      en: "against being charmed",
      fr: "contre le charme",
    },
  ],
  magicalSleepImmunity: true,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have advantage on saving throws against being charmed, and magic can't put you to sleep.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous bénéficiez d'un avantage aux jets de sauvegarde contre le charme, et la magie ne peut pas vous endormir.",
        ],
      },
    ],
  },
};

export const TRANCE: SpeciesFeature = {
  name: SpeciesFeatureName.TRANCE,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          'Elves do not sleep. Instead they meditate deeply, remaining semi-conscious, for 4 hours a day. The Common word for this meditation is "trance." While meditating, you dream after a fashion; such dreams are actually mental exercises that have become reflexive after years of practice. After resting in this way, you gain the same benefit a human would from 8 hours of sleep.',
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les elfes ne dorment pas. Ils méditent profondément, semi-conscients, 4 heures par jour. Le terme courant pour cette méditation est « transe ». En méditant, on rêve d'une certaine manière ; ces rêves sont en fait des exercices mentaux devenus réflexifs après des années de pratique. Après ce repos, on bénéficie des mêmes bienfaits qu'un humain avec 8 heures de sommeil.",
        ],
      },
    ],
  },
};

export const KEEN_SENSES: SpeciesFeature = {
  name: SpeciesFeatureName.KEEN_SENSES,
  skills: { proficiencie: [PERCEPTION] },
  descriptionEn: {
    paragraphs: [
      {
        content: ["You have proficiency in the Perception skill."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: ["Vous maîtrisez l'habileté Perception."],
      },
    ],
  },
};

export const SUNLIGHT_SENSITIVITY: SpeciesFeature = {
  name: SpeciesFeatureName.SUNLIGHT_SENSITIVITY,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have disadvantage on attack rolls and Wisdom (Perception) checks that rely on sight when you, the target of the attack, or whatever you are trying to perceive is in direct sunlight.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous subissez un désavantage aux jets d'attaque et aux tests de Sagesse (Perception) qui reposent sur la vue lorsque vous, la cible de l'attaque ou ce que vous essayez de percevoir êtes en plein soleil.",
        ],
      },
    ],
  },
};

export const DROW_MAGIC: SpeciesFeature = {
  name: SpeciesFeatureName.DROW_MAGIC,
  spells: [
    { spellName: SpellName.DANCING_LIGHTS, level: 1 },
    {
      spellName: SpellName.FAERIE_FIRE,
      level: 3,
      uses: {
        amount: 1,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
    },
    {
      spellName: SpellName.DARKNESS,
      level: 5,
      uses: {
        amount: 1,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You know the Dancing Lights cantrip. When you reach 3rd level, you can cast the Faerie Fire spell once with this trait and regain the ability to do so when you finish a long rest. When you reach 5th level, you can cast the Darkness spell once and regain the ability to do so when you finish a long rest. Charisma is your spellcasting ability for these spells.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous connaissez le tour de magie Lumières dansantes. Au niveau 3, vous pouvez lancer le sort Lueur féerique une fois avec cette aptitude et retrouver cette capacité à la fin d'un long repos. Au niveau 5, vous pouvez lancer le sort Ténèbres une fois et retrouver cette capacité à la fin d'un long repos. Le Charisme est votre capacité d'incantation pour ces sorts.",
        ],
      },
    ],
  },
};

export const DROW_WEAPON_TRAINING: SpeciesFeature = {
  name: SpeciesFeatureName.DROW_WEAPON_TRAINING,
  weapons: {
    proficiencie: [
      WeaponGroupName.RAPIER,
      WeaponGroupName.SHORTSWORD,
      WeaponGroupName.HAND_CROSSBOW,
    ],
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have proficiency with rapiers, shortswords, and hand crossbows.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous maîtrisez les rapières, les épées courtes et les arbalètes.",
        ],
      },
    ],
  },
};

export const CANTRIP: SpeciesFeature = {
  name: SpeciesFeatureName.CANTRIP,
  spells: {
    isInfinite: false,
    section: "species",
    type: "spell",
    options: ALL_SPELLS.filter(
      (spell) =>
        filterPreciseLevelsSpells(spell, [0]) &&
        filterSpellClass(spell, ClassName.WIZARD),
    ).map((spell) => ({
      text: spell.name,
      value: spell.name,
      className: ClassName.WIZARD,
      descriptionEn: spell.descriptionEn,
      descriptionFr: spell.descriptionFr,
    })),
    upgrades: { times: 1 },
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You know one cantrip of your choice from the Wizard spell list. Intelligence is your spellcasting ability for it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous connaissez un tour de magie de votre choix dans la liste des sorts du Magicien. L'Intelligence est votre capacité à lancer ce sort.",
        ],
      },
    ],
  },
};

export const ELF_WEAPON_TRAINING: SpeciesFeature = {
  name: SpeciesFeatureName.ELF_WEAPON_TRAINING,
  weapons: {
    proficiencie: [
      WeaponGroupName.LONGSWORD,
      WeaponGroupName.SHORTSWORD,
      WeaponGroupName.SHORTBOW,
      WeaponGroupName.LONGBOW,
    ],
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have proficiency with the longsword, shortsword, shortbow, and longbow.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous maîtrisez l'épée longue, l'épée courte, l'arc court et l'arc long.",
        ],
      },
    ],
  },
};

export const EXTRA_LANGUAGE: SpeciesFeature = {
  name: SpeciesFeatureName.EXTRA_LANGUAGE,
  languages: {
    proficiencie: [],
    options: {
      isInfinite: false,
      section: "species",
      type: "languages",
      options: CHOOSABLE_LANGUAGES.map((language) => ({
        text: language.name,
        value: language.name,
      })),
      upgrades: { times: 1 },
    },
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can read, speak, and write one additional language of your choice.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lire, parler et écrire une langue supplémentaire de votre choix.",
        ],
      },
    ],
  },
};

export const FLEET_OF_FOOT: SpeciesFeature = {
  name: SpeciesFeatureName.FLEET_OF_FOOT,
  speed: { Walking: 35, Climbing: 0, Swimming: 0, Flying: 0, Burrowing: 0 },
  descriptionEn: {
    paragraphs: [
      {
        content: ["Your base walking speed increases to 35 feet."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: ["Votre vitesse de marche de base passe à 35 pieds."],
      },
    ],
  },
};

export const MASK_OF_THE_WILD: SpeciesFeature = {
  name: SpeciesFeatureName.MASK_OF_THE_WILD,
  actionGrants: [
    {
      kind: "action",
      nameEn: "Mask of the Wild",
      nameFr: "Cachette naturelle",
      actionTime: TimeUnit.SPECIAL,
      shortDescriptionEn:
        "You can attempt to hide even when you are only lightly obscured by foliage, heavy rain, falling snow, mist, and other natural phenomena.",
      shortDescriptionFr:
        "Vous pouvez tenter de vous cacher même lorsque vous êtes légèrement masqué par le feuillage, une forte pluie, de la neige, du brouillard ou d'autres phénomènes naturels.",
      isGranted: true,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can attempt to hide even when you are only lightly obscured by foliage, heavy rain, falling snow, mist, and other natural phenomena.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez tenter de vous cacher même lorsque vous êtes légèrement masqué par le feuillage, une forte pluie, de la neige, du brouillard ou d'autres phénomènes naturels.",
        ],
      },
    ],
  },
};

export const LUCKY: SpeciesFeature = {
  name: SpeciesFeatureName.LUCKY,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you roll a 1 on an attack roll, ability check, or saving throw, you can reroll the die. You must use the new result, even if it is a 1.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous obtenez un 1 à un jet d'attaque, de caractéristique ou de sauvegarde, vous pouvez relancer le dé. Vous devez utiliser le nouveau résultat, même s'il est 1.",
        ],
      },
    ],
  },
};

export const BRAVE: SpeciesFeature = {
  name: SpeciesFeatureName.BRAVE,
  conditionAdvantage: [
    {
      name: Condition.FRIGHTENED,
      en: "against being frightened",
      fr: "contre la terreur",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have advantage on saving throws against being frightened.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez un avantage aux jets de sauvegarde contre la terreur.",
        ],
      },
    ],
  },
};

export const HALFLING_NIMBLENESS: SpeciesFeature = {
  name: SpeciesFeatureName.HALFLING_NIMBLENESS,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can move through the space of any creature that is of a size larger than yours.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez vous déplacer dans l'espace de toute créature de taille supérieure à la vôtre.",
        ],
      },
    ],
  },
};

export const NATURALLY_STEALTHY: SpeciesFeature = {
  name: SpeciesFeatureName.NATURALLY_STEALTHY,
  actionGrants: [
    {
      kind: "action",
      nameEn: "Naturally Stealthy",
      nameFr: "Discrétion naturelle",
      actionTime: TimeUnit.SPECIAL,
      shortDescriptionEn:
        "You can attempt to hide even when you are only obscured by a creature that is at least one size larger than you.",
      shortDescriptionFr:
        "Vous pouvez tenter de vous cacher même si vous n'êtes masqué que par une créature d'au moins une taille plus grande que vous.",
      isGranted: true,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can attempt to hide even when you are only obscured by a creature that is at least one size larger than you.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez tenter de vous cacher même si vous n'êtes masqué que par une créature d'au moins une taille plus grande que vous.",
        ],
      },
    ],
  },
};

export const STOUT_RESILIENCE: SpeciesFeature = {
  name: SpeciesFeatureName.STOUT_RESILIENCE,
  conditionAdvantage: [
    {
      name: Condition.POISONED,
      en: "against being poisoned",
      fr: "contre le poison",
    },
  ],
  damageResistance: [{ type: DamageType.POISON }],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have advantage on saving throws against poison, and you have resistance to poison damage.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous bénéficiez d'un avantage aux jets de sauvegarde contre le poison et d'une résistance aux dégâts de poison.",
        ],
      },
    ],
  },
};

export const SKILLS: SpeciesFeature = {
  name: SpeciesFeatureName.SKILLS,
  skills: {
    proficiencie: [],
    options: {
      isInfinite: false,
      section: "species",
      type: "skills",
      options: ALL_SKILLS.map((skill) => ({
        text: skill.name,
        value: skill.name,
      })),
      upgrades: { times: 1 },
    },
  },
  descriptionEn: {
    paragraphs: [
      {
        content: ["You gain proficiency in one skill of your choice."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: ["Vous maîtrisez une habileté de votre choix."],
      },
    ],
  },
};

export const FEAT: SpeciesFeature = {
  name: SpeciesFeatureName.FEAT,
  options: [getFeatOptions("species")],
  actionGrants: getActionGrantsForChosenOptions(
    FEATS_2014,
    SpeciesFeatureName.FEAT,
  ),
  descriptionEn: {
    paragraphs: [
      {
        content: ["You gain one Feat of your choice."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: ["Vous obtenez un don de votre choix."],
      },
    ],
  },
};

export const DRACONIC_ANCESTRY: SpeciesFeature = {
  name: SpeciesFeatureName.DRACONIC_ANCESTRY,
  options: [
    {
      isInfinite: false,
      section: "species",
      type: "dragonColor",
      options: DRACONIC_ANCESTRIES.map((ancestry) => ({
        text: ancestry.color,
        value: ancestry.color,
      })),
      upgrades: { times: 1 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have draconic ancestry. Choose one type of dragon from the Draconic Ancestry table. Your breath weapon and damage resistance are determined by the dragon type, as shown in the table.",
          createDescriptionTable(
            ["Dragon", "Damage Type", "Breath Weapon"],
            [
              ["Black", "Acid", "5 by 30 ft. line (Dex. save)"],
              ["Blue", "Lightning", "5 by 30 ft. line (Dex. save)"],
              ["Brass", "Fire", "5 by 30 ft. line (Dex. save)"],
              ["Bronze", "Lightning", "5 by 30 ft. line (Dex. save)"],
              ["Copper", "Acid", "5 by 30 ft. line (Dex. save)"],
              ["Gold", "Fire", "15 ft. cone (Dex. save)"],
              ["Green", "Poison", "15 ft. cone (Con. save)"],
              ["Red", "Fire", "15 ft. cone (Dex. save)"],
              ["Silver", "Cold", "15 ft. cone (Con. save)"],
              ["White", "Cold", "15 ft. cone (Con. save)"],
            ],
          ),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous êtes un parent éloigné d'un type de dragon particulier. Choisissez un type de dragon dans la liste ci-dessous ; cela détermine les dégâts et la zone d'effet de votre souffle, ainsi que le type de résistance que vous gagnez.",
          createDescriptionTable(
            ["Dragon", "Type de dégats", "Souffle"],
            [
              ["Argent", "Froid", "cône de 15 pieds (sauvegarde Con.)"],
              ["Blanc", "Froid", "cône de 15 pieds (sauvegarde Con.)"],
              ["Bleu", "Foudre", "ligne de 5 par 30 pieds (sauvegarde Dex.)"],
              ["Bronze", "Foudre", "ligne de 5 par 30 pieds (sauvegarde Dex.)"],
              ["Cuivre", "Acide", "ligne de 5 par 30 pieds (sauvegarde Dex.)"],
              ["Laiton", "Feu", "ligne de 5 par 30 pieds (sauvegarde Dex.)"],
              ["Noir", "Acide", "ligne de 5 par 30 pieds (sauvegarde Dex.)"],
              ["Or", "Feu", "cône de 15 pieds (sauvegarde Dex.)"],
              ["Rouge", "Feu", "cône de 15 pieds (sauvegarde Dex.)"],
              ["Vert", "Poison", "cône de 15 pieds (sauvegarde Con.)"],
            ],
          ),
        ],
      },
    ],
  },
};

export const BREATH_WEAPON: SpeciesFeature = {
  name: SpeciesFeatureName.BREATH_WEAPON,
  actionGrants: getDraconicAncestryActionGrants(),
  uses: { amount: 1, recharge: SlotRecharge.SHORT_REST, rechargeAmount: "all" },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can use your action to exhale destructive energy. It deals damage in an area according to your ancestry. When you use your breath weapon, all creatures in the area must make a saving throw, the type of which is determined by your ancestry. The DC of this saving throw is 8 + your Constitution modifier + your proficiency bonus. A creature takes 2d6 damage on a failed save, and half as much damage on a successful one. The damage increase to 3d6 at 6th level, 4d6 at 11th, and 5d6 at 16th level. After using your breath weapon, you cannot use it again until you complete a short or long rest.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez utiliser votre action pour exhaler une énergie destructrice. Elle inflige des dégâts dans une zone déterminée par votre ascendance. Lorsque vous utilisez votre souffle, toutes les créatures présentes doivent effectuer un jet de sauvegarde, dont le type est déterminé par votre ascendance. Le DC de ce jet est de 8 + votre modificateur de Constitution + votre bonus de maîtrise. Une créature subit 2d6 dégâts en cas d'échec, et la moitié en cas de réussite. Les dégâts augmentent à 3d6 au niveau 6, 4d6 au niveau 11 et 5d6 au niveau 16. Après avoir utilisé votre souffle, vous ne pouvez plus l'utiliser avant d'avoir effectué un repos court  ou long.",
        ],
      },
    ],
  },
};

export const DAMAGE_RESISTANCE: SpeciesFeature = {
  name: SpeciesFeatureName.DAMAGE_RESISTANCE,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have resistance to the damage type associated with your ancestry.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous possédez une résistance au type de dégâts associé à votre ascendance draconique.",
        ],
      },
    ],
  },
};

export const GNOME_CUNNING: SpeciesFeature = {
  name: SpeciesFeatureName.GNOME_CUNNING,
  savingThrowAdvantage: [
    {
      name: Ability.INTELLIGENCE,
      en: "saves against magic",
      fr: "jets de sauvegarde contre la magie",
    },
    {
      name: Ability.WISDOM,
      en: "saves against magic",
      fr: "jets de sauvegarde contre la magie",
    },
    {
      name: Ability.CHARISMA,
      en: "saves against magic",
      fr: "jets de sauvegarde contre la magie",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have advantage on all Intelligence, Wisdom, and Charisma saves against magic.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous bénéficiez d'un avantage sur tous vos jets de sauvegarde d'Intelligence, de Sagesse et de Charisme contre la magie.",
        ],
      },
    ],
  },
};

export const NATURAL_ILLUSIONIST: SpeciesFeature = {
  name: SpeciesFeatureName.NATURAL_ILLUSIONIST,
  spells: [{ level: 0, spellName: SpellName.MINOR_ILLUSION }],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You know the Minor Illusion cantrip. Intelligence is your spellcasting modifier for it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous connaissez le sort Illusion mineure. Votre modificateur d'incantation est l'Intelligence.",
        ],
      },
    ],
  },
};

export const SPEAK_WITH_SMALL_BEASTS: SpeciesFeature = {
  name: SpeciesFeatureName.SPEAK_WITH_SMALL_BEASTS,
  actionGrants: [
    {
      kind: "action",
      nameEn: "Speak with Small Beasts",
      nameFr: "Communication avec les petits animaux",
      actionTime: TimeUnit.SPECIAL,
      shortDescriptionEn:
        "You can communicate simple ideas with Small or smaller beasts.",
      shortDescriptionFr:
        "Vous pouvez communiquer des idées simples avec des bêtes de taille Petite ou inférieure.",
      isGranted: true,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Through sound and gestures, you may communicate simple ideas with Small or smaller beasts.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "À l'aide de bruits et de gestes, vous arrivez à transmettre des concepts simples à des bêtes de taille Petite ou inférieure.",
        ],
      },
    ],
  },
};

export const ARTIFICERS_LORE: SpeciesFeature = {
  name: SpeciesFeatureName.ARTIFICERS_LORE,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Whenever you make an Intelligence (History) check related to magic items, alchemical objects, or technological devices, you can add twice your proficiency bonus, instead of any proficiency bonus you normally apply.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Chaque fois que vous effectuez un test d'Intelligence (Histoire) lié à des objets magiques, alchimiques ou technologiques, vous pouvez doubler votre bonus de maîtrise au lieu de tout autre bonus de maîtrise applicable.",
        ],
      },
    ],
  },
};

export const TINKER: SpeciesFeature = {
  name: SpeciesFeatureName.TINKER,
  actionGrants: [
    {
      kind: "action",
      nameEn: "Tinker",
      nameFr: "Bricoleur",
      actionTime: TimeUnit.SPECIAL,
      shortDescriptionEn:
        "Using tinkers tools, you can spend 1 hour and 10 gp worth of materials to construct a Tiny clockwork device (AC 5, 1 hp). The device ceases to function after 24 hours (unless you spend 1 hour repairing it to keep the device functioning), or when you use your action to dismantle it; at that time, you can reclaim the materials used to create it. You can have up to three such devices active at a time.",
      shortDescriptionFr:
        "En utilisant les outils de bricoleur, vous pouvez dépenser 1 heure et 10 po de matériaux pour construire un mécanisme d'horlogerie miniature (CA 5, 1 pv). L'appareil cesse de fonctionner après 24 heures (sauf si vous consacrez 1 heure à le réparer pour le maintenir en état de marche), ou lorsque vous utilisez votre action pour le démonter ; vous pouvez alors récupérer les matériaux utilisés pour le créer. Vous pouvez avoir jusqu'à trois appareils de ce type actifs simultanément.",
      isGranted: true,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have proficiency with artisan tools (tinker's tools). Using those tools, you can spend 1 hour and 10 gp worth of materials to construct a Tiny clockwork device (AC 5, 1 hp). The device ceases to function after 24 hours (unless you spend 1 hour repairing it to keep the device functioning), or when you use your action to dismantle it; at that time, you can reclaim the materials used to create it. You can have up to three such devices active at a time. When you create a device, choose one of the following options:",
          createUnorderedListDescription([
            "<strong>Clockwork Toy.</strong> This toy is a clockwork animal, monster, or person, such as a frog, mouse, bird, dragon, or soldier. When placed on the ground, the toy moves 5 feet across the ground on each of your turns in a random direction. It makes noises as appropriate to the creature it represents.",
            "<strong>Fire Starter.</strong> The device produces a miniature flame, which you can use to light a candle, torch, or campfire. Using the device requires your action.",
            "<strong>Music Box.</strong> When opened, this music box plays a single song at a moderate volume. The box stops playing when it reaches the song's end or when it is closed.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous maîtrisez les outils d'artisan (outils de bricoleur). Grâce à ces outils, vous pouvez dépenser 1 heure et 10 po de matériaux pour construire un mécanisme d'horlogerie miniature (CA 5, 1 pv). L'appareil cesse de fonctionner après 24 heures (sauf si vous consacrez 1 heure à le réparer pour le maintenir en état de marche), ou lorsque vous utilisez votre action pour le démonter ; vous pouvez alors récupérer les matériaux utilisés pour le créer. Vous pouvez avoir jusqu'à trois appareils de ce type actifs simultanément. Pour créer un appareil, choisissez l'une des options suivantes :",
          createUnorderedListDescription([
            "<strong>Jouet mécanique.</strong> Ce jouet représente un animal, un monstre ou un personnage mécanique, comme une grenouille, une souris, un oiseau, un dragon ou un soldat. Posé au sol, il se déplace de 5 pieds à chaque tour, dans une direction aléatoire. Il émet des sons adaptés à la créature qu'il représente.",
            "<strong>Briquet.</strong> Cet appareil produit une flamme miniature permettant d'allumer une bougie, une torche ou un feu de camp. Son utilisation requiert votre intervention.",
            "<strong>Boîte à musique.</strong> Ouverte, cette boîte à musique diffuse une chanson à volume modéré. La lecture s'arrête à la fin de la chanson ou lorsqu'elle est refermée.",
          ]),
        ],
      },
    ],
  },
};

export const SKILL_VERSATILITY: SpeciesFeature = {
  name: SpeciesFeatureName.SKILL_VERSATILITY,
  skills: {
    proficiencie: [],
    options: {
      isInfinite: false,
      section: "species",
      type: "skills",
      options: ALL_SKILLS.map((skill) => ({
        text: skill.name,
        value: skill.name,
      })),
      upgrades: { times: 2 },
    },
  },
  descriptionEn: {
    paragraphs: [
      {
        content: ["You gain proficiency in two skills of your choice."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: ["Vous maîtrisez deux compétences de votre choix."],
      },
    ],
  },
};

export const MENACING: SpeciesFeature = {
  name: SpeciesFeatureName.MENACING,
  skills: {
    proficiencie: [INTIMIDATION],
  },
  descriptionEn: {
    paragraphs: [
      {
        content: ["You gain proficiency in the Intimidation skill."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: ["Vous maîtrisez la compétence Intimidation."],
      },
    ],
  },
};

export const RELENTLESS_ENDURANCE: SpeciesFeature = {
  name: SpeciesFeatureName.RELENTLESS_ENDURANCE,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you are reduced to 0 hit points but not killed outright, you can drop to 1 hit point instead. You can't use this feature again until you finish a long rest.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous êtes réduit à 0 point de vie sans être tué, vous pouvez le réduire à 1 point de vie. Vous ne pouvez pas réutiliser cette capacité avant d'avoir terminé un long repos.",
        ],
      },
    ],
  },
};

export const SAVAGE_ATTACKS: SpeciesFeature = {
  name: SpeciesFeatureName.SAVAGE_ATTACKS,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you score a critical hit with a melee weapon attack, you can roll one of the weapon's damage dice one additional time and add it to the extra damage of the critical hit.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous infligez un coup critique avec une arme de mêlée, vous pouvez lancer un dé de dégâts de l'arme une fois de plus et l'ajouter aux dégâts supplémentaires du coup critique.",
        ],
      },
    ],
  },
};

export const HELLISH_RESISTANCE: SpeciesFeature = {
  name: SpeciesFeatureName.HELLISH_RESISTANCE,
  damageResistance: [{ type: DamageType.FIRE }],
  descriptionEn: {
    paragraphs: [
      {
        content: ["You have resistance to fire damage."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: ["Vous êtes résistant aux dégâts de feu."],
      },
    ],
  },
};

export const INFERNAL_LEGACY: SpeciesFeature = {
  name: SpeciesFeatureName.INFERNAL_LEGACY,
  spells: [
    { level: 0, spellName: SpellName.THAUMATURGY },
    { level: 3, spellName: SpellName.HELLISH_REBUKE },
    { level: 5, spellName: SpellName.DARKNESS },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You know the Thaumaturgy cantrip. Once you reach 3rd level, you can cast the Hellish Rebuke spell once as a 2nd-level spell. Once you reach 5th level, you can also cast the Darkness spell once. You must finish a long rest to cast these spells again with this trait. Charisma is your spellcasting ability for these spells.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous connaissez le tour de magie Thaumaturgie . Au niveau 3, vous pouvez lancer le sort Représailles infernales une fois comme sort de niveau 2. Au niveau 5, vous pouvez également lancer le sort Ténèbres une fois. Vous devez terminer un long repos pour lancer à nouveau ces sorts avec ce trait. Le Charisme est votre capacité de lancer ces sorts.",
        ],
      },
    ],
  },
};
